import { unstable_cache } from "next/cache";

import { blogCategories, blogPosts, type BlogCategory, type BlogPost } from "@/data/blog";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_CACHE_VERSION, CMS_TAGS } from "../tags";
import { hasLexicalContent } from "./lexical";
import { mediaToImage, resolveContent } from "./resolve";
import type { BlogContent } from "./types";

type CategoryDoc = { id: number | string; slug?: string | null; label?: string | null };

type PostDoc = {
  slug?: string | null;
  title?: string | null;
  excerpt?: string | null;
  publishedDate?: string | null;
  seoDescription?: string | null;
  category?: CategoryDoc | number | string | null;
  coverImage?: { url?: string | null; alt?: string | null } | number | string | null;
  body?: unknown;
};

const FALLBACK_IMAGE = {
  src: "/images/services/features/feat-01.webp",
  alt: "Sri\u00A0Comforts HVAC",
};

export function staticBlogContent(): BlogContent {
  return { categories: blogCategories, posts: blogPosts };
}

async function fetchBlogFromCms(): Promise<BlogContent | null> {
  const payload = await getPayloadClient();

  const [categoryResult, postResult] = await Promise.all([
    payload.find({
      collection: "blog-categories",
      limit: 200,
      depth: 0,
      sort: "order",
      pagination: false,
    }),
    payload.find({
      collection: "blog-posts",
      limit: 1000,
      depth: 1,
      sort: "-publishedDate",
      pagination: false,
    }),
  ]);

  const categories: BlogCategory[] = (categoryResult.docs as unknown as CategoryDoc[])
    .filter((doc) => doc.slug && doc.label)
    .map((doc) => ({ slug: doc.slug as string, label: doc.label as string }));

  const posts: BlogPost[] = [];
  for (const doc of postResult.docs as unknown as PostDoc[]) {
    const category =
      doc.category && typeof doc.category === "object" ? doc.category : null;
    if (!doc.slug || !doc.title || !category?.slug || !doc.publishedDate) continue;
    const richBody = hasLexicalContent(doc.body) ? doc.body : undefined;
    if (!richBody) continue;

    posts.push({
      slug: doc.slug,
      title: doc.title,
      excerpt: doc.excerpt?.trim() ?? "",
      category: category.slug,
      date: doc.publishedDate.slice(0, 10),
      image: mediaToImage(doc.coverImage, {
        ...FALLBACK_IMAGE,
        alt: doc.title,
      }),
      body: [],
      richBody,
      seoDescription: doc.seoDescription?.trim() || undefined,
    });
  }

  // Nothing seeded yet: keep the existing site content.
  if (!categories.length && !posts.length) return null;

  return { categories, posts };
}

const loadCachedBlog = unstable_cache(fetchBlogFromCms, ["cms-blog", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.blog, CMS_TAGS.media],
  revalidate: false,
});

/** Blog categories + articles (static data unless CMS mode is on and seeded). */
export async function getBlogContent(): Promise<BlogContent> {
  return resolveContent("blog", loadCachedBlog, staticBlogContent());
}

export async function getBlogPostBySlug(slug: string) {
  const { posts, categories } = await getBlogContent();
  const post = posts.find((item) => item.slug === slug);
  if (!post) return null;
  const category = categories.find((item) => item.slug === post.category);
  return { post, categoryLabel: category?.label ?? post.category };
}

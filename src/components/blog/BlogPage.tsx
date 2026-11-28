"use client";

import { BlogListing } from "@/components/blog/BlogListing";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import type { BlogCategory, BlogCategorySlug, BlogPost } from "@/data/blog";
import { useSvh } from "@/hooks/useSvh";

type BlogPageProps = {
  posts: BlogPost[];
  categories: BlogCategory[];
  initialCategory?: BlogCategorySlug;
  title?: string;
};

export function BlogPage({ posts, categories, initialCategory, title }: BlogPageProps) {
  useSvh();

  return (
    <div id="app" className="blog-page">
      <SiteHeader />
      <main>
        <div className="content-wrapper">
          <div className="content__wrapper">
            <BlogListing
              key={initialCategory ?? "all"}
              posts={posts}
              categories={categories}
              initialCategory={initialCategory}
              title={title}
            />
          </div>
          <SiteFooter static />
        </div>
      </main>
    </div>
  );
}

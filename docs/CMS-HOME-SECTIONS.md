# CMS — Home page sections

The home page sections below the hero are now editable in the website admin. Editors can also hide any section.

## Done

| Section | Where editors change it |
| --- | --- |
| Product catalog | **Products** list (add, edit, reorder, delete) plus the **Products section** tab in **Home page** for the heading and button text |
| How it works | **How it works** tab in **Home page** (step text and optional poster image) |
| Contact form | **Contact form** tab in **Home page** |
| Show or hide | **Show / hide sections** tab in **Home page** (nine switches, order fixed) |

The key numbers, testimonials, awards, project cards and intro headlines were already editable. The hero, the client logo wall and the step videos stay in code.

## How it works

- `Products` (`src/collections/Products.ts`) is a new collection. Each product has a name, tagline, image, categories, a "new launch" flag, a view link, key facts and optional variants. **Add a "Shop Now" button** is a toggle: the **Shop link** field appears only when it is on, and must be a full `https://` link. When the toggle is off, no button shows.
- The `home-page` global gained the section switches (`show*`), the products heading and labels, six `steps`, and the form copy. New fields are optional in the database so the migration is safe on the live table.
- `src/cms/content/home.ts` loads the globals and the product list in one cached call. `HomePage` renders a section only when its switch is on.
- Until the home page has been seeded with the new fields, the built-in catalog and steps are shown. After that, the admin is the source of truth: deleting every product hides the catalog instead of falling back.
- Filter tabs are derived from the products. A category tab with no products is not shown, and **All** always is. Category names live in `src/data/productCatalog.ts`.
- Saving a product or the home page refreshes the public home page.

## Seeding

```bash
npm run dev
npm run seed:cms
```

`seedHome` fills the original intro and projects, then the new sections, in two independent steps. Each step runs only when its key field is empty (or with `?force=1`), so a database seeded before this release gains the new content and keeps every edit. Products are created only when no product has the same name, and are never overwritten.

## Migration

`20261128_235130_home_sections` is additive. It creates the `products` tables and adds columns and tables to `home_page`. It is applied automatically by the Vercel build.

## Checks run

- The migration applied to a copy of the live schema that already held seeded content, and to an empty database.
- The seed ran twice. The second run changed nothing, and an edited headline was kept.
- In production mode, hiding sections, adding and deleting products, the Shop Now validation, step editing and form copy editing all updated the public page.

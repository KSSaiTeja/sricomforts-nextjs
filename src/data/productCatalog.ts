export const PRODUCT_BENTO_IMAGE = "/assets/product-bento.png";
export const PRODUCT_VIEW_LABEL = "View Product";
export const PRODUCT_SHOP_LABEL = "Shop Now";
export const PRODUCT_EXPLORE_LABEL = "Read more";

export type ProductCategory =
  | "vrv-vrf"
  | "split-ac"
  | "ducted"
  | "chillers"
  | "commercial"
  | "residential";

export type ProductCatalogFilter =
  | "all"
  | "new-launches"
  | ProductCategory;

export type ProductCatalogFilterOption = {
  id: ProductCatalogFilter;
  label: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductVariant = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  tagline?: string;
  specs?: ProductSpec[];
};

export type ProductCatalogItem = {
  id: string;
  name: string;
  tagline: string;
  categories: ProductCategory[];
  specs: ProductSpec[];
  isNewLaunch?: boolean;
  /** Product hero image for the showroom stage. */
  image: string;
  imageAlt: string;
  href: string;
  /** External shop URL — only set where ecommerce applies (e.g. Split inverter). */
  shopHref?: string;
  /** Optional in-card carousel (chillers, cassette types). */
  variants?: ProductVariant[];
};

export const productCatalogFilters: ProductCatalogFilterOption[] = [
  { id: "all", label: "All" },
  { id: "new-launches", label: "New Launches" },
  { id: "vrv-vrf", label: "VRV" },
  { id: "split-ac", label: "Split AC" },
  { id: "ducted", label: "Ductable" },
  { id: "chillers", label: "Chillers" },
  { id: "commercial", label: "Commercial" },
  { id: "residential", label: "Residential" },
];

/** Categories an editor can tag a product with: the filter tabs minus "All" and "New Launches". */
export const productCategoryOptions = productCatalogFilters.filter(
  (filter): filter is ProductCatalogFilterOption & { id: ProductCategory } =>
    filter.id !== "all" && filter.id !== "new-launches",
);

/** Homepage catalog order — showroom index + stage. */
export const productCatalogItems: ProductCatalogItem[] = [
  {
    id: "vrv-vrf",
    name: "Daikin VRV",
    tagline: "Variable refrigerant volume for large campuses",
    categories: ["vrv-vrf", "commercial"],
    specs: [
      { label: "Capacity", value: "6–80 HP" },
      { label: "Efficiency", value: "IEER 21+" },
      { label: "Connect", value: "64 indoors" },
      { label: "Pipe run", value: "165 m" },
    ],
    isNewLaunch: true,
    image: "/images/products/new/vrv.png",
    imageAlt: "Daikin VRV outdoor system",
    href: "/solutions/commercial",
  },
  {
    id: "vrv-s",
    name: "Daikin VRV S",
    tagline: "Compact VRV for boutique commercial spaces",
    categories: ["vrv-vrf", "commercial", "residential"],
    specs: [
      { label: "Capacity", value: "4–12 HP" },
      { label: "Footprint", value: "Compact" },
      { label: "Zones", value: "Up to 14" },
      { label: "Refrigerant", value: "R-32" },
    ],
    isNewLaunch: true,
    image: "/images/products/new/vrv-s.png",
    imageAlt: "Daikin VRV S series outdoor unit",
    href: "/solutions/commercial",
  },
  {
    id: "daikin-chillers",
    name: "Daikin Chillers",
    tagline: "Central plant cooling for industrial sites",
    categories: ["chillers", "commercial"],
    specs: [
      { label: "Capacity", value: "30–500 TR" },
      { label: "Type", value: "Scroll / screw" },
      { label: "COP", value: "Up to 3.2" },
      { label: "Plant", value: "Modular" },
    ],
    image: "/images/products/new/air-chiller.png",
    imageAlt: "Daikin air cooled chiller",
    href: "/solutions/industrial-pharma",
  },
  {
    id: "ducted-concealed",
    name: "Ductable",
    tagline: "Invisible cooling with even airflow",
    categories: ["ducted", "residential", "commercial"],
    specs: [
      { label: "Capacity", value: "1.5–5 Ton" },
      { label: "ESP", value: "High static" },
      { label: "Profile", value: "Slim body" },
      { label: "Control", value: "Zone ready" },
    ],
    image: "/images/products/new/ductable.png",
    imageAlt: "Ductable indoor unit",
    href: "/solutions/residential",
  },
  {
    id: "cassette",
    name: "Cassette AC",
    tagline: "Ceiling cassettes for open floor plates",
    categories: ["commercial", "vrv-vrf"],
    specs: [
      { label: "Coverage", value: "Four-way" },
      { label: "Capacity", value: "1.5–5 Ton" },
      { label: "Draft", value: "360° swing" },
      { label: "Panel", value: "Flush fit" },
    ],
    image: "/images/products/new/4way-casette.png",
    imageAlt: "Four-way cassette air conditioner",
    href: "/solutions/commercial",
    variants: [
      {
        id: "four-way",
        name: "Four-way",
        image: "/images/products/new/4way-casette.png",
        imageAlt: "Four-way cassette air conditioner",
        tagline: "Four-way throw for open floor plates and even coverage",
        specs: [
          { label: "Coverage", value: "Four-way" },
          { label: "Capacity", value: "1.5–5 Ton" },
          { label: "Draft", value: "360° swing" },
          { label: "Panel", value: "Flush fit" },
        ],
      },
      {
        id: "two-way",
        name: "Two-way",
        image: "/images/products/new/2way-casette.png",
        imageAlt: "Two-way cassette air conditioner",
        tagline: "Two-way throw for corridors and longer rooms",
        specs: [
          { label: "Coverage", value: "Two-way" },
          { label: "Capacity", value: "2–5 Ton" },
          { label: "Draft", value: "Auto swing" },
          { label: "Panel", value: "Flush fit" },
        ],
      },
      {
        id: "one-way",
        name: "One-way",
        image: "/images/products/new/1way-casette.png",
        imageAlt: "One-way cassette air conditioner",
        tagline: "One-way throw for perimeter zones and tight ceiling grids",
        specs: [
          { label: "Coverage", value: "One-way" },
          { label: "Capacity", value: "1.5–4 Ton" },
          { label: "Draft", value: "Directed" },
          { label: "Panel", value: "Slim fit" },
        ],
      },
    ],
  },
  {
    id: "floor-standing",
    name: "Floor standing",
    tagline: "High-capacity cooling without ductwork",
    categories: ["split-ac", "commercial"],
    specs: [
      { label: "Capacity", value: "3–5 Ton" },
      { label: "Throw", value: "Long reach" },
      { label: "Install", value: "Floor mount" },
      { label: "Duty", value: "Retail / hall" },
    ],
    image: "/images/products/new/floor-standing.png",
    imageAlt: "Floor standing air conditioner",
    href: "/solutions/commercial",
  },
  {
    id: "split-inverter",
    name: "Split inverter",
    tagline: "Quiet comfort for homes and offices",
    categories: ["split-ac", "residential"],
    specs: [
      { label: "Capacity", value: "1–2 Ton" },
      { label: "Noise", value: "19 dB(A)" },
      { label: "Star", value: "5 Star" },
      { label: "Airflow", value: "12.5 m³/min" },
    ],
    isNewLaunch: true,
    image: "/images/products/new/split-ac.png",
    imageAlt: "Split inverter wall-mounted unit",
    href: "/solutions/residential",
    shopHref:
      "https://shop.sricomforts.com/?s=Split+inverter&post_type=product",
  },
  {
    id: "air-purifiers",
    name: "Air purifiers",
    tagline: "Cleaner indoor air for homes, clinics, and offices",
    categories: ["residential", "commercial"],
    specs: [
      { label: "Coverage", value: "Up to 70 m²" },
      { label: "Filter", value: "HEPA + streamer" },
      { label: "Noise", value: "Quiet night" },
      { label: "Duty", value: "Room / clinic" },
    ],
    isNewLaunch: true,
    image: "/images/products/new/air-purifer.png",
    imageAlt: "Room air purifier",
    href: "/solutions/residential",
  },
  {
    id: "heat-pump",
    name: "Daikin Heat Pump",
    tagline: "Efficient hot water for hotels, hospitals, and residences",
    categories: ["commercial", "residential"],
    specs: [
      { label: "Capacity", value: "30–80 kW" },
      { label: "COP", value: "Up to 4.59" },
      { label: "Operating", value: "-10 to 43 °C" },
      { label: "Modular", value: "Up to 16 units" },
    ],
    image: "/images/products/new/heat-pump.png",
    imageAlt: "Daikin modular air source heat pump water heater",
    href: "/solutions/hospitality-retail",
  },
];

/** Filter tabs worth showing: "All", plus any tab that has at least one product. */
export function availableCatalogFilters(
  items: ProductCatalogItem[],
): ProductCatalogFilterOption[] {
  return productCatalogFilters.filter(
    (filter) =>
      filter.id === "all" || filterProductCatalogItems(items, filter.id).length > 0,
  );
}

export function filterProductCatalogItems(
  items: ProductCatalogItem[],
  filter: ProductCatalogFilter,
): ProductCatalogItem[] {
  if (filter === "all") return items;
  if (filter === "new-launches") return items.filter((item) => item.isNewLaunch);
  return items.filter((item) => item.categories.includes(filter));
}

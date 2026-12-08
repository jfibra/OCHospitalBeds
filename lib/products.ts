// Product catalog shared by the homepage, products index, and individual product pages.
// Prices are monthly rental prices.

export interface ProductImage {
  src: string
  alt: string
  caption?: string
}

export interface ProductSpecifications {
  bedSize?: string
  maxWeight?: string
  dimensions?: string
  weight?: string
  weightCapacity?: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  /** One-time delivery & setup fee, if applicable. */
  deliveryFee?: number
  /** One-time pickup fee, if applicable. */
  pickupFee?: number
  /** A complete bundle (bed, mattress and table). */
  isBundle?: boolean
  /** Included in the care bundles; `price` is the individual price. */
  bundleId?: string
  /** Optional upgrade added to a bundle; `price` is the additional monthly cost. */
  bundleAddon?: boolean
  keywords: string[]
  specifications: ProductSpecifications
  images: ProductImage[]
  features: string[]
}

export interface ProductCategory {
  id: string
  category: string
  featured?: boolean
  hidden?: boolean
  items: Product[]
}

export interface ProductWithCategory extends Product {
  categoryId: string
  categoryName: string
}

export const productCategories: ProductCategory[] = [
  {
    id: "hospital-bed-bundles",
    category: "Complete Care Bundles",
    featured: true,
    items: [
      {
        id: "comfio-bundle",
        name: "Comfio Home Care Bundle",
        description:
          "Complete home care solution with the Evenda Comfio bed designed to blend seamlessly into your home environment. Perfect for long-term care and recovery with everything you need.",
        price: 250,
        deliveryFee: 100,
        pickupFee: 100,
        isBundle: true,
        keywords: ["home care", "comfio", "bundle", "bed", "mattress", "table", "wood finish", "evenda"],
        specifications: {
          bedSize: '36" Wide x 80" Long',
          maxWeight: "350 lbs",
        },
        // The bundle offer graphic is last: it shows the old (949) phone number.
        images: [
          {
            src: "/products/comfio-bundle-hero.png",
            alt: "Comfio Home Care Bundle set up in a bright Southern California home",
            caption: "Complete home care bundle with bed, mattress, and overbed table",
          },
          {
            src: "/products/comfio-bundle-studio.png",
            alt: "Comfio Home Care Bundle studio view showing wood-finish bed, mattress, and overbed table",
            caption: "Studio view of the complete Comfio bundle",
          },
          {
            src: "/products/dual-layer-mattress-hero.png",
            alt: "Dual-layer pressure relief medical mattress included in the Comfio bundle",
            caption: "Medical-grade dual-layer pressure relief mattress",
          },
          {
            src: "/products/overbed-table-hero.png",
            alt: "Height-adjustable rolling overbed table included in the Comfio bundle",
            caption: "Height and tilt adjustable overbed table",
          },
        ],
        features: [
          "Evenda Comfio Home Care Bed with wood finish",
          "Dual-Layer Pressure Relief Mattress included",
          "Adjustable Overbed Table included",
          "Simplified hand control for easy operation",
          "Home-friendly design that blends with decor",
          "$100 delivery & setup, $100 pickup, and 24/7 support",
        ],
      },
      {
        id: "professional-bundle",
        name: "Professional Care Bundle",
        description:
          "Advanced hospital care solution with cutting-edge technology including iBed Awareness system and precision side rails. Complete package for maximum safety and comfort.",
        price: 400,
        deliveryFee: 100,
        pickupFee: 100,
        isBundle: true,
        keywords: ["professional", "hospital", "bundle", "ibed", "awareness", "stryker", "advanced", "clinical"],
        specifications: {
          bedSize: '36" Wide x 84" Long',
          maxWeight: "450 lbs",
        },
        images: [
          {
            src: "/products/professional-bundle-hero.png",
            alt: "Professional Care Bundle clinical hospital bed set up in a bright home recovery room",
            caption: "Complete professional care bundle setup",
          },
          {
            src: "/products/professional-bundle-studio.png",
            alt: "Professional Care Bundle studio view showing clinical hospital bed, mattress, and overbed table",
            caption: "Studio view of the complete professional bundle",
          },
          {
            src: "/products/dual-layer-mattress-hero.png",
            alt: "Dual-layer pressure relief medical mattress included in the Professional Care Bundle",
            caption: "Medical-grade dual-layer pressure relief mattress",
          },
          {
            src: "/products/overbed-table-hero.png",
            alt: "Height-adjustable rolling overbed table included in the Professional Care Bundle",
            caption: "Height and tilt adjustable overbed table",
          },
        ],
        features: [
          "Professional Hospital Bed with iBed Awareness",
          "Dual-Layer Pressure Relief Mattress included",
          "Adjustable Overbed Table included",
          "Precision side rails with intermediate positions",
          "Advanced patient monitoring system",
          "$100 delivery & setup, $100 pickup, and 24/7 priority support",
        ],
      },
    ],
  },
  {
    id: "hospital-beds",
    category: "Hospital Beds",
    hidden: true, // Hide this category
    items: [
      {
        id: "evenda-comfio",
        name: "Evenda Comfio Home Care Bed",
        description:
          "Designed for home care with a warm wood finish that blends seamlessly into your home environment. Perfect for long-term care and recovery.",
        price: 275,
        bundleId: "comfio-bundle",
        keywords: ["evenda", "comfio", "home care", "bed", "wood finish", "quiet", "operation"],
        specifications: {
          bedSize: '36" Wide x 80" Long',
          maxWeight: "350 lbs",
        },
        images: [
          { src: "/evenda-bed-main.jpg", alt: "Evenda Comfio home care hospital bed rental", caption: "Wood-finished home care bed frame" },
          { src: "/evenda-bed-angle.jpg", alt: "Evenda Comfio side view", caption: "Side view showing controls" },
          { src: "/evenda-remote.jpg", alt: "Evenda hospital bed remote control for home care", caption: "Easy-to-use remote control" },
        ],
        features: [
          "Simplified hand control for easy operation",
          "Compatible with medical pressure relief mattresses",
          "Under bed clearance for lifting aids",
          "Home-friendly wood finish design",
          "Quiet operation for peaceful rest",
        ],
      },
      {
        id: "stryker-hospital-bed",
        name: "Professional Hospital Bed",
        description:
          "Premium hospital bed with cutting-edge technology including iBed Awareness system and precision side rails for maximum safety and comfort.",
        price: 425,
        bundleId: "professional-bundle",
        keywords: ["stryker", "professional", "hospital", "bed", "ibed", "awareness", "precision", "rails"],
        specifications: {
          bedSize: '36" Wide x 84" Long',
          maxWeight: "450 lbs",
        },
        images: [
          {
            src: "/professional-hospital-bed-main.png",
            alt: "Professional hospital bed rental frame for home recovery",
            caption: "Medical-grade hospital bed frame",
          },
          { src: "/stryker-hospital-bed.jpg", alt: "Stryker-style hospital bed rental for home care", caption: "Advanced Stryker hospital bed" },
          {
            src: "/ibed-awareness-panel.jpg",
            alt: "iBed Awareness control panel for professional hospital bed",
            caption: "iBed Awareness monitoring system",
          },
          {
            src: "/precision-side-rails.jpg",
            alt: "Hospital bed precision side rails for patient safety",
            caption: "Precision side rails with intermediate positions",
          },
          { src: "/open-architecture-bed.jpg", alt: "Open architecture hospital bed platform", caption: "Open architecture platform" },
        ],
        features: [
          "iBed Awareness monitoring system",
          "Precision side rails with intermediate positions",
          "Open architecture platform",
          "Advanced patient monitoring",
          "Professional clinical features",
        ],
      },
    ],
  },
  {
    id: "mattresses",
    category: "Medical Mattresses",
    items: [
      {
        id: "dual-layer-mattress",
        name: "Dual-Layer Pressure Relief Mattress",
        description:
          "The dual-layer foam construction of this mattress is specifically designed for patient comfort and pressure injury prevention. It helps reduce and redistribute weight on pressure ulcers, making it ideal when preventing further skin damage is a priority.",
        price: 125,
        bundleId: "comfio-bundle",
        keywords: ["dual-layer", "foam", "mattress", "pressure", "relief", "medical", "grade", "antimicrobial"],
        specifications: {
          dimensions: '36" x 80" x 6"',
          weight: "20 lbs",
          weightCapacity: "350 lbs",
        },
        images: [
          {
            src: "/products/dual-layer-mattress-hero.png",
            alt: "Dual-Layer Pressure Relief Mattress with fluid-resistant antimicrobial cover",
            caption: "Medical-grade dual-layer pressure relief mattress",
          },
          {
            src: "/products/dual-layer-mattress-detail.png",
            alt: "Close-up of dual-layer convoluted foam core and antimicrobial cover",
            caption: "Dual-layer pressure-redistribution foam detail",
          },
        ],
        features: [
          "Dual-layer foam provides effective pressure reduction",
          "Convoluted top layer enhances comfort and airflow",
          "Ultra-soft nylon cover offers a smooth sleep surface",
          "Fluid-resistant cover protects against moisture and spills",
          "Antimicrobial properties help reduce the risk of infections",
        ],
      },
    ],
  },
  {
    id: "accessories",
    category: "Bed Accessories",
    items: [
      {
        id: "overbed-table",
        name: "Adjustable Overbed Table",
        description:
          "Height and tilt adjustable table that rolls smoothly over the bed for eating, reading, and activities.",
        price: 65,
        bundleId: "comfio-bundle",
        keywords: ["overbed", "table", "adjustable", "height", "tilt", "rolling", "casters"],
        specifications: {
          dimensions: '30" x 15" surface',
          weight: "22 lbs",
          weightCapacity: "50 lbs",
        },
        images: [
          {
            src: "/products/overbed-table-hero.png",
            alt: "Adjustable Overbed Table with height and tilt controls on rolling casters",
            caption: "Height and tilt adjustable overbed table",
          },
          {
            src: "/products/overbed-table-lifestyle.png",
            alt: "Adjustable Overbed Table positioned over a home care bed for meals and reading",
            caption: "Convenient bedside use for meals and reading",
          },
        ],
        features: [
          "Height adjustable design",
          "Tilting surface for comfort",
          "Smooth-rolling casters",
          "Easy-to-clean surface",
          "Sturdy construction",
        ],
      },
    ],
  },
]

export const visibleCategories = productCategories.filter((category) => !category.hidden)

export const visibleProducts: ProductWithCategory[] = visibleCategories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryId: category.id,
    categoryName: category.category,
  })),
)

export const bundles = productCategories.find((category) => category.id === "hospital-bed-bundles")!.items

export function getProductBySlug(slug: string): ProductWithCategory | undefined {
  return visibleProducts.find((product) => product.id === slug)
}

export function productHref(product: Pick<Product, "id">) {
  return `/products/${product.id}`
}

export const SPEC_LABELS: Record<keyof ProductSpecifications, string> = {
  bedSize: "Bed size",
  maxWeight: "Max weight",
  dimensions: "Dimensions",
  weight: "Weight",
  weightCapacity: "Weight capacity",
}

export function formatPrice(price: number) {
  return `$${price}`
}

export function formatDeliveryPickup(product: Pick<Product, "deliveryFee" | "pickupFee">) {
  const parts: string[] = []
  if (typeof product.deliveryFee === "number") parts.push(`${formatPrice(product.deliveryFee)} delivery`)
  if (typeof product.pickupFee === "number") parts.push(`${formatPrice(product.pickupFee)} pickup`)
  return parts.join(" · ")
}

export function productContactHref(product: Pick<Product, "id" | "name">, type = "quote") {
  return `/contact?type=${type}&product=${encodeURIComponent(product.name)}&productId=${product.id}`
}

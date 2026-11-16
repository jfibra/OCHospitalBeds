// Product catalog shared by the homepage and the products page.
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
        price: 450,
        isBundle: true,
        keywords: ["home care", "comfio", "bundle", "bed", "mattress", "table", "wood finish", "evenda"],
        specifications: {
          bedSize: '36" Wide x 80" Long',
          maxWeight: "350 lbs",
        },
        // The bundle offer graphic is last: it shows the old (949) phone number.
        images: [
          { src: "/evenda-bed-main.jpg", alt: "Evenda Comfio bed with mattress", caption: "Evenda Comfio bed setup" },
          { src: "/evenda-bed-angle.jpg", alt: "Evenda Comfio side view", caption: "Side view showing controls" },
          {
            src: "/dual-layer-mattress-main.webp",
            alt: "Dual-layer pressure relief mattress",
            caption: "Medical-grade dual-layer mattress",
          },
          {
            src: "/new-overbed-table.jpg",
            alt: "Adjustable overbed table",
            caption: "Height adjustable overbed table",
          },
          {
            src: "/comfio-bundle-offer-primary.png",
            alt: "Comfio Home Care Bundle Offer",
            caption: "Complete bundle package with special offer",
          },
        ],
        features: [
          "Evenda Comfio Home Care Bed with wood finish",
          "Dual-Layer Pressure Relief Mattress included",
          "Adjustable Overbed Table included",
          "Simplified hand control for easy operation",
          "Home-friendly design that blends with decor",
          "Free delivery, setup, and 24/7 support",
        ],
      },
      {
        id: "professional-bundle",
        name: "Professional Care Bundle",
        description:
          "Advanced hospital care solution with cutting-edge technology including iBed Awareness system and precision side rails. Complete package for maximum safety and comfort.",
        price: 600,
        isBundle: true,
        keywords: ["professional", "hospital", "bundle", "ibed", "awareness", "stryker", "advanced", "clinical"],
        specifications: {
          bedSize: '36" Wide x 84" Long',
          maxWeight: "450 lbs",
        },
        // The bundle graphic is last: it shows the old (949) phone number.
        images: [
          {
            src: "/professional-hospital-bed-main.png",
            alt: "Professional hospital bed rental with pressure relief mattress",
            caption: "Advanced hospital bed setup",
          },
          {
            src: "/dual-layer-mattress-main.webp",
            alt: "Dual-layer pressure relief mattress",
            caption: "Medical-grade dual-layer mattress",
          },
          {
            src: "/new-overbed-table.jpg",
            alt: "Adjustable overbed table rental for hospital bed setup",
            caption: "Height adjustable overbed table",
          },
          {
            src: "/professional-bundle-primary-new.png",
            alt: "Professional hospital bed rental bundle with mattress and bedside accessories",
            caption: "Complete professional bundle for advanced home care",
          },
        ],
        features: [
          "Professional Hospital Bed with iBed Awareness",
          "Dual-Layer Pressure Relief Mattress included",
          "Adjustable Overbed Table included",
          "Precision side rails with intermediate positions",
          "Advanced patient monitoring system",
          "Free delivery, setup, and 24/7 priority support",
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
          "Compatible with AtmosAir Velaris mattress system",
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
        id: "pressure-relief-mattress",
        name: "AtmosAir Velaris Pressure Relief Mattress",
        description:
          "Advanced alternating pressure mattress system that provides instant setup for pressure therapy without moving the patient.",
        price: 350,
        bundleAddon: true, // This is an add-on to bundles, not included
        keywords: ["atmosair", "velaris", "pressure", "relief", "mattress", "alternating", "therapy"],
        specifications: {
          dimensions: '36" x 80" x 8"',
          weight: "25 lbs",
          weightCapacity: "350 lbs",
        },
        images: [
          {
            src: "/pressure-relief-mattress-main.png",
            alt: "AtmosAir Velaris pressure relief mattress rental",
            caption: "Advanced alternating pressure system",
          },
          {
            src: "/pressure-relief-mattress-setup.png",
            alt: "Pressure relief mattress installed in a home care setup",
            caption: "Complete home care installation",
          },
          {
            src: "/pressure-relief-mattress-detail.png",
            alt: "Pressure relief mattress surface detail showing alternating cells",
            caption: "Alternating pressure cells",
          },
        ],
        features: [
          "Instant alternating therapy setup",
          "No need to move patient for installation",
          "Advanced pressure redistribution",
          "Quiet pump operation",
          "Easy-to-clean antimicrobial cover",
        ],
      },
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
            src: "/foam-mattress-main.png",
            alt: "High-density foam medical mattress rental",
            caption: "Medical-grade foam construction",
          },
          {
            src: "/dual-layer-mattress-main.webp",
            alt: "Dual-layer pressure relief foam mattress for hospital bed rental",
            caption: "Anti-Microbial Cover Included",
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
            src: "/new-overbed-table.jpg",
            alt: "Adjustable overbed table rental for bedside meals and reading",
            caption: "Height and tilt adjustable design",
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

export const bundles = productCategories.find((category) => category.id === "hospital-bed-bundles")!.items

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

export function productContactHref(product: Pick<Product, "id" | "name">, type = "quote") {
  return `/contact?type=${type}&product=${encodeURIComponent(product.name)}&productId=${product.id}`
}

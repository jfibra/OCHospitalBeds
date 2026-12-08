import { CUSTOMER_REVIEWS } from "@/lib/reviews"
import { productHref, type ProductWithCategory } from "@/lib/products"
import { SITE, SITE_CONTACT } from "@/lib/site"

export const DEFAULT_OFFER_SHIPPING_DETAILS = {
  "@type": "OfferShippingDetails",
  shippingRate: {
    "@type": "MonetaryAmount",
    value: 100,
    currency: "USD",
  },
  shippingDestination: {
    "@type": "DefinedRegion",
    addressCountry: "US",
    addressRegion: "CA",
  },
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    handlingTime: {
      "@type": "QuantitativeValue",
      minValue: 0,
      maxValue: 1,
      unitCode: "DAY",
    },
    transitTime: {
      "@type": "QuantitativeValue",
      minValue: 0,
      maxValue: 1,
      unitCode: "DAY",
    },
  },
}

export const DEFAULT_MERCHANT_RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "US",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 30,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/ReturnShippingFees",
  returnShippingFeesAmount: {
    "@type": "MonetaryAmount",
    value: 100,
    currency: "USD",
  },
}

export const DEFAULT_AGGREGATE_RATING = {
  "@type": "AggregateRating",
  ratingValue: "5.0",
  bestRating: "5",
  worstRating: "1",
  reviewCount: CUSTOMER_REVIEWS.length,
}

export const DEFAULT_PRODUCT_REVIEWS = CUSTOMER_REVIEWS.map((review) => ({
  "@type": "Review",
  author: {
    "@type": "Person",
    name: review.name,
  },
  reviewRating: {
    "@type": "Rating",
    ratingValue: review.rating,
    bestRating: 5,
    worstRating: 1,
  },
  reviewBody: review.quote,
}))

export function enrichOffer(offer: Record<string, unknown>): Record<string, unknown> {
  return {
    ...offer,
    shippingDetails: offer.shippingDetails ?? DEFAULT_OFFER_SHIPPING_DETAILS,
    hasMerchantReturnPolicy: offer.hasMerchantReturnPolicy ?? DEFAULT_MERCHANT_RETURN_POLICY,
    priceValidUntil: offer.priceValidUntil ?? "2027-12-31",
  }
}

export function enrichStructuredData(
  schemas: Array<Record<string, unknown>>,
  options?: { productImages?: string[] },
): Array<Record<string, unknown>> {
  return schemas.map((schema) => {
    if (schema["@type"] !== "Product") {
      return schema
    }

    const rawOffers = schema.offers
    const enrichedOffers = Array.isArray(rawOffers)
      ? rawOffers.map((offer) =>
          offer && typeof offer === "object" ? enrichOffer(offer as Record<string, unknown>) : offer,
        )
      : rawOffers && typeof rawOffers === "object"
        ? enrichOffer(rawOffers as Record<string, unknown>)
        : rawOffers

    return {
      ...schema,
      ...(options?.productImages && options.productImages.length > 0 ? { image: options.productImages } : {}),
      ...(enrichedOffers !== undefined ? { offers: enrichedOffers } : {}),
      aggregateRating: schema.aggregateRating ?? DEFAULT_AGGREGATE_RATING,
      review: schema.review ?? DEFAULT_PRODUCT_REVIEWS,
    }
  })
}

export function buildProductSchema(product: ProductWithCategory, logo: string): Record<string, unknown> {
  const productUrl = `${SITE.url}${productHref(product)}`

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: product.categoryName,
    description: product.description,
    image: product.images.map((img) => `${SITE.url}${img.src}`),
    brand: {
      "@type": "Brand",
      name: SITE.shortName,
    },
    offers: enrichOffer({
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "MedicalBusiness",
        name: SITE.shortName,
        telephone: SITE_CONTACT.phonePlain,
        logo,
      },
    }),
    aggregateRating: DEFAULT_AGGREGATE_RATING,
    review: DEFAULT_PRODUCT_REVIEWS,
  }
}

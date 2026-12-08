import type { MyDailyKitSeo } from "@/lib/mydailykit"
import { enrichStructuredData } from "@/lib/structured-data"

interface MyDailyKitJsonLdProps {
  structuredData?: MyDailyKitSeo["structuredData"]
  productImages?: string[]
}

export default function MyDailyKitJsonLd({ structuredData, productImages }: MyDailyKitJsonLdProps) {
  if (!structuredData || structuredData.length === 0) {
    return null
  }

  const enrichedSchemas = enrichStructuredData(structuredData, { productImages })

  return (
    <>
      {enrichedSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  )
}

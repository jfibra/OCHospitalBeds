import type { MyDailyKitSeo } from "@/lib/mydailykit"

interface MyDailyKitJsonLdProps {
  structuredData?: MyDailyKitSeo["structuredData"]
}

export default function MyDailyKitJsonLd({ structuredData }: MyDailyKitJsonLdProps) {
  if (!structuredData || structuredData.length === 0) {
    return null
  }

  return (
    <>
      {structuredData.map((schema, index) => (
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

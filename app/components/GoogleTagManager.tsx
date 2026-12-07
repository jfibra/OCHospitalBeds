import { SITE } from "@/lib/site"

export function GoogleTagManagerHead() {
  return (
    <>
      <script
        id="google-tag-init"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`,
        }}
      />
      {SITE.gtmContainerIds.map((id) => (
        <script
          key={id}
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
        />
      ))}
    </>
  )
}

export function GoogleTagManagerBody() {
  return (
    <noscript>
      {SITE.gtmContainerIds.map((id) => (
        <iframe
          key={id}
          src={`https://www.googletagmanager.com/ns.html?id=${id}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title={`google-tag-manager-${id}`}
        />
      ))}
    </noscript>
  )
}

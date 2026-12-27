// Old addresses that moved. Keep these: Google and old links still use them.
const MOVED = {
  "/mosque-accounting-book": "/e-mosque", "/erp-system": "/codesk", "/products/erp": "/codesk", "/billing-system": "/pos-system", "/work": "/portfolio", "/case-studies": "/portfolio",
  "/case-studies/ivtc-campus": "/portfolio/ivtc-campus", "/case-studies/jannah-marketing": "/portfolio/jannah-marketing",
  "/team": "/about", "/community": "/about", "/ecommerce": "/web-development/ecommerce", "/locations/eastern-province": "/locations",
};
/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  headers: async () => [{ source: "/:path*", headers: [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "SAMEORIGIN" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  ] }],
  redirects: async () => Object.entries(MOVED).map(([source, destination]) => ({ source, destination, permanent: true })),
};

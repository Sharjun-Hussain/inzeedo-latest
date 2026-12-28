// Home page copy and company facts live here.
export const SITE = {
  name: "Inzeedo",
  url: "https://www.inzeedo.lk",
  description:
    "Inzeedo is a software company in Sri Lanka. We make POS and billing systems, ERP software, websites, online stores, mobile apps and custom software.",
  email: "hello@inzeedo.lk",
  phone: "+94 78 570 6441",
  tel: "+94785706441",
  whatsapp: "https://wa.me/94785706441",
  address: { street: "670/A, Ahamed Road", city: "Sainthamaruthu", region: "Eastern Province" },
  hours: "Monday to Saturday, 8:30 AM to 6:30 PM",
  social: [
    ["LinkedIn", "https://www.linkedin.com/company/inzeedo/"],
    ["Facebook", "https://www.facebook.com/inzeedo/"],
    ["Instagram", "https://www.instagram.com/inzeedo"],
    ["TikTok", "https://www.tiktok.com/@inzeedo_"],
    ["X", "https://x.com/inzeedo"],
  ],
};

export const NAV = [
  ["Products", "/products"],
  ["Services", "/services"],
  ["Work", "/portfolio"],
  ["Pricing", "/pricing"],
  ["Blog", "/blog"],
  ["About", "/about"],
];

export const SERVICES = [
  { id: "software", href: "/custom-software", name: "Custom software", text: "When spreadsheets and off-the-shelf tools stop fitting, we build the system around the way your team already works.", points: ["Management systems", "Customer and staff portals", "Learning platforms"] },
  { id: "web", href: "/web-development", name: "Web development", text: "Fast company websites that are easy to find on Google, easy to read on a phone, and simple for you to update.", points: ["Company websites", "Marketplaces", "Admin dashboards"] },
  { id: "shop", href: "/web-development/ecommerce", name: "E-commerce", text: "Online stores where products, payments, delivery and stock are handled in one place, from first click to doorstep.", points: ["Online stores", "Card payments and cash on delivery", "Order management"] },
  { id: "mobile", href: "/mobile-apps", name: "Mobile apps", text: "Apps for your customers, your sales team or your drivers, connected to the same data your office uses.", points: ["Android and iOS", "Sales and delivery apps", "Owner dashboards"] },
  { id: "erp", href: "/pos-system", name: "POS and ERP systems", text: "Billing at the counter, stock and accounts in the office, all in one system. We install it, move your data and train your staff in Tamil, Sinhala or English.", points: ["Installation and data import", "Staff training", "Ongoing support"] },
  { id: "connect", href: "/integrations", name: "ERP integrations", text: "We connect your ERP to the services around it. An online order updates your stock and accounts, and your customer gets a WhatsApp message, with nobody typing it twice.", points: ["Shopify and Daraz", "PayHere and WebXPay", "WhatsApp and SMS"] },
];

/* File name of a project's pictures in public/work. Give new pictures a new name, so nobody sees the old ones from the cache. */
export const shot = (id) => `/work/${{ jannah: "jannah-fizz" }[id] || id}`;

export const WORK = [
  { id: "jannah", href: "/portfolio/jannah-marketing", name: "Jannah Marketing", kind: "Distribution system and website", text: "The company behind Sunstar drinks takes orders and tracks deliveries route by route on a system we built. Its colourful new website speaks English, Sinhala and Tamil.", url: "https://www.jannahmarketing.lk" },
  { id: "ivtc", href: "/portfolio/ivtc-campus", name: "IVTC Campus", kind: "Learning system and website", text: "Admissions, courses, student records and fees in one learning platform, with a website that brings new students in.", url: "https://www.ivtccampus.lk" },
  { id: "wedhub", href: "/portfolio/wedhub", name: "WedHub", kind: "Wedding marketplace", text: "A marketplace where couples search for venues, photographers and other wedding vendors by category and district.", url: "https://wedhub.lk" },
];

export const PRODUCTS = [
  { id: "pos", href: "/pos-system", name: "Inzeedo POS", tag: "Available", text: "A POS and billing system for shops, restaurants and pharmacies that keeps working when the internet doesn't." },
  { id: "mosque", href: "/e-mosque", name: "Masjid Ledger", tag: "Available", text: "Members, monthly sanda, donations and accounts for masjids. Its Android app is in closed testing." },
  { id: "qpro", href: "/qpro-erp", name: "QPro ERP", tag: "In development", text: "Construction ERP for Gulf contractors: BOQs, tenders, site reports, procurement and subcontractors." },
];

export const CODESK = [
  ["pos", "Billing", "Scan, weigh, hold and pay from one screen, with returns and stock checks beside it.", "CoDesk billing screen with products, a cart and the total to pay"],
  ["customers", "Customers", "See what every customer has bought, what they owe and where they came from.", "CoDesk customer list showing lifetime value and the source of each customer"],
  ["profit", "Accounts", "Profit and loss, balance sheet and ledgers, taken from the sales you already made.", "CoDesk profit and loss report with revenue, expenses and net profit"],
];

export const STEPS = [
  ["Listen", "We visit or call, watch how the work is done today, and write down what has to change."],
  ["Plan", "You get a clear scope, screens to look at, a price and a date before any code is written."],
  ["Build", "We build in short rounds and show you working software, so there are no surprises at the end."],
  ["Launch", "We move your data, train your people and stay close while everyone gets comfortable."],
  ["Support", "You talk directly to the engineers who built it, by phone or WhatsApp."],
];

/* `job` marks a founder and goes to Google. Team members have no `job`.
   photo: false shows the first letter. For a photo, add public/team/<id>.webp (720 x 900) and remove photo: false. */
export const TEAM = [
  { id: "sharjoon", name: "Sharjoon", role: "Founder and CEO", job: "Chief Executive Officer", photo: "sharjoon-ceo" },
  { id: "sarafath", name: "Mohamed Sarafath", role: "Co-founder and COO", job: "Chief Operating Officer" },
  { id: "sarafan", name: "Mohamed Sarafan", role: "Co-founder and Head of Business Development", job: "Head of Business Development" },
  { id: "ruman", name: "Ruman", role: "Team member", photo: false },
  { id: "afsir", name: "Afsir", role: "Team member", photo: false },
  { id: "zifan", name: "Zifan", role: "Team member", photo: false },
];

export const ask = (t) => `${SITE.whatsapp}?text=${encodeURIComponent(t)}`;

/* Search and sharing details for one page. */
export const meta = ({ title, desc, path }) => {
  const named = `${title} | Inzeedo`, full = named.length > 60 ? title : named, image = `/og/${path.slice(1).replaceAll("/", "--")}`;
  return {
    title: { absolute: full }, description: desc, alternates: { canonical: path },
    openGraph: { title: full, description: desc, url: path, siteName: "Inzeedo", locale: "en_LK", type: "website", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title: full, description: desc, images: [image] },
  };
};

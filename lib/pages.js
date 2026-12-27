// Copy for every product, service and industry page. Each entry becomes one page in app/[...slug].
const HARDWARE = ["Receipts", "80 mm and 58 mm thermal printers, by USB, network, serial or Bluetooth"];
const SCANNERS = ["Scanners", "1D and 2D barcode scanners: handheld, wireless or counter-top"];
const SCREENS = ["Runs on", "Windows touch PCs and laptops, Android tablets and iPads"];
const DRAWER = ["Also connects to", "Cash drawers, customer displays and weighing scales"];
const POS_PRICE = { amount: 150000, note: "One-time setup, with installation and staff training" };

export const PAGES = [
  /* ---------- products ---------- */
  {
    slug: "pos-system", kind: "product", name: "Inzeedo POS", object: "till", tone: "plum", app: true, price: POS_PRICE,
    title: "POS and Billing System in Sri Lanka", menu: "POS and billing for shops and restaurants",
    desc: "POS and billing system for shops, restaurants, supermarkets and pharmacies in Sri Lanka. Works offline, prints in Tamil, Sinhala and English. LKR 150,000.",
    h1: "A POS system that keeps selling when the internet stops",
    lead: "A billing system for shops, restaurants, supermarkets and pharmacies in Sri Lanka. Bills and receipts in Tamil, Sinhala or English.",
    cta: ["Ask for a demo", "Hello Inzeedo, I would like a demo of the POS system."], second: ["See all prices", "/pricing"],
    demo: "till", trades: true,
    head: "Made for a busy counter",
    features: [
      ["Fast billing", "Scan a barcode or search by name. Hold a bill, call it back, and split the payment between cash and card."],
      ["Offline first", "Every bill is saved on your own machine first. When the connection returns, it syncs by itself."],
      ["Three languages", "Your cashier works in Tamil, Sinhala or English, and the receipt prints in the language you choose."],
      ["Customer credit book", "Record what a customer takes on credit, what they pay back and what is still owed."],
      ["Restaurant orders", "Table map, order notes and modifiers. Kitchen and bar tickets print where they are needed."],
      ["Branches and cashiers", "Each cashier has a login with their own permissions, and each branch reports to the owner."],
      ["End of day", "Close the shift, count the drawer and see the day’s sales and profit margin."],
    ],
    facts: ["Hardware it works with", [HARDWARE, SCANNERS, SCREENS, DRAWER]],
    faq: [
      ["How much does a POS system cost in Sri Lanka?", "Inzeedo POS is LKR 150,000, paid once. That includes setup and staff training. Printers, scanners and other hardware are separate."],
      ["Is a POS system the same as a billing system?", "For most shops, yes. Both words mean the program that makes the bill at the counter. A POS system also reduces the stock, records credit and shows the day’s profit."],
      ["Can I use the printer and scanner I already have?", "Usually, yes. Standard thermal receipt printers and barcode scanners work. Send us the model and we will check before you buy anything."],
      ["Do you install it at our shop?", "Yes, we come to you across the Eastern Province and in Colombo. For the rest of the island we agree a visit or set it up remotely."],
      ["What is the difference between Inzeedo POS and CoDesk?", "They are one system in two sizes. Inzeedo POS has billing, stock and customer credit for a one-time price. CoDesk has those and also purchasing, full accounts, staff and online channels, as a monthly subscription."],
      ["Can I add more when my business grows?", "Yes. Start with billing, and add accounts, staff and more when you need them, in the same system. Tell us about your shop and we will explain the steps and the price."],
    ],
    next: ["codesk", "inventory-system"],
  },
  {
    slug: "codesk", kind: "product", name: "CoDesk", object: "erp", tone: "violet", app: true,
    title: "ERP System in Sri Lanka for Sales, Stock and Accounts", menu: "ERP for sales, stock, accounts and staff",
    desc: "CoDesk is an ERP system for shops, distributors and growing businesses in Sri Lanka. Billing, stock, customers, staff and accounts in one place.",
    h1: "One ERP for the counter, the store room and the accounts",
    lead: "CoDesk is an ERP system made in Sri Lanka: POS billing, stock, customers and accounts in one program. One sale updates them all.",
    cta: ["Ask for a demo", "Hello Inzeedo, I would like a CoDesk demo."], second: ["Windows app", "/download"],
    demo: "modules", apps: ["codesk", "distributors"], trades: true,
    head: "What it covers",
    features: [
      ["Sales and billing", "Counter billing, quotations, invoices, returns and exchanges. The till keeps working offline and syncs later."],
      ["Stock and purchasing", "Warehouses and branches, purchase orders, goods received, batches, expiry dates and barcode labels."],
      ["Customers", "Leads, quotations, credit limits and what each customer still owes, sorted by how late it is."],
      ["Accounts", "Double-entry books that fill themselves from sales and purchases. Cheques, VAT reports, profit and loss, balance sheet."],
      ["Staff", "Attendance, shifts, leave and payroll with EPF and ETF."],
      ["Production", "Recipes, raw materials, production orders and wastage, for bakeries and small factories."],
      ["Online channels", "Orders and stock from Shopify, WooCommerce and Daraz, together with your counter sales."],
    ],
    facts: ["Choosing CoDesk", [
      ["Good fit if", "You have more than one branch, sell on credit, or do your accounts in a separate program"],
      ["Start smaller if", "You run one counter and only need billing. Inzeedo POS is the small size of the same system, with a one-time payment", "/pos-system"],
      ["Moving over", "We bring in your products, customers, suppliers and opening balances from Excel or your old system"],
      ["Price", "A monthly subscription based on branches and users. Tell us both and we will send you a figure"],
    ]],
    faq: [
      ["Is CoDesk an alternative to ERPNext or Odoo?", "Yes. It covers the same everyday work: sales, purchasing, stock, customers, staff and accounts. The difference is that it is built for Sri Lankan billing habits, and the people who wrote it are the people you call."],
      ["Is ERP different from a POS or billing system?", "A POS system makes the bill at the counter. An ERP system includes that and also runs purchasing, accounts, staff and branches. If you only need billing, start with Inzeedo POS."],
      ["Can we keep billing when the internet is down?", "Yes. The counter keeps selling and printing receipts offline, and the bills sync when the connection returns."],
      ["Does it work with our online store?", "CoDesk connects to Shopify, WooCommerce and Daraz. If your store is custom-built, we can connect it too."],
      ["Who trains our staff?", "We do, in Tamil, Sinhala or English."],
    ],
    next: ["pos-system", "integrations"],
  },
  {
    slug: "inventory-system", kind: "product", name: "Inzeedo Inventory", object: "shelf", tone: "indigo", app: true, price: { amount: 120000, note: "One-time setup" },
    title: "Inventory Management System in Sri Lanka", menu: "Stock, batches and transfers",
    desc: "Inventory management system for shops, pharmacies, distributors and factories in Sri Lanka. Transfers, expiry alerts and barcode labels. LKR 120,000.",
    h1: "Know what is on every shelf, in every branch",
    lead: "A stock management system for shops, pharmacies, distributors and small factories. It tells you what is low, what is about to expire and what moved.",
    cta: ["Ask for a demo", "Hello Inzeedo, I would like a demo of the inventory system."], second: ["See all prices", "/pricing"],
    demo: "expiry",
    shot: ["/app/stock.webp", 824, 378, "Stock report listing products with their status, selling price and quantity on hand", "Stock report from CoDesk, with sample data"],
    head: "From delivery to sale",
    features: [
      ["Goods received", "Check a delivery against the order, record the cost and see what you owe the supplier."],
      ["Batches and expiry", "Every batch keeps its own date. You are warned 90, 60 and 30 days ahead."],
      ["Branch transfers", "Send stock between branches and warehouses with a transfer note, so nothing goes missing on the way."],
      ["Barcode labels", "Design and print your own labels for items that arrive without a barcode."],
      ["Recipes and production", "Set what goes into a finished product, and raw materials are deducted when you make it."],
      ["Online store sync", "Your web store and your shelf show the same number."],
    ],
    faq: [
      ["Can it handle more than one branch?", "Yes. Each branch and warehouse has its own stock, and transfers between them are recorded on both sides."],
      ["Can you bring in our current stock list?", "Yes. Send us your Excel file and we will import products, prices and opening quantities."],
      ["Does it do billing too?", "Billing is another part of the same system. If you need billing, stock and accounts together, choose CoDesk."],
    ],
    next: ["pos-system", "codesk"],
  },
  {
    slug: "invoice-generator", kind: "product", name: "Inzeedo Invoice", object: "invoice", tone: "violet", app: true, price: { amount: 100000, note: "One-time setup, with your own design" },
    title: "Invoice Software in Sri Lanka with VAT", menu: "Invoices and quotations with VAT",
    desc: "Invoice and quotation software for Sri Lankan businesses. VAT and SSCL calculated, your own branding, sent by WhatsApp or email. LKR 100,000.",
    h1: "Invoices that look right and add up",
    lead: "Make quotations and VAT invoices in your own design, then send them as a PDF by WhatsApp or email.",
    cta: ["Ask for a demo", "Hello Inzeedo, I would like a demo of the invoice generator."], second: ["See all prices", "/pricing"],
    demo: "invoice",
    head: "Less typing, fewer mistakes",
    features: [
      ["VAT and SSCL", "Both are worked out for every line and shown separately on the invoice."],
      ["Your design", "Your logo, colours, bank details and terms on every A4 page."],
      ["Quotation to invoice", "When the customer agrees, turn the quotation into an invoice without typing it again."],
      ["Repeat billing", "Drafts for monthly customers are prepared for you. Check and send."],
      ["Send it your way", "Share the PDF by WhatsApp or email with one click, or print it."],
    ],
    faq: [
      ["Can it calculate VAT and SSCL?", "Yes. You set the rates, and it applies them to each invoice and shows them separately."],
      ["Is it a monthly payment?", "No. It is LKR 100,000 once, and that includes setting up your invoice design."],
      ["Can it handle stock as well?", "This product is for invoices and quotations. For stock, look at Inzeedo Inventory or CoDesk."],
    ],
    next: ["inventory-system", "codesk"],
  },
  {
    slug: "e-mosque", kind: "product", name: "Masjid Ledger", object: "book", tone: "teal", app: true, os: "Web, Android", price: { amount: 45000, note: "One-time setup, at a community rate" },
    title: "Mosque Management System in Sri Lanka", menu: "Sanda, donations and accounts for masjids",
    desc: "Masjid Ledger is a mosque management system for Sri Lankan masjids: members, sanda, donations, vouchers and reports, on web and Android. LKR 45,000.",
    h1: "Every rupee given to the masjid, accounted for",
    lead: "Masjid Ledger is a mosque management system for Sri Lanka. It keeps the member list, the monthly sanda, donations and expenses together, on the office computer and on your phone.",
    cta: ["Ask for a demo", "Assalamu alaikum, I would like a demo of Masjid Ledger."], second: ["See the Android app", "#apps"],
    demo: "sanda", apps: ["emosque"],
    web: { title: "On the office computer", shots: [
      ["/app/masjid-web-dashboard.webp", "The whole picture, the moment you sign in", "Masjid Ledger web dashboard with income, expenses, unpaid sanda, cash in hand and bank balance"],
      ["/app/masjid-web-sanda.webp", "Sanda for every member, month by month", "Masjid Ledger sanda matrix showing which members have paid each month"],
      ["/app/masjid-web-donations.webp", "Donations, each with its purpose", "Masjid Ledger donations list with donor, fund, amount and date"],
    ] },
    head: "What the committee gets",
    features: [
      ["Members and families", "One list of everyone who belongs to the masjid, with phone numbers and a statement for each member."],
      ["Monthly sanda", "See the whole year at a glance: who paid, who is behind and by how many months."],
      ["Donations and donors", "Record each gift against its purpose, such as Zakat, Sadaqah or Waqf, and print a donor’s full history."],
      ["Expenses and vouchers", "Record who was paid, how much and why, then print the voucher."],
      ["Bank, assets and loans", "Bank accounts, salaries, property income and loans, in proper double-entry books."],
      ["Reports for the jama’ath", "Income, expenses and balances as a PDF, ready for the annual meeting."],
      ["Roles and history", "The president, secretary, treasurer and auditor each have their own access, and every change is kept in a log."],
      ["SMS", "Message members from the system through Text.lk."],
    ],
    faq: [
      ["Can we get the Android app now?", "It is in closed testing on Google Play. Send us the Gmail address of your phone on WhatsApp and we will add you. The web version works in any browser."],
      ["Can the auditor only view the accounts?", "Yes. Each role has its own access, so the auditor can check without changing entries."],
      ["Can one login look after more than one masjid?", "Yes. Each masjid keeps its own members and accounts, and you choose which one to open."],
      ["Which languages does it have?", "The web menu can be in Tamil, Sinhala or English. The forms and the Android app are in English for now, and we train your committee in Tamil."],
      ["Is there a monthly fee?", "The setup is LKR 45,000, paid once. We keep it at a community rate for masjids."],
    ],
    next: ["invoice-generator", "custom-software"],
  },
  {
    slug: "qpro-erp", kind: "product", name: "QPro ERP", object: "site", tone: "blue", app: true, tag: "In development", region: "Gulf countries",
    title: "QPro: Construction ERP Software for the Gulf", menu: "Construction ERP for the Gulf",
    desc: "QPro is construction ERP software for contractors in the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain. BOQ, site and billing in one. In development.",
    h1: "Construction ERP for Gulf contractors",
    lead: "QPro connects the BOQ, the site and the payment certificate, so you can see what a project costs while there is still time to act. We are building it now.",
    cta: ["Get early access", "Hello Inzeedo, I would like early access to QPro ERP. My company and country:"], second: ["What it will cover", "#features"],
    demo: "certificate",
    head: "What we are building",
    features: [
      ["Estimation and BOQ", "Price a job from the bill of quantities and turn the winning tender into the project budget."],
      ["Budget against actual", "See what was planned, what is committed and what is spent, for each BOQ item."],
      ["Payment certificates", "Measure progress, take off retention and earlier payments, and prepare the next certificate."],
      ["Site reports", "Daily labour, machinery, fuel and materials, recorded where the work happens."],
      ["Procurement", "Material requests, purchase orders and goods received, by project and by site."],
      ["Subcontractors", "Agreements, measured work and what each one is still owed."],
      ["Approvals", "Who can request, check and approve, for every branch and project."],
    ],
    facts: ["Early access", [
      ["Who it is for", "Contractors and quantity surveyors in the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain"],
      ["Languages", "English and Arabic"],
      ["Status", "In development. Early users help decide what gets built first"],
      ["Price", "Not set yet. Early access companies will hear first"],
    ]],
    faq: [
      ["Can we use QPro today?", "Not yet. It is in development. Leave your details and we will contact you when a version is ready to try."],
      ["Which countries is it made for?", "The UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain."],
      ["Will it be in Arabic?", "Yes. English and Arabic are both planned from the start."],
    ],
    next: ["codesk", "custom-software"],
  },

  /* ---------- services ---------- */
  {
    slug: "custom-software", kind: "service", name: "Custom software", object: "software", tone: "violet",
    title: "Custom Software Development Company in Sri Lanka", menu: "Systems built around your work",
    desc: "Inzeedo is a software development company in Sri Lanka. We build management systems, portals and learning platforms around the way your team works.",
    h1: "Software shaped around how you work",
    lead: "When spreadsheets and ready-made tools stop fitting, we build the system you need. You see it working in short rounds and speak directly to the engineers.",
    cta: ["Talk about your project", "Hello Inzeedo, I would like to talk about custom software."], second: ["See our work", "/portfolio"],
    related: "ivtc",
    head: "What we build",
    features: [
      ["Management systems", "Orders, routes, bookings, members or students. One place for the information your team keeps in ten."],
      ["Customer and staff portals", "Let people sign in and help themselves, with each person seeing only what they should."],
      ["Learning platforms", "Admissions, courses, fees and results for institutes and campuses."],
      ["New product ideas", "Have an idea for a software business? We build the first version so you can test it with real customers."],
    ],
    facts: ["How we price it", [
      ["First talk", "Tell us what is slow or going wrong today, by phone, WhatsApp or in person"],
      ["Written scope", "You get screens to look at, a price and a date before any code is written"],
      ["Payment", "Split into stages, each tied to something you can see working"],
      ["Ownership", "The finished work is yours once the project is fully paid", "/terms"],
    ]],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Laravel", "PostgreSQL", "MySQL", "Redis", "Docker"],
    faq: [
      ["How much does custom software cost?", "It depends on the size, so we quote after the first talk. You get a written scope and a fixed price for each stage."],
      ["Can you take over a system someone else built?", "Often, yes. We look at the code first and tell you honestly whether to repair it or replace it."],
      ["Do you work with clients outside Sri Lanka?", "Yes. We work remotely with clients in other countries, in English."],
    ],
    next: ["integrations", "mobile-apps"],
  },
  {
    slug: "web-development", kind: "service", name: "Web development", object: "web", tone: "plum", price: { amount: 120000, note: "One-time, for up to 5 pages. Yearly maintenance and domain are extra" },
    title: "Web Design and Development in Sri Lanka", menu: "Fast company websites",
    desc: "Web design and development in Sri Lanka. Fast company websites with hosting, an admin dashboard, business email and basic SEO, from LKR 120,000.",
    h1: "A website your customers can find and use",
    lead: "We design and build company websites that load quickly, read well on a phone and are ready for Google. You can update them yourself.",
    cta: ["Get a website quote", "Hello Inzeedo, I would like a quote for a website."], second: ["See our work", "/portfolio"],
    related: "wedhub",
    head: "Included from LKR 120,000",
    features: [
      ["Up to five pages", "Designed for your business. We don’t start from a template."],
      ["Phone first", "Most of your visitors are on a phone, so that is the screen we design first."],
      ["Admin dashboard", "Change text, photos and news without calling us."],
      ["Managed hosting", "We run it on our own managed servers and keep it online."],
      ["Business email", "Addresses with your own domain name, set up on your phone and computer."],
      ["Basic SEO", "Page titles, descriptions, site map and speed, so Google can read the site properly."],
    ],
    faq: [
      ["How much does a website cost in Sri Lanka?", "Our business websites start at LKR 120,000 for up to five pages. Maintenance and the domain name are paid yearly. Larger sites are quoted separately."],
      ["Will my website be on Google?", "We build it so Google can find and understand it, and we submit it. Nobody can honestly promise first place, but a fast, clear site gives you a real chance."],
      ["Can you redesign our old website?", "Yes. We keep your existing page addresses working, so you don’t lose the visitors you already have."],
    ],
    next: ["web-development/ecommerce", "custom-software"],
  },
  {
    slug: "web-development/ecommerce", kind: "service", name: "E-commerce", object: "shop", tone: "plum", parent: ["Web development", "/web-development"], price: { amount: 140000, note: "One-time. Yearly maintenance and domain are extra, and the payment gateway is quoted separately" },
    title: "E-commerce Website Design in Sri Lanka", menu: "Online stores that take orders",
    desc: "E-commerce website design in Sri Lanka from LKR 140,000. Products, orders, card payments, cash on delivery and stock in one online store.",
    h1: "An online store that runs itself after the click",
    lead: "Customers choose, pay and get a message. You see the order, the stock goes down and the parcel goes out.",
    cta: ["Get a store quote", "Hello Inzeedo, I would like a quote for an online store."], second: ["See all prices", "/pricing"],
    head: "Included from LKR 140,000",
    features: [
      ["Your full catalogue", "Products, sizes, colours, photos and offers, managed from one dashboard."],
      ["Simple checkout", "Few steps, made for a thumb on a phone."],
      ["Payments", "Cash on delivery, or cards through PayHere or WebXPay. The gateway is quoted separately."],
      ["Orders", "Every order from paid to delivered, in one list."],
      ["Sales reports", "What sells, what doesn’t and where buyers come from."],
      ["Managed hosting", "We run the store on our own managed servers."],
    ],
    faq: [
      ["How much is an e-commerce website in Sri Lanka?", "Our online stores start at LKR 140,000. Yearly maintenance, the domain name and the payment gateway are extra."],
      ["Can I accept card payments?", "Yes, through PayHere or WebXPay. You need a merchant account with them, and we guide you through it."],
      ["Can the store share stock with my shop?", "Yes. We can connect it to CoDesk or to another ERP, so both show the same stock."],
    ],
    related: "foreign", next: ["integrations", "codesk"],
  },
  {
    slug: "mobile-apps", kind: "service", name: "Mobile apps", object: "mobile", tone: "indigo",
    title: "Mobile App Development in Sri Lanka", menu: "Android and iOS apps",
    desc: "Mobile app development in Sri Lanka for Android and iOS. Sales, delivery, customer and owner apps connected to the system your office already uses.",
    h1: "Your business in the pocket of the person who needs it",
    lead: "We build Android and iOS apps for customers, sales teams and owners, connected to the same data your office uses.",
    cta: ["Talk about an app", "Hello Inzeedo, I would like to talk about a mobile app."], second: ["See our work", "/portfolio"],
    related: "jannah", apps: ["codesk", "distributors", "emosque"], appsTitle: "Three of our own",
    head: "Apps we build",
    features: [
      ["Sales team apps", "Take orders on the road, check stock and collect payments, even where the signal is weak."],
      ["Delivery apps", "The day’s stops, what to hand over and proof that it arrived."],
      ["Customer apps", "Order, book or pay without calling your office."],
      ["Owner dashboards", "Today’s sales, stock and cash on your phone, wherever you are."],
    ],
    facts: ["From idea to store", [
      ["Design", "You tap through the screens on your own phone before we build"],
      ["Build", "One codebase for Android and iOS where it makes sense, which keeps the cost down"],
      ["Release", "We prepare the store listing and publish to Google Play and the App Store"],
      ["After launch", "Updates when phones change and when your needs do"],
    ]],
    faq: [
      ["How much does a mobile app cost?", "It depends on the screens and what it connects to. After a first talk, you get a written scope and price."],
      ["Do I need an app or a website?", "If people visit once in a while, a good website is enough. If they use it every day, or need it offline, an app is worth it."],
    ],
    next: ["custom-software", "integrations"],
  },
  {
    slug: "integrations", kind: "service", name: "ERP integrations", object: "connect", tone: "indigo",
    title: "ERP Integrations: Shopify, Daraz, PayHere, WhatsApp", menu: "Connect your ERP to other services",
    desc: "We connect your ERP to Shopify, Daraz, PayHere, WebXPay, WhatsApp and SMS, so orders, stock and payments update without typing them twice.",
    h1: "Stop typing the same order twice",
    lead: "We connect your ERP to your online store, payment gateway and customer messages, so one entry updates everything.",
    cta: ["Ask about a connection", "Hello Inzeedo, I would like to connect these systems:"], second: ["See CoDesk", "/codesk"],
    demo: "order",
    head: "What we connect",
    features: [
      ["Online stores", "Shopify, WooCommerce and custom stores. Products and stock go out, orders come in."],
      ["Daraz", "Marketplace orders and stock levels, beside your counter sales."],
      ["Payments", "PayHere and WebXPay, with each payment matched to its order."],
      ["Customer messages", "WhatsApp and SMS for order updates and payment reminders."],
      ["Anything with an API", "Couriers, accounting programs or the system another company built for you."],
    ],
    faq: [
      ["Does it only work with CoDesk?", "No. If your current ERP has an API or a database we can reach, we can usually connect it."],
      ["What happens when the internet drops?", "The orders wait and are sent again when the connection returns."],
    ],
    next: ["codesk", "web-development/ecommerce"],
  },

  /* ---------- industries: the POS for one kind of shop ---------- */
  ...[
    ["restaurant-pos", "Restaurants and cafés", "Restaurant POS and Billing System in Sri Lanka", "Orders reach the kitchen before the waiter does", "A restaurant POS system with a table map, kitchen tickets and split bills. It keeps working when the internet doesn’t.",
      [["Table map", "See which tables are free, waiting or ready to pay."], ["Kitchen and bar tickets", "Food prints in the kitchen and drinks at the bar, with notes such as “less spicy”."], ["Split bills", "By person or by item, in cash or by card."], ["Recipe stock", "Sell one kottu and the ingredients are deducted from stock."]], "till", "plum"],
    ["pharmacy-pos", "Pharmacies", "Pharmacy POS and Billing Software in Sri Lanka", "Sell the batch that expires first", "A pharmacy POS system that knows every batch and expiry date, and sells by box, strip or single tablet.",
      [["Earliest expiry first", "The system offers the batch that expires soonest."], ["Early warnings", "Alerts 90, 60 and 30 days before a batch expires, while you can still return it."], ["Box, strip or tablet", "One product with three units and the right price for each."], ["Generic and brand names", "Search either one and find both."]], "shelf", "indigo", "expiry"],
    ["supermarket-pos", "Supermarkets and groceries", "Supermarket POS and Billing System in Sri Lanka", "Shorter queues at the busiest hour", "A supermarket POS system for barcode items, loose goods and long queues.",
      [["Quick scanning", "Scan, scan, pay. Hold one customer’s bill while you serve the next."], ["Weighing scales", "Rice, vegetables and loose goods are priced by weight."], ["Customer display", "Buyers see each item and the total as you scan."], ["Points and offers", "Loyalty points and promotions are applied at the till."]], "till", "plum"],
    ["hardware-pos", "Hardware shops", "Hardware Shop POS and Billing Software in Sri Lanka", "Feet, kilos, bags and pieces on one bill", "Billing software for hardware and building material shops, with contractor credit and cheques.",
      [["Any unit", "Buy by the bag and sell by the kilo. Buy by the roll and sell by the foot."], ["Quotation to invoice", "Turn a contractor’s quotation into a bill with one click."], ["Contractor credit", "See who owes what, and for how long."], ["Cheques", "Dates, banks and which cheques are due this week."]], "shelf", "indigo"],
    ["textile-garment-pos", "Textile and clothing shops", "Textile and Clothing Shop POS System in Sri Lanka", "Every size and colour, counted", "A POS system for clothing and textile shops that tracks stock by size and colour.",
      [["Size and colour grid", "One design, all its sizes and colours, on one screen."], ["Hang tags", "Print your own barcode tags for every piece."], ["Easy exchanges", "Swap a size or give store credit in a few seconds."], ["Online store", "Your shop and web store share the same stock."]], "till", "plum"],
    ["mobile-shop-pos", "Mobile phone shops", "Mobile Phone Shop POS and Billing Software", "Every phone, known by its IMEI", "POS and billing software for mobile phone and electronics shops, with serial numbers and warranty on every sale.",
      [["Serial and IMEI numbers", "Record each number when stock arrives, and pick the exact unit when you sell it."], ["Warranty", "Set your own warranty types. The end date is kept with the sale."], ["Look up any unit", "Type an IMEI and see who bought it, when, and whether it is still covered."], ["Accessories too", "Cases, chargers and cards are sold by barcode on the same bill."]], "mobile", "indigo", "warranty", "codesk"],
    ["jewellery-shop-software", "Jewellery and gold shops", "Jewellery Shop and Gold Shop Billing Software", "Today’s rate, on every tag and every bill", "Billing software for gold and jewellery shops in Sri Lanka, with daily rates, pavan weights, making charges and old gold.",
      [["Daily gold rates", "Set the buying and selling rate for each karat, by gram or by pavan."], ["Bills that match the trade", "Net weight, stone weight, wastage (சேதாரம்) and making charge (கூலி), worked out for you."], ["Old gold", "Take old jewellery in exchange and deduct its value from the new bill."], ["Rate lock and credit", "Hold today’s rate for a customer, and collect the balance in instalments."], ["Tags", "A barcode tag for every piece, with its weight and purity."], ["Repairs and melting", "Follow job orders, melting and the weight lost on the way."]], "till", "plum", "gold", "codesk"],
    ["bakery-pos", "Bakeries", "Bakery POS and Billing System in Sri Lanka", "Know what this morning’s bread cost to make", "A bakery POS and billing system that also follows your recipes, ingredients and wastage.",
      [["Recipes", "Write down what one batch needs, and see what each bun costs you."], ["Morning production", "Enter what you baked. Flour, sugar and butter are deducted from stock."], ["Wastage", "Record what was burnt, broken or left over, and why."], ["Fast counter", "Sell by piece or by weight."]], "till", "plum", "batch", "codesk"],
    ["manufacturing-erp", "Small factories", "Manufacturing ERP System in Sri Lanka", "Raw materials in, finished goods out, nothing missing", "An ERP system for small manufacturing businesses in Sri Lanka: recipes, production orders, stock, sales and accounts.",
      [["Recipes and materials", "What goes into each product, and how much of it you have."], ["Production orders", "Plan a batch, finish it, and both stocks change by themselves."], ["Wastage and cost", "See what was lost and what each unit really cost."], ["Sell through distributors", "Each distributor has a price list, a ledger and their own phone app."], ["Accounts", "Purchases, sales and expenses go straight to your books."]], "software", "violet", "batch", "codesk", undefined, ["distributors"]],
    ["distribution-software", "Distributors", "Distribution Software in Sri Lanka for Agents", "Take the order while you are still in the shop", "Distribution software for manufacturers and their distributors: shops, orders, credit and collections, from a phone.",
      [["Shop list", "Every shop with its phone number and location. Call, WhatsApp or open directions with one tap."], ["Orders on the phone", "Choose products from the catalogue and place the order at the shop."], ["Collections", "Take cash, bank and credit on one bill, and see what is still owed."], ["Credit limits", "Set a limit for each shop, and see it before you sell more."], ["Invoices", "Send an A4 PDF, or print on a small Bluetooth printer."], ["The factory’s side", "Head office keeps each distributor’s price list, invoices and balance in CoDesk."]], "mobile", "indigo", "visit", "codesk", "jannah", ["distributors"]],
  ].map(([s, name, title, h1, lead, features, object, tone, demo, plan, related, apps]) => ({
    slug: `solutions/${s}`, kind: "solution", name, object, tone, title, h1, lead, features, related, apps, menu: features.slice(0, 2).map((f) => f[0]).join(", "),
    desc: lead.length > 110 ? lead : `${lead} Training in Tamil, Sinhala or English.`,
    demo: demo || "till", head: "Made for the way you sell",
    price: plan ? undefined : POS_PRICE,
    cta: ["Ask for a demo", `Hello Inzeedo, I would like a demo for this kind of business: ${name}.`], second: plan ? ["See CoDesk", "/codesk"] : ["See all prices", "/pricing"],
    facts: s === "distribution-software" ? undefined : ["Hardware it works with", [HARDWARE, SCANNERS, SCREENS, DRAWER]],
    faq: [
      plan
        ? ["What does it cost?", "This runs on CoDesk, a monthly subscription based on your branches and users. Tell us both and we will send a figure."]
        : ["What does it cost?", "LKR 150,000, paid once, with setup and staff training. Hardware is separate."],
      ["Can you move our current product list?", "Yes. Send it in Excel and we will import products, prices and opening stock."],
      ...(plan ? [] : [["Does it work without internet?", "Yes. The counter keeps billing offline and syncs when the connection returns."]]),
    ],
    next: plan ? ["codesk", "pos-system"] : ["pos-system", "codesk"],
  })),
];

export const page = (slug) => PAGES.find((p) => p.slug === slug);
export const kind = (k) => PAGES.filter((p) => p.kind === k);
export const PARENT = { product: ["Products", "/products"], service: ["Services", "/services"], solution: ["Industries", "/solutions"] };
export const lkr = (n) => `LKR ${n.toLocaleString("en-US")}`;

/* Client work. Only what was built: no numbers or quotes until the client approves them.
   `draft: true` keeps a project off the site. */
export const CASES = [
  {
    id: "jannah", slug: "jannah-marketing", name: "Jannah Marketing", sector: "Drinks manufacturing and distribution", url: "https://www.jannahmarketing.lk", tone: "plum",
    h1: "Jannah Marketing sees every route, shop and rupee", line: "A distribution system and website for the makers of SunStar soft drinks.",
    before: "Jannah Marketing makes SunStar carbonated drinks and sells them to shops across the Eastern Province. Deliveries, routes and credit were tracked by hand, so nobody could see today’s orders or who still owed money.",
    built: [["Shops and routes", "Every retailer, placed on the route that serves it."], ["Orders and deliveries", "Orders are taken on the road and followed until they arrive."], ["Credit", "What each shop owes, always up to date."], ["Sales by area", "Dashboards by area, route, product and pack size."]],
    after: "The team now has a live view of its routes, and a public website that presents the brand.", services: [["Custom software", "/custom-software"], ["Distribution software", "/solutions/distribution-software"], ["Web development", "/web-development"]],
  },
  {
    id: "ivtc", slug: "ivtc-campus", name: "IVTC Campus", sector: "Vocational education", url: "https://www.ivtccampus.lk", tone: "indigo",
    h1: "IVTC Campus moved from logbooks to one system", line: "A learning management system and admissions website for a vocational campus.",
    before: "Student records, enrolment forms and fees were kept in separate paper logbooks. New students could not apply online, which slowed the office down.",
    built: [["Student records", "Enrolment and every student’s details in one place."], ["Courses and batches", "Timelines for each course and each intake."], ["Fees", "Payments, invoices and digital receipts."], ["Results", "Results and certificates, published from the system."]],
    after: "The campus runs admissions, courses and fees in one platform, and new students can find a course and apply on the website.", services: [["Custom software", "/custom-software"], ["Web development", "/web-development"]],
  },
  {
    id: "wedhub", slug: "wedhub", name: "WedHub", sector: "Wedding marketplace", url: "https://wedhub.lk", tone: "plum",
    h1: "WedHub brings a whole wedding into one search", line: "A marketplace where couples in Sri Lanka find venues, photographers and more.",
    before: "Wedding vendors in Sri Lanka were scattered, and couples struggled to find and compare them. Vendors had no shared place to show their work.",
    built: [["Search that narrows down", "Filter by category, district and city."], ["Vendor pages", "Each vendor shows photos, contact details and social links."], ["Vendor dashboard", "Vendors look after their own listing."], ["Phone first", "Designed for couples who plan on their phones."]],
    after: "Couples can compare vendors and contact them directly, all in one place.", services: [["Web development", "/web-development"], ["Custom software", "/custom-software"]],
  },
  {
    id: "foreign", slug: "foreign-emporium", name: "Foreign Emporium", sector: "Imported groceries and gifts", url: "https://www.foreignemporium.lk", tone: "teal",
    h1: "Foreign Emporium’s imported shelves, open to the whole island", line: "An online store for imported chocolate, milk powder, groceries and beauty products.",
    about: "Foreign Emporium is an imported goods shop on Main Street, Sainthamaruthu. Its online store puts the same kind of shelf in front of customers who live too far away to walk in.",
    built: [["A catalogue you can search", "Every product has its own page, with filters for category, price and offers."], ["Three ways to order", "Add to the cart, buy now, or send the order on WhatsApp."], ["Cash on delivery", "Offered across the island, so customers don’t need a card."], ["Customer accounts", "Shoppers can sign in to see their orders and saved addresses."]],
    after: "The store is online with its own products and prices, and customers can order from a phone at any hour.", services: [["E-commerce", "/web-development/ecommerce"], ["Web development", "/web-development"]],
  },
  {
    draft: true, // Until the test products are gone from igen.lk. Then also add public/work/igen*.webp and update the /portfolio text.
    id: "igen", slug: "igen-lk", name: "Igen LK", sector: "Mobile phone shop", url: "https://www.igen.lk", tone: "indigo",
    h1: "Igen LK puts phones, parts and repairs in one store", line: "An online store and repair page for a mobile phone shop in Sainthamaruthu.",
    about: "Igen LK is a mobile phone shop on Main Street, Sainthamaruthu. It sells new and used phones and accessories, and it repairs them too, so the website had to do more than show products.",
    built: [["Used and new, kept apart", "Shoppers filter by condition, category and price, so a used phone is never mistaken for a new one."], ["Repair guide", "Choose the brand and the problem, and see how long the repair usually takes."], ["Made for the thumb", "On a phone, the shop, cart and offers stay in a bar at the bottom of the screen."], ["Ready for Google", "Pages answer the questions people ask before they buy a phone."]],
    after: "The website is online, with the store and the repair service side by side.", services: [["E-commerce", "/web-development/ecommerce"], ["Phone shop POS", "/solutions/mobile-shop-pos"]],
  },
].filter((c) => !c.draft);

export const PRICES = [
  { id: "web", name: "Business website", price: 120000, href: "/web-development", yearly: true, items: ["Up to 5 pages", "admin dashboard", "managed hosting", "business email", "basic SEO"] },
  { id: "shop", name: "Online store", price: 140000, href: "/web-development/ecommerce", yearly: true, items: ["Products and orders", "phone-friendly checkout", "managed hosting", "sales reports", "payment gateway quoted separately"] },
  { id: "pos", name: "POS system", price: 150000, href: "/pos-system", items: ["Works offline", "Tamil, Sinhala and English", "barcodes and receipts", "customer credit book", "setup and training"] },
  { id: "stock", name: "Inventory system", price: 120000, href: "/inventory-system", items: ["Branches and transfers", "batch and expiry alerts", "goods received", "barcode labels", "production recipes"] },
  { id: "invoice", name: "Invoice generator", price: 100000, href: "/invoice-generator", items: ["VAT and SSCL", "your own design", "A4 PDF", "repeat billing", "WhatsApp and email"] },
  { id: "mosque", name: "Masjid Ledger", price: 45000, href: "/e-mosque", items: ["Members and monthly sanda", "donations", "vouchers", "committee roles", "annual reports"] },
];

/* CoDesk for Windows. Put the hosted installer address in `url` and the download button appears. */
export const DOWNLOAD = { url: "", version: "1.0.12", date: "22 December 2026", size: "136 MB", play: "https://play.google.com/store/apps/details?id=com.inzeedo.erp" };

/* Our mobile apps. Put a real screenshot in public/app and its path in `shot` (portrait, 780 × 1688)
   and it replaces the drawing. Add `play` when an app is public on Google Play. */
export const APPS = {
  codesk: { name: "CoDesk", status: "On Google Play", play: DOWNLOAD.play, shot: "", tone: "a", href: "/codesk",
    text: "The main app for owners and staff.", points: ["Bill from the phone and scan with its camera", "Check stock, customers and credit", "See sales, expenses and reports", "Follow Daraz orders and production"] },
  distributors: { name: "CoDesk Distributors", status: "Closed testing", shot: "", tone: "b", href: "/solutions/distribution-software", join: "Hello Inzeedo, I would like to test the CoDesk Distributors app.",
    text: "For factories and brands that sell through distributors.", points: ["Every shop, with call, WhatsApp and directions", "Take orders and collect payments", "Credit limits and balances", "Invoices as PDF or Bluetooth print"] },
  emosque: { name: "Masjid Ledger", status: "Closed testing", shot: "/app/masjid-home.webp", alt: "Masjid Ledger Android app dashboard with income, expenses, cash in hand and bank balance", tone: "c", href: "/e-mosque", join: "Assalamu alaikum, I would like to test the Masjid Ledger app.",
    text: "The masjid’s accounts in the treasurer’s pocket.", points: ["Members and the sanda month by month", "Record donations, income and expenses", "Print or share vouchers and statements", "Reports for the committee"],
    screens: [
      ["/app/masjid-sanda.webp", "Sanda, month by month", "Masjid Ledger app: grid of members showing which months of sanda are paid"],
      ["/app/masjid-dues.webp", "Who is behind", "Masjid Ledger app: list of members with unpaid sanda and the amount due"],
      ["/app/masjid-donations.webp", "Every donation", "Masjid Ledger app: donations with donor, purpose, date and payment method"],
      ["/app/masjid-reports.webp", "Reports for the committee", "Masjid Ledger app: financial report with income, expenses and a monthly chart"],
    ] },
};

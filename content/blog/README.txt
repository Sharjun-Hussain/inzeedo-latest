HOW TO ADD AN ARTICLE

1. Copy one of the .md files here and rename it. The file name becomes the address:
   pos-system-price-sri-lanka.md  ->  inzeedo.lk/blog/pos-system-price-sri-lanka
   Do not change the name after it is published.

2. Fill in the top part, between the two --- lines:
   title      the heading on the page
   seo        the title Google shows (about 50 characters, put the search phrase first)
   desc       the text under it in Google (120 to 155 characters)
   excerpt    one or two sentences for the cards
   category   pos-and-billing, erp, tax-and-invoices, websites or masjids
   date       2026-12-27. Add "updated:" with a new date when you change the facts
   art        the drawing: price, nest, tax, zero, web, blocks, offline, moon or scan
   page       the product it leads to, for example pos-system or codesk
   also       other product pages that should show this article (optional)
   takeaways, faq, sources, related   optional lists, see the examples
   draft: true   keeps it off the site until you remove the line

3. Write the text below. "## " starts a section and also appears in the contents list.

4. To put a working demo in the text, give it a line of its own:
   {{demo:till}}  {{demo:invoice}}  {{demo:expiry}}  {{demo:sanda}}  {{demo:gold}}  {{demo:batch}}  {{demo:order}}
   {{tool:compare}}  {{tool:serial}}

5. Build the site again. The sitemap, share image, RSS feed and related articles update by themselves.

---
title: "How to manage your stock in Excel, with a free sheet"
seo: "Stock Management in Excel: Free Sheet and Guide"
desc: "A free Excel stock sheet for small shops, with the formulas explained: items, stock in and out, what is left and when to order again."
excerpt: "Three simple sheets that work, the formulas behind them, and the signs that Excel is no longer enough."
category: stock-and-barcodes
date: 2026-12-27
order: 2
art: sheet
page: inventory-system
also: [solutions/hardware-pos]
takeaways:
  - "Use three sheets: items, movements and stock. Never type over the stock number itself."
  - "Write every movement in its own line, with the date and the reason."
  - "Excel is fine for one person and a few hundred items. It fails when two people sell at the same time."
faq:
  - ["Is the Excel sheet really free?", "Yes. Download it and change it as you like. You do not have to give your email or phone number."]
  - ["Can I use it in Google Sheets?", "Yes. Upload the file to Google Drive and open it with Google Sheets. The formulas it uses work in both."]
  - ["Can I scan barcodes into Excel?", "Yes. Most USB scanners type the number like a keyboard. Click the cell, scan, and the number appears."]
  - ["How many items can I manage in Excel?", "There is no exact limit. When finding an item takes longer than selling it, or two people need the file together, it is time to move."]
related: [how-to-do-stock-count, how-to-get-barcode-for-product-sri-lanka]
---
You do not need software to start controlling your stock. You need one habit: write down everything that comes in and goes out. Excel can do the rest.

**[Download the free stock sheet (Excel)](/downloads/inzeedo-stock-sheet.xlsx)**. It has sample items inside, so you can see how it works before you clear them.

## The three sheets

![Three Excel sheets, items, movements and stock, with a table that shows what is left](/blog/stock-sheet.webp "Items and movements are typed. The stock sheet is calculated.")

**Items** is your list of products: a short code, the name, the cost, the selling price, the opening stock and the reorder level. One line for each product.

**Movements** is your diary. Each time something comes in or goes out, add one line: the date, the item code, IN or OUT, how many, and why.

**Stock** has no typing at all. It adds up the other two and tells you what is left.

## The formulas, in plain words

If the item code is in cell A2, this counts everything that came in:

`=SUMIFS(Movements!D:D, Movements!B:B, A2, Movements!C:C, "IN")`

It means: add the quantities, but only for this item, and only where the type is IN. Change the last word to OUT and you have what went out. Then:

`Left = opening stock + in - out`

And this one tells you to order:

`=IF(left<=reorder level, "Order now", "OK")`

## How to choose the reorder level

Most people guess this number. You can work it out from three things you already know.

{{tool:reorder}}

If you sell more in Ramadan, April or December, raise the extra days before the season starts, not during it.

## Rules that keep the sheet honest

- **Never type over the stock number.** If the shelf and the sheet are different, add a movement with the reason "count".
- **One name for one product.** "Samba 5kg" and "Samba rice 5 kg" are two different items to Excel. That is why we use codes.
- **Write damage and home use too.** They are OUT, just like a sale.
- **Save a copy every Friday** with the date in the file name.
- **Count a few items every day.** Here is [how to count without closing the shop](/blog/how-to-do-stock-count).

## When Excel is no longer enough

Excel does not fail on one day. It becomes a little wrong every week. These are the signs:

1. Two people need the file at the same time.
2. You sell first and write it down at night, and forget some of it.
3. Items have expiry dates, serial numbers, sizes or colours.
4. You have a second shop or a store room.
5. You cannot say today's profit without an hour of work.

At that point, the billing screen should reduce the stock by itself. Each sale is the OUT line, and nobody has to type it.

![Inventory page with total products, low stock, expiring batches and quantity on hand](/app/web-stock.webp "The same idea in our stock system, with sample data. The numbers change when a bill is printed.")

And your Excel work is not wasted. A clean item list is exactly what you need to move, whichever system you choose. We import it for our customers when we set up [Inzeedo Inventory](/inventory-system).

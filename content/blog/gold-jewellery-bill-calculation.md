---
title: "How a gold jewellery bill is calculated, line by line"
seo: "Gold Jewellery Price Calculation in Sri Lanka"
desc: "How a gold jewellery bill is calculated in Sri Lanka: pavan and grams, 22K rate, wastage, making charge and old gold, with a full example and a calculator."
excerpt: "Pavan, karat, wastage (சேதாரம்), making charge (கூலி) and old gold. One full example, and a bill you can change."
category: pos-and-billing
date: 2026-12-27
order: 9
art: gold
page: codesk
also: [solutions/jewellery-shop-software]
takeaways:
  - "One pavan is 8 grams."
  - "Price = (weight + wastage) x the rate of the day, plus making charge, plus stones, minus old gold."
  - "Write each part on its own line. A customer who understands the bill does not go next door to compare."
faq:
  - ["How many grams is one pavan?", "In Sri Lanka one pavan, also called a sovereign, is counted as 8 grams."]
  - ["What is the difference between 22K and 24K?", "24K is close to pure gold. 22K is 22 parts gold out of 24, about 91.6%, mixed with other metals to make it stronger for jewellery."]
  - ["What is wastage in gold jewellery?", "The gold that is lost while cutting, melting and polishing a piece. Shops add it as a percent of the weight or as an amount. It differs by design and by shop, so ask before you agree."]
  - ["Why is the old gold price lower than the selling price?", "The shop has to melt and clean it again, and the weight can drop. Shops use a separate buying rate for that reason."]
related: [how-to-calculate-profit-margin, customer-credit-management-shop]
---
Gold is one of the few things where the customer knows today's price before entering the shop. The rest of the bill, wastage, making charge and old gold, is where the questions start. Here is each line, for shops that want to explain it and for buyers who want to understand it.

## The formula

**(Net weight + wastage) x rate per gram + making charge + stones - old gold**

![Example of a gold bill for an 8 gram chain with wastage, making charge and old gold](/blog/gold-bill.webp "The rate is an example, not today's price.")

Step by step, with an example rate of LKR 37,500 a gram for 22K:

1. The chain weighs 8 g, which is one pavan: 8 x 37,500 = **LKR 300,000**.
2. Wastage is 6% of the weight, 0.48 g: 0.48 x 37,500 = **LKR 18,000**.
3. Making charge for this design: **LKR 15,000**.
4. The chain costs **LKR 333,000**.
5. The customer brings 4 g of old gold. The shop buys at 35,000 a gram: **- LKR 140,000**.
6. To pay: **LKR 193,000**.

Now put in your own numbers:

{{demo:gold}}

## Each part, explained

**Net weight.** The gold only. If there are stones, weigh the piece, then take away the weight of the stones. Write all three numbers: gross, stone and net.

**Rate of the day.** Each karat has its own rate. A 22K rate is lower than 24K, because there is less gold in it. Shops have two rates for each karat, one for selling and one for buying.

**Wastage (சேதாரம்).** A thin, detailed piece loses more gold than a simple ring. Some shops show it as a percent, some as grams. Say which one you use.

**Making charge (கூலி).** The work of the goldsmith. It can be a fixed amount, an amount for each gram or a percent.

**Old gold.** Test the karat first, then weigh it without stones and dust. Use the buying rate and write the weight on the bill.

## What to write on the bill

| Line | Why it matters |
|---|---|
| Item, karat and tag number | So the piece can be found again |
| Gross, stone and net weight | Most arguments are about stones |
| Rate and date | The rate changes every day |
| Wastage and making charge, separate | So the customer sees both |
| Old gold: weight, karat, rate | Proof for both sides |
| Paid, and still to pay | For advance and part payments |

## Advance payments and rate lock

A customer pays an advance today for a wedding in two months. Which rate will you use on that day? Decide it now, and write it on the receipt:

- **Rate locked today** for the part that is paid, or
- **Rate of the collection day** for everything.

Both are fair. Not saying it is what causes trouble.

## Keep the shop's own numbers right

- Count gold stock **by weight**, not only by pieces.
- Keep old gold apart until it is melted, and record the weight before and after.
- Put a tag with a barcode and the weight on each piece. Reading a weight from a small handwritten tag is slow and easy to get wrong.
- Change the rate in one place each morning, so all bills use the same one.

![CoDesk app screen for a gold sale with weight, purity, rate, wastage and making charge](/app/gold-sale.webp "A gold sale in our app, with sample data.")

If you want the bill to calculate itself, see our [software for jewellery shops](/solutions/jewellery-shop-software). It works in grams and in pavan, and shows wastage and making charge on separate lines.

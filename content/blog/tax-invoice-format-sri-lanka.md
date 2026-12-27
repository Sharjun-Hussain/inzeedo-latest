---
title: "The new tax invoice format in Sri Lanka, field by field"
seo: "Tax Invoice Format in Sri Lanka from 1 October 2026"
desc: "The VAT tax invoice format that applies in Sri Lanka from 1 October 2026: every required field, how the serial number works, and mistakes to avoid."
excerpt: "VAT-registered businesses have to use a set format since 1 October 2026. Here is every field, with a tool that builds the serial number."
category: tax-and-invoices
date: 2026-12-27
order: 2
art: tax
page: invoice-generator
also: [codesk, pos-system]
takeaways:
  - "Since 1 October 2026, VAT-registered suppliers must issue tax invoices with the fields set by the Inland Revenue Department."
  - "The serial number has three parts: year and month, your own code, and a running number."
  - "An invoice that misses a field can cost your customer their input tax credit."
faq:
  - ["Do I need this format if I am not registered for VAT?", "No. Only VAT-registered persons issue tax invoices. If you are not registered, do not write “Tax Invoice” or charge VAT on your bill."]
  - ["Can I still use my own design and logo?", "Yes. The rules fix the information, not the layout. Your colours, logo and paper size are up to you."]
  - ["Can the invoice be in dollars?", "The amounts must be shown in rupees. The circular has separate conditions for invoices in foreign currency, so check them with your accountant first."]
  - ["Is there an official Word or Excel template?", "The rules describe the required information rather than one fixed template. Any program will do if every field is there and the numbers run in order."]
sources:
  - ["Inland Revenue Department, Circular SEC/2026/E/03, 20 May 2026 (PDF)", "https://www.ird.gov.lk/en/publications/Circulars_Circulars/SEC_2026_E_03_E.pdf"]
  - ["Gazette 2500/106, 6 August 2026: start date moved to 1 October 2026 (PDF)", "https://www.ird.gov.lk/en/publications/Gazette_Documents/2026_2500_106_E.pdf"]
  - ["VAT (Amendment) Act No. 14 of 2026 (PDF)", "https://www.ird.gov.lk/en/publications/Value%20Added%20Tax_Acts/VAT_Act_No_14-2026_E.PDF"]
  - ["KPMG Sri Lanka, note on the VAT (Amendment) Act, July 2026 (PDF)", "https://assets.kpmg.com/content/dam/kpmgsites/lk/pdf/kpmg-tax-news/2026/july/Value_Added_Tax_Amendment_Act_No_14_of_2026.pdf"]
related: [pos-system-price-sri-lanka, erp-system-price-sri-lanka]
---
If your business is registered for VAT, your tax invoices have to follow a set format. The Inland Revenue Department (IRD) first planned to start on 1 July 2026, then moved the date to **1 October 2026**. It is now in force.

We build invoicing software, so we read the circular line by line. This is our summary in plain words. It is not tax advice: show your invoice to your accountant before you print a thousand of them.

## Who has to follow it

Everyone registered for VAT who issues a tax invoice.

Registration is required once your taxable supplies pass LKR 60 million in a year, or LKR 15 million in a quarter. If you are below that and have not registered by choice, this format is not for you.

![VAT limit of 60 million rupees beside the SSCL limit of 36 million rupees](/blog/vat-sscl-limits.webp "Not sure if you must register? We explain both limits.")

Read more in [VAT and SSCL limits in 2026](/blog/vat-registration-threshold-sri-lanka) and [how to calculate SSCL in Sri Lanka](/blog/sscl-calculation-sri-lanka).

## Every field you need

| Field | What to write |
|---|---|
| Heading | The words TAX INVOICE |
| Supplier | Your registered name, address and 9-digit TIN |
| Buyer | Name, address and TIN, if the buyer is VAT-registered |
| Serial number | In the new three-part layout, explained below |
| Dates | The invoice date and the date of supply |
| Items | A specific description and the quantity |
| Amounts | Value without VAT, the VAT amount and the total |

Show all amounts in rupees with two decimals, such as 12,600.00.

You may also add the payment method, the place of supply, the total in words and your own notes. These are optional.

> **Keep exempt goods apart.** A tax invoice is for supplies that carry VAT. Put exempt items on a separate bill, unless they are an essential part of the same supply.

## How the serial number works

This is the part that surprises people. A simple "Invoice 1042" is no longer enough. The number has three parts, joined with an underscore:

- **Year and month**, such as `26DEC`.
- **Your own code** of 1 to 15 letters and numbers. Use it for a branch, a till or a department.
- **A running number**, digits only, which goes up by one each time.

There are no spaces, and the whole number can be 40 characters at most. Try it:

{{tool:serial}}

If you have two branches, give each its own code. Then each branch can count by itself and the numbers never clash.

## See how the amounts sit

Change the figures and watch the three amounts. The value without VAT, the VAT and the total each have their own line.

{{demo:invoice}}

## Mistakes that cause trouble

1. **Writing "Invoice" instead of "Tax Invoice".**
2. **One total that says "VAT included"**, with no VAT amount.
3. **Descriptions like "goods" or "items".** They have to be specific.
4. **Gaps or repeats in the numbers**, usually from two people using two books.
5. **A missing buyer TIN** when the buyer is registered. They will come back and ask.

These matter because your customer uses your invoice to claim input tax. If it is not valid, their claim can be refused. The amended VAT Act also makes it an offence not to give a valid tax invoice when one is required, with a fine of up to LKR 1 million, imprisonment for up to six months, or both.

## What about approved POS machines?

The VAT (Amendment) Act No. 14 of 2026 also speaks about "secured point of sale machines" approved by the Commissioner-General. Registered persons will have to use them within three months of a date that is still to be announced. When we checked in December 2026 we could not find that date.

So be careful if a seller tells you today that their POS is "IRD approved". Ask to see the approval in writing.

## What to do this week

- Print one of your invoices and tick the fields in the table above.
- Check your customers’ TINs. Collect the missing ones now, not on the day of the sale.
- Decide on a code for each branch or till.
- Ask your software provider if the serial number can follow the new layout.
- Show the finished invoice to your accountant.

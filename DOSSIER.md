# DealHound — dossier: how the deals were checked

## What this is

A static Black Friday deal finder: 30 deals across 6 categories and 6 stores,
each with product, store, sale price, usual price, the time its price was
checked, and a source link. Search and filters (category, store, minimum
discount, "real deals only") all work locally; the site makes no network
requests. The verdict badge on every card says whether the deal is really a
deal, from the discount depth alone:

- **REAL DEAL** — 40% or more off the usual price.
- **GOOD DEAL** — 20–39% off. A solid saving.
- **WARM** — 10–19% off. A cut, not a steal.
- **WEAK** — under 10% off. Not worth rushing for.

## Method

1. On 29 Nov 2026 (~01:30 WIB) the agent read Black Friday 2026 deal
   roundups from established deal sources (CNN Underscored, TradingView /
   Benzinga, TechSpot, Product Bible, The Gadgeteer, PC Guide, Tech Featured,
   MythPost, FINCHANNEL).
2. A deal was kept only when a source showed the exact product, the store,
   the sale price **and** the usual price. A sale price with no usual price
   shown was left out, so no discount here is computed from a guessed
   reference price.
3. Every deal's `sourceUrl` is the exact page that showed it. The card links
   to that page, labelled with the source's name.
4. Totals: 30 deals, $9,602.92 total savings across the list, biggest cut
   67% (Fire TV Stick 4K and Beats Studio Pro). 20 of the 30 are REAL DEALs
   by the 40% rule, 8 GOOD DEALs, 1 WARM, 1 WEAK.

## Per-deal sources

| # | Deal | Store | Sale | Usual | Off | Source |
|---|------|-------|------|-------|-----|--------|
| 1 | Hisense 65" H5R1 4K Roku TV | Walmart | $228.00 | $398.00 | 43% | MythPost |
| 2 | TCL 65" 4K Fire TV (S4CF) | Best Buy | $229.99 | $469.99 | 51% | FINCHANNEL |
| 3 | LG 55" B6E OLED AI 4K TV | Best Buy | $699.99 | $1,399.99 | 50% | The Gadgeteer |
| 4 | LG 65" B6 OLED AI 4K TV | Amazon | $999.99 | $1,999.99 | 50% | The Gadgeteer |
| 5 | Sony 65" BRAVIA 6 OLED 4K TV | Amazon | $1,198.00 | $1,999.99 | 40% | The Gadgeteer |
| 6 | LG 65" C6 OLED evo 4K TV | Amazon | $1,349.99 | $2,699.99 | 50% | PC Guide |
| 7 | Samsung 65" S90H OLED 4K TV | Amazon | $1,397.99 | $2,699.99 | 48% | The Gadgeteer |
| 8 | Amazon Fire TV Stick 4K (2026) | Amazon | $19.99 | $59.99 | 67% | Tech Featured |
| 9 | Apple MacBook Air 13" (M5, 16/512) | Amazon | $999.00 | $1,299.00 | 23% | TechSpot |
| 10 | Apple MacBook Air 15" (M5, 16/512) | Amazon | $1,199.00 | $1,499.00 | 20% | TechSpot |
| 11 | Apple MacBook Neo (8/256) | Amazon | $599.00 | $699.00 | 14% | CNN Underscored |
| 12 | Dell XPS 13 (Core 5 320, 8/256) | Dell | $549.99 | $749.99 | 27% | Product Bible |
| 13 | HP OmniBook 5 14" OLED touchscreen | Best Buy | $449.99 | $799.99 | 44% | TradingView / Benzinga |
| 14 | Microsoft Surface Laptop 13.8" (X Elite) | Amazon | $899.99 | $1,199.99 | 25% | Product Bible |
| 15 | Apple AirPods Pro 3 | Amazon | $149.00 | $249.99 | 40% | CNN Underscored |
| 16 | Sony WH-1000XM5 | Best Buy | $169.00 | $398.00 | 58% | TradingView / Benzinga |
| 17 | Sony WH-1000XM6 | Amazon | $348.00 | $449.99 | 23% | CNN Underscored |
| 18 | Bose QuietComfort Headphones | Best Buy | $169.99 | $359.99 | 53% | TradingView / Benzinga |
| 19 | Beats Studio Pro | Walmart | $99.00 | $299.00 | 67% | TradingView / Benzinga |
| 20 | Beats Solo 4 | Target | $79.99 | $199.99 | 60% | TradingView / Benzinga |
| 21 | Apple AirPods 4 | Walmart | $89.00 | $129.99 | 32% | FINCHANNEL |
| 22 | Sony WF-1000XM6 earbuds | Amazon | $248.00 | $329.99 | 25% | CNN Underscored |
| 23 | Beats Solo Buds | Walmart | $34.00 | $79.99 | 57% | FINCHANNEL |
| 24 | Nintendo Switch 2 + Mario Kart World | Target | $499.99 | $549.99 | 9% | TradingView / Benzinga |
| 25 | NBA 2K27 (PlayStation 5) | Target | $29.99 | $67.99 | 56% | TradingView / Benzinga |
| 26 | Samsung 9100 Pro 2TB SSD | Amazon | $349.99 | $679.97 | 49% | TradingView / Benzinga |
| 27 | Amazon Kindle Paperwhite | Amazon | $129.99 | $199.99 | 35% | FINCHANNEL |
| 28 | Amazon Kindle Colorsoft (2024) | Amazon | $169.99 | $289.99 | 41% | FINCHANNEL |
| 29 | Dyson V9 Motorbar cordless vacuum | Target | $269.99 | $599.99 | 55% | FINCHANNEL |
| 30 | HexClad 12-Piece Cookware Set | HexClad | $599.00 | $999.00 | 40% | MythPost |

## Honest limitations

- **Store links.** Each card links to the verifying source article, not to a
  store product page: no live-browser product-page capture was run for this
  entry, so a direct store URL would have been a guess. The store name on
  every card is the store the source named. A follow-up pass with a browser
  could add direct product links.
- **Prices move.** All prices were verified 29 Nov 2026 ~01:30 WIB. Black
  Friday sales end at different times (Best Buy's main event ended 28 Nov;
  Amazon runs to 30 Nov; Target to 29 Nov; Walmart to 29 Nov, then Cyber
  Monday 30 Nov–2 Dec). The site tells shoppers to confirm the price at the
  store before buying.
- **"Usual price" is the source's shown price.** For most deals that is the
  list price; for a few (notably the TCL TV) it is the retailer's stated
  comparable value. No usual price here was invented.
- **Two small cuts are kept on purpose** (MacBook Neo 14%, Switch 2 bundle
  9%) to show the verdict working: the site flags them WARM / WEAK instead
  of hiding them.
- **No store branding, text or images are copied.** Category tiles are plain
  initials; the design is original.

## Sale windows (from the sources)

- Amazon: Black Friday Week 19–30 Nov. Best Buy: main sale 19–28 Nov,
  Cyber Sunday & Monday 29–30 Nov. Target: Black Friday sale 22–29 Nov,
  Cyber Monday 30 Nov (online only). Walmart: Black Friday deals 23–29 Nov,
  Cyber Monday deals 30 Nov–2 Dec. Apple gift-card event 27–30 Nov.

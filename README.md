[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/memelljk/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/memelljk/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# Friday Finds — Black Friday Deal Finder

A fast, static Black Friday deal board: 55 deals from Amazon, Best Buy, Walmart, Target,
Kate Spade and Lunya, each checked on 27 November 2026 against live roundups that name the
store and the price. Every deal carries its sale price, usual price, percent off, an honest
signal (new low / strong price / routine sale, with the evidence behind it), the time it was
checked, and a link to the store. Five products are also compared across two stores.

Features: live search, category and store filters, a minimum-discount picker (20%+ / 40%+ /
50%+), sorting by best deal, highest % off, biggest $ saving or lowest price, a detail page
per deal, and a shareable pre-filtered list URL (`#/?q=…&cat=…&store=…&min=…&sort=…`).
No framework, no network requests at runtime — plain HTML, CSS and ES modules.

Run it: `node serve.ts`, then open http://localhost:8080.
Build the entry: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

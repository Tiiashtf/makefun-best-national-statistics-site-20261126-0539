# NusaStat — National Statistics of Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Tiiashtf/makefun-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Tiiashtf/makefun-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

**NusaStat** is a national statistics site for Indonesia: population, economy, health,
education and all 38 provinces, with the source and year behind every figure. It runs
entirely from its own static files — no network request, no build step — on a desktop
and on a phone.

- **Overview** — headline indicators: 281.6 million people, Rp 22,139 trillion GDP,
  1.57% inflation, 8.57% poverty (BPS, 2024)
- **Population** — age structure and ten-year growth, largest provinces
- **Economy** — GDP by sector, inflation trend, trade; pick any year 2015–2024
- **People** — HDI, life expectancy, literacy, schooling, unemployment, stunting
- **Regions** — all 38 provinces: searchable, sortable, tap one for its figures
- **Sources** — every publication used, and the methodology

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to
`/output` and writes `/output/dossier.json` with the vendored `makefun-frontend.ts`
library.

## Entry

Built for the make.fun bounty
[Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539).
License: MIT.

# Company charter

## Business
- Name: Aigato
- Product (one sentence): Installable web app (PWA) for Istanbul with ready routes, an offline map, in-app directions, taxi fare calculator, district markets, phrasebook and a guide-cat assistant.
- Product repo: https://github.com/serdarabdyyevwork-hue/istanbul-rota
- Users: tourists and newcomers in Istanbul; locals looking for markets and weekend routes
- Languages: Turkish, English, Russian, German, Arabic (RTL), French, Spanish
- Business model (how it earns, or "not yet"): not yet; app is free, no app-store commission

## North-star metric
- Metric: weekly active users (needs analytics; first task for data-scientist)
- Current value: unknown
- Target and date: set by owner

## Dated data to keep fresh
| Data | File / field | Official source | Check every |
|---|---|---|---|
| Taxi fare | data/istanbul.json → fares.taxi | IBB tariff | month |
| Museum fees | places[].fees (verified flag) | official museum sites | month |
| Markets | markets[].day | district municipalities | quarter |
| Beach water quality, blue flag | beaches | yuzme.saglik.gov.tr, mavibayrak.org.tr | each summer |
| Airport buses | data/airports.json (checked 29.11.2026) | Havaist, Havabüs, IETT | month |
| Metro network | tools/build-rail.mjs | Metro Istanbul | year |

## Budget
- credits_per_cycle: 0
- money_per_month: 0  # only the owner spends

## Owner preferences
- Report language: English
- Do not touch: AI keys never in the app, only on the server (server/KURULUM.md); bump CACHE in sw.js when index.html or app.js changes

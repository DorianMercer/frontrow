# frontrow

A **live-events ticketing** platform: discovery, **reserved seating** with
best-available seat allocation, checkout with promo codes and fees, refunds, and a
**box office** scanner. Node service on a narrow in-memory `Store` (tests run with no DB).

## Highlights
- **Seat allocation** &mdash; scan a row for N *contiguous* open seats (best-available)
- **Availability** &mdash; per-tier oversell guard + event sell-through
- **Pricing** &mdash; promo codes (percent / flat, capped) + booking fees
- **Check-in** &mdash; idempotent gate scanning (no double-admits)
- **Refunds** &mdash; policy-window enforcement

## Run
```
npm install
node scripts/seed.js
npm test
```

## Screenshots

| Discover | Event & seat map |
|----------|------------------|
| ![discover](docs/screenshots/discover.png) | ![seatmap](docs/screenshots/seatmap.png) |

| Checkout | Organizer dashboard |
|----------|---------------------|
| ![checkout](docs/screenshots/checkout.png) | ![dashboard](docs/screenshots/dashboard.png) |

| Box office check-in |
|---------------------|
| ![boxoffice](docs/screenshots/boxoffice.png) |

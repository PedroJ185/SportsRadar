<div align="center">

# 🏟️ SportsRadar

**Find nearby sports facilities and book a slot — from one mobile app.**

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-SDK_54-000020?logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-PaymentSheet-635BFF?logo=stripe&logoColor=white)
![Jest](https://img.shields.io/badge/tested_with-Jest-C21325?logo=jest&logoColor=white)
[![Project CI](https://github.com/PedroJ185/SportsRadar/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/PedroJ185/SportsRadar/actions/workflows/backend-ci.yml)

</div>

> Final Bachelor's Degree Project — BSc in Computer Engineering (Engenharia Informática)
> Polytechnic University of Bragança (IPB), Portugal · Academic year 2024/2025 (September 2024 – September 2025)

SportsRadar is a full-stack mobile application for **discovering nearby sports facilities and booking time slots**. It combines a map-based search (internal venues + Google Places), venue details, booking management, Stripe payments and email/push notifications in a single React Native app backed by a Node.js/Express API and MongoDB.

**Authors:** Pedro ([@PedroJ185](https://github.com/PedroJ185)) · Rui Rafael ([@RuiRafael11](https://github.com/RuiRafael11))

## Highlights

- 📱 **Full-stack product** — React Native (Expo) mobile app + Node.js/Express REST API + MongoDB, built end to end.
- 🔐 **Secure auth** — JWT sessions, bcrypt password hashing, Helmet, CORS allow-list, rate limiting, input validation.
- 💳 **Real payments flow** — Stripe PaymentSheet with server-side PaymentIntent verification before a booking is confirmed.
- 🗺️ **Location-aware discovery** — map + Google Places results merged with the app's own venues, sorted by distance.
- 🧠 **Business rules in the backend** — no double-booking (unique partial index on venue/date/time), 24-hour cancellation policy.
- ✅ **Tested & automated** — Jest + Supertest with an in-memory MongoDB, GitHub Actions CI on every push.
- 📚 **Documented** — architecture, API reference, test report and known limitations in [`docs/`](docs/).

---

## Table of Contents

1. [The Problem](#the-problem)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Architecture](#architecture)
5. [Repository Structure](#repository-structure)
6. [Prerequisites](#prerequisites)
7. [Getting Started](#getting-started)
   - [1. Clone](#1-clone)
   - [2. Database (MongoDB)](#2-database-mongodb)
   - [3. Backend](#3-backend)
   - [4. Mobile app](#4-mobile-app)
8. [Environment Variables](#environment-variables)
9. [Running the Tests](#running-the-tests)
10. [API Overview](#api-overview)
11. [Troubleshooting](#troubleshooting)
12. [Known Limitations](#known-limitations)
13. [Future Work](#future-work)
14. [Academic Context](#academic-context)

---

## The Problem

Finding and booking a local sports facility usually means jumping between maps, websites, phone calls and separate payment flows. SportsRadar brings discovery, venue information, booking, payment and booking history together in one mobile experience.

## Features

- **Accounts** — registration (with mandatory Terms & Privacy acceptance), login, profile editing (name, password, preferences), JWT sessions stored on the device.
- **Discovery** — home feed with sport filters (football, padel, athletics, multi-sport…), interactive map, search radius / city / preferred sports, results sorted by distance.
- **Google Places integration** — real nearby facilities alongside the app's internal venues.
- **Venue details** — hero image, information, amenities/extras, "book" action.
- **Bookings** — date and time picker, duplicate-booking protection for the same venue/date/time, upcoming vs. past bookings, pull-to-refresh, cancellation with a 24-hour rule.
- **Payments** — Stripe PaymentSheet (test/sandbox mode), with PaymentIntent verification before confirming a booking.
- **Notifications** — optional confirmation email (Nodemailer) and Expo push notifications.
- **Security basics** — bcrypt password hashing, Helmet, CORS allow-list, rate limiting, input validation, env validation on startup.

## Tech Stack

| Layer | Technologies |
|---|---|
| Mobile | React Native 0.81, Expo SDK 54, React Navigation 7, Axios, AsyncStorage, react-native-maps, react-native-calendars, Stripe React Native |
| Backend | Node.js, Express 5, Mongoose 8, MongoDB (Atlas or local) |
| Auth | JSON Web Tokens, bcryptjs |
| Payments | Stripe PaymentSheet |
| Maps / Places | Google Places API, expo-location |
| Notifications | Nodemailer (e.g. Mailtrap), Expo Push Notifications |
| Tests / CI | Jest, Supertest, mongodb-memory-server, GitHub Actions |

## Architecture

```text
┌──────────────────────────────┐
│  React Native / Expo app     │
│  screens · AuthContext       │
│  Axios clients (Bearer JWT)  │
└──────────────┬───────────────┘
               │ HTTP (JSON)  /api/*
┌──────────────▼───────────────┐
│  Express API                 │
│  auth · venues · places ·    │
│  bookings · payments · geo   │
└───┬──────────┬───────────┬───┘
    │          │           │
 MongoDB    Stripe     Google Places · SMTP · Expo Push
(Mongoose)
```

More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Repository Structure

```text
.
├── backend/                 # Express API
│   ├── app.js               # Express app (middleware + routes), importable by tests
│   ├── server.js            # Validates env, connects to MongoDB, starts listening
│   ├── config/  middleware/  models/  routes/  services/  utils/
│   ├── scripts/             # seedVenues.js (demo data), seedRandomExtras.js
│   ├── tests/               # Jest + Supertest
│   └── .env.example
├── mobile/                  # Expo / React Native app
│   ├── App.js               # Navigation + Stripe provider
│   ├── src/                 # screens, components, context, services, styles, theme
│   ├── android/             # Native Android project (Expo prebuild)
│   ├── assets/
│   └── .env.example
├── docs/                    # API, architecture, audit, test report, limitations
├── docker-compose.yml       # Local MongoDB for development
└── .github/workflows/       # CI (backend tests + mobile config check)
```

## Prerequisites

- **Node.js 22 LTS** (or newer) and **npm 11+** (`npm install -g npm@latest`)
- **Git**
- A **MongoDB** database — **Docker** (easiest, uses the included `docker-compose.yml`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- To run the app:
  - **Expo Go** on an Android/iOS phone (quickest), **or**
  - **Android Studio** with an emulator (needed for `npm run android` / native features such as Stripe PaymentSheet)
- Optional, for the full experience:
  - **Stripe** account (test keys)
  - **Google Cloud** API key with the Places API enabled
  - **Mailtrap** (or other SMTP) credentials

## Getting Started

### 1. Clone

```bash
git clone https://github.com/PedroJ185/SportsRadar.git
cd SportsRadar
```

### 2. Database (MongoDB)

Pick **one** option.

**Option A — Docker (recommended for local development)**

```bash
docker compose up -d          # starts MongoDB 7 on localhost:27017 (data persisted in a volume)
docker compose ps             # should show sportsradar-mongo as "running"
```

Connection string for `backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/sportsradar
```

Stop it with `docker compose down` (add `-v` to also delete the data).

**Option B — MongoDB Atlas (free cloud cluster)**

1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas) and create an **M0 (free)** cluster.
2. **Database Access** → add a database user (username + password).
3. **Network Access** → add your current IP (or `0.0.0.0/0` for quick testing only).
4. **Connect → Drivers** → copy the connection string and add a database name, e.g.:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/sportsradar?retryWrites=true&w=majority
```

The collections (`users`, `venues`, `bookings`, `venueextras`) are created automatically by Mongoose on first use — no manual schema setup is needed.

### 3. Backend

```bash
cd backend
npm install

# create your env file from the template
cp .env.example .env          # macOS / Linux / Git Bash
copy .env.example .env        # Windows (cmd / PowerShell)
```

Edit `backend/.env` — at minimum set `MONGODB_URI` and `JWT_SECRET` (see [Environment Variables](#environment-variables)). Then:

```bash
npm run dev        # development, auto-reload with nodemon
# or
npm start          # plain node
```

The API listens on `http://localhost:5000`. Check it:

```bash
curl http://localhost:5000/api/health
# {"ok":true,"env":"development"}

curl http://localhost:5000/api/places/ping
# hasKey: true only when GOOGLE_PLACES_KEY is configured
```

Load demo data so the app has venues to book straight away (safe to run more than once):

```bash
npm run seed:venues     # 6 demo venues (Bragança, Porto, Vila Real)
npm run seed:extras     # optional: extra details for Google Places venues (needs GOOGLE_PLACES_KEY)
```

### 4. Mobile app

In a **second terminal**:

```bash
cd mobile
npm install
cp .env.example .env          # or: copy .env.example .env  (Windows)
```

Set `EXPO_PUBLIC_API_BASE_URL` in `mobile/.env` according to where the app runs:

| Where the app runs | `EXPO_PUBLIC_API_BASE_URL` |
|---|---|
| Physical phone (same Wi-Fi as the PC) | `http://<YOUR_PC_LAN_IP>:5000/api` (find it with `ipconfig` / `ifconfig`) |
| Android emulator | `http://10.0.2.2:5000/api` |
| iOS simulator / web | `http://localhost:5000/api` |

Then start it:

```bash
npm start            # Expo dev server — scan the QR code with Expo Go
npm run android      # build & run the native Android app (requires Android Studio)
npm run web          # run in the browser
```

> The `android/` folder is committed, so this is an Expo *prebuild* (native-hybrid) project. Expo Go works for most screens, but Stripe PaymentSheet and push notifications need a development build (`npm run android`). When the phone and the backend can't reach each other, also add your LAN origin to `CORS_ORIGIN` and allow port 5000 in the Windows firewall.

## Environment Variables

### `backend/.env`

| Variable | Required | Description |
|---|---|---|
| `NODE_ENV` | no | `development` / `production` / `test` |
| `PORT` | no | API port (default `5000`) |
| `MONGODB_URI` | **yes** | MongoDB connection string |
| `JWT_SECRET` | **yes** | Long random string used to sign tokens |
| `JWT_EXPIRES` | no | Token lifetime, e.g. `1d` |
| `CORS_ORIGIN` | no | Comma-separated allowed origins |
| `STRIPE_SECRET_KEY` | for payments | Stripe secret key (`sk_test_…`) |
| `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` | for payments | Stripe publishable key (`pk_test_…`) |
| `REQUIRE_PAYMENT_FOR_BOOKINGS` | no | `true` to require a paid PaymentIntent before confirming a booking; set `false` to test bookings without Stripe |
| `GOOGLE_PLACES_KEY` | for Places | Google API key with Places API enabled |
| `ADMIN_API_KEY` | no | Key for admin-only routes |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS` | no | SMTP settings for confirmation emails |

### `mobile/.env`

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_API_BASE_URL` | Backend base URL (see table above) |
| `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (never put secret keys here — `EXPO_PUBLIC_*` values are bundled into the app) |

> **Never commit `.env` files.** They are already in `.gitignore`; only the `.env.example` templates are versioned.

**Minimal setup without external services (≈5 minutes):**

```env
MONGODB_URI=mongodb://localhost:27017/sportsradar
JWT_SECRET=any_long_random_string_at_least_32_chars
REQUIRE_PAYMENT_FOR_BOOKINGS=false
```

Then `npm run seed:venues`. Registration, login, demo venues and bookings all work; Google Places search, payments and notifications degrade gracefully until their keys are added.

## Running the Tests

Backend (Jest + Supertest with an in-memory MongoDB — no real database needed; the first run downloads a MongoDB binary):

```bash
cd backend
npm test
```

Mobile (static configuration check):

```bash
cd mobile
npm test
```

GitHub Actions ([.github/workflows/backend-ci.yml](.github/workflows/backend-ci.yml)) runs the backend tests, an app import smoke test and the mobile config check on every push to `main` and every pull request. Test details: [docs/TEST_REPORT.md](docs/TEST_REPORT.md).

## API Overview

Base URL: `/api` — full reference in [docs/API.md](docs/API.md).

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/auth/register` | Create account |
| POST | `/auth/login` | Log in, returns JWT |
| GET / PATCH | `/auth/me` | Current user / update profile |
| GET | `/venues` | Internal venues |
| GET | `/places/search` | Google Places search |
| GET | `/bookings/my` | Current user's bookings |
| POST | `/bookings` | Create booking |
| DELETE | `/bookings/:id` | Cancel booking (24 h rule) |
| POST | `/payments/payment-sheet` | Prepare Stripe PaymentSheet |
| POST | `/payments/capture` | Confirm/verify payment |

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm ci` fails with lockfile errors | Update npm (`npm install -g npm@latest`) or use `npm install` |
| `MongooseServerSelectionError` / `ECONNREFUSED 27017` | MongoDB isn't running — `docker compose up -d` (or check your Atlas string) |
| Server exits with "Failed to start server" | Check `MONGODB_URI` / `JWT_SECRET` in `backend/.env`, and that your IP is allowed in MongoDB Atlas *Network Access* |
| App shows network errors on the phone | Use the PC's LAN IP (not `localhost`) in `EXPO_PUBLIC_API_BASE_URL`, same Wi-Fi, firewall allows port 5000 |
| Map/search is empty | `GOOGLE_PLACES_KEY` missing or Places API not enabled — check `/api/places/ping` |
| Payment fails | Set Stripe test keys on both backend and mobile, or `REQUIRE_PAYMENT_FOR_BOOKINGS=false` |
| Backend tests hang on first run | mongodb-memory-server is downloading the MongoDB binary; needs internet access |

## Known Limitations

See [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md). Highlights: Stripe webhooks not fully implemented; Google Places, email and push require real credentials; mobile tests are a static config check rather than a full UI test suite; some npm dependency advisories still need an audit pass.

## Future Work

- Stripe webhooks with signature verification
- React Native Testing Library coverage for the main flows
- Admin / back-office for venue owners
- Screenshots and demo video
- Wider validation and rate limiting on public routes

## Academic Context

SportsRadar was developed as the **Final Project (Projeto Final) of the Bachelor's Degree in Computer Engineering** at the **Polytechnic University of Bragança (IPB)**, by **Pedro** and **Rui Rafael**, between **September 2024 and September 2025**. The project covers the full lifecycle of a mobile product: requirements, API design, data modelling, authentication, third-party integrations (maps, payments, notifications), testing and documentation.

The version originally delivered in 2025 is preserved on the branch [`v1.0-academic`](../../tree/v1.0-academic); the current `main` is the refined portfolio version (tests, CI, security hardening, documentation).

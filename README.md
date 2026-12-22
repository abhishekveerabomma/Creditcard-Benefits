# Credit Benefits Hub

A full-stack credit card benefits dashboard built as a learning and demonstration project. Search a sample customer and view their linked cards, quarterly spending, illustrative benefit eligibility and mapped merchant offers in one place.

**Live application:** [creditcard-benefits.vercel.app](https://creditcard-benefits.vercel.app)  
**Backend API:** [credit-benefits-api.onrender.com](https://credit-benefits-api.onrender.com)  
**Source code:** [GitHub repository](https://github.com/abhishekveerabomma/Creditcard-Benefits)

> **Demo only:** This project uses synthetic customer, card, spending and offer data. Benefit eligibility is an illustrative calculation, and offers are marked as unverified demo content. This is an independent project; it is not affiliated with, endorsed by or operated by ICICI Bank. Do not use it to make financial decisions or enter real customer or payment information.

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Technology stack](#technology-stack)
- [Repository structure](#repository-structure)
- [Database design](#database-design)
- [API reference](#api-reference)
- [Run locally](#run-locally)
- [Environment variables](#environment-variables)
- [Deployment](#deployment)
- [Security and demo-data notes](#security-and-demo-data-notes)
- [Future improvements](#future-improvements)

## Overview

Credit Benefits Hub demonstrates how a customer-facing financial dashboard can bring together information that is usually spread across multiple card and benefits screens.

The application lets a user search for a sample customer and open a consolidated dashboard containing:

- The customer's linked credit cards and card-level limit information.
- Spending totals for a selected quarter.
- Card-wise spending distribution.
- Illustrative benefits and spend-threshold progress.
- Merchant offers mapped to the customer's cards.

The current sample dataset contains eight synthetic customers and a small set of card, spending, benefit and offer records.

## Features

### Customer search
Search the seeded demo customer dataset by name and select a matching customer to open their dashboard.

### Credit card portfolio
View the customer's linked cards, masked card numbers, credit limits, outstanding amounts and available limits.

### Quarterly spending analytics
Switch between quarters and review spending totals across the customer's linked card accounts. The dashboard includes a card-wise spending visualisation.

### Benefits and eligibility simulation
View benefits associated with the customer's cards, including configured spend thresholds and progress towards those thresholds. Where a rule is configured, the dashboard displays the demo eligibility result.

The result is a simulation based on this project's sample data and rules. It does not represent an official bank decision or guarantee of eligibility.

### Offers and rewards
View merchant offers mapped to the customer's cards, including category, description, validity details and verification status.

Offers are currently demo records and are not independently verified. Merchant terms, availability and eligibility must be checked with the relevant provider.

## Architecture

The application is split into three main parts:

```mermaid
flowchart TD
    U[User's browser] --> FE[Next.js frontend<br/>Vercel]
    FE -->|HTTPS REST requests| API[Spring Boot REST API<br/>Render]
    API -->|JDBC / PostgreSQL| DB[(Supabase PostgreSQL)]
```

- **Frontend:** Presents the customer search and dashboard. It calls the backend using `NEXT_PUBLIC_API_URL`.
- **Backend:** Exposes REST endpoints, applies the application logic and reads data through Spring Data JPA.
- **Database:** Stores customer, card, spending, benefit and offer data in PostgreSQL schemas hosted by Supabase.

The browser communicates with the backend API. Database credentials belong only in the backend hosting environment and must never be placed in frontend variables.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Backend | Java 21, Spring Boot 4 |
| API | Spring Web MVC, Spring Data JPA |
| Validation | Jakarta Bean Validation |
| Database | PostgreSQL 17, Supabase |
| Database connectivity | PostgreSQL JDBC driver |
| Backend packaging | Maven, Docker |
| Frontend hosting | Vercel |
| Backend hosting | Render |

## Repository structure

```text
Creditcard-Benefits/
├── backend/
│   └── credit-benefits-api/
│       ├── Dockerfile
│       ├── pom.xml
│       ├── mvnw
│       └── src/
│           └── main/
│               ├── java/com/creditbenefits/
│               │   ├── benefits/
│               │   ├── card/
│               │   ├── config/
│               │   ├── customer/
│               │   ├── dashboard/
│               │   ├── offers/
│               │   └── spending/
│               └── resources/
│                   └── application.properties
├── frontend/
│   ├── src/app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── package.json
│   └── next.config.ts
└── .gitignore
```

## Database design

The PostgreSQL database is organised into four application schemas and nine tables.

| Schema | Table | Purpose |
|---|---|---|
| `customer_service` | `customers` | Demo customer profiles |
| `card_service` | `cards` | Card catalogue |
| `card_service` | `customer_cards` | Customer-to-card relationships and account details |
| `spending_service` | `quarterly_spending` | Quarterly spending by customer card |
| `benefits_service` | `benefits` | Benefits associated with cards |
| `benefits_service` | `benefit_rules` | Spend thresholds and benefit rules |
| `benefits_service` | `offers` | Merchant offer records |
| `benefits_service` | `offer_cards` | Mapping between offers and cards |
| `benefits_service` | `offer_conditions` | Conditions associated with offers |

The seeded demonstration database currently contains:

| Data | Records |
|---|---:|
| Customers | 8 |
| Cards | 12 |
| Customer-card links | 16 |
| Quarterly spending records | 16 |
| Benefits | 20 |
| Benefit rules | 6 |
| Offers | 4 |
| Offer-card mappings | 14 |
| Offer conditions | 7 |

The backend uses `spring.jpa.hibernate.ddl-auto=validate`. The database schema must therefore exist before the application starts; Hibernate validates the mapped schema rather than creating the tables.

## API reference

All endpoints use the base path:

```text
/api/v1/customers
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/search?name={name}` | Search demo customers by name |
| GET | `/{customerId}/cards` | Retrieve the customer's linked cards |
| GET | `/{customerId}/spending?year={year}&quarter={quarter}` | Retrieve quarterly spending |
| GET | `/{customerId}/benefits?year={year}&quarter={quarter}` | Retrieve benefit eligibility details |
| GET | `/{customerId}/offers` | Retrieve offers mapped to the customer's cards |
| GET | `/{customerId}/dashboard?year={year}&quarter={quarter}` | Retrieve the consolidated dashboard |

The spending, benefits and dashboard endpoints default to `year=2026` and `quarter=Q3` when those query parameters are omitted.

### Example requests

Search for a customer:

```bash
curl "https://credit-benefits-api.onrender.com/api/v1/customers/search?name=Rahul"
```

Retrieve a customer's Q3 2026 dashboard:

```bash
curl "https://credit-benefits-api.onrender.com/api/v1/customers/CUST001/dashboard?year=2026&quarter=Q3"
```

Replace `CUST001` with a customer ID returned by the search endpoint.

## Run locally

### Prerequisites

Install the following tools:

- Node.js 24.x and npm.
- Java 21.
- Docker, if you need to run PostgreSQL locally in a container.
- Access to a PostgreSQL database containing the application schemas and demo data.

### 1. Start the backend

First, make sure your PostgreSQL database is running and contains the four schemas and nine tables described in [Database design](#database-design).

Open a terminal at the backend project folder:

```bash
cd backend/credit-benefits-api
```

Set the database connection variables. Replace the example password with your local database password:

```bash
export DB_URL="jdbc:postgresql://localhost:5432/credit_benefits"
export DB_USERNAME="appuser"
export DB_PASSWORD="your-local-database-password"
```

Start the Spring Boot application:

```bash
./mvnw spring-boot:run
```

The backend starts on:

```text
http://localhost:8081
```

On Windows, use `mvnw.cmd spring-boot:run`.

### 2. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a file named `.env.local` inside the `frontend` folder:

```env
NEXT_PUBLIC_API_URL=http://localhost:8081
```

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Build for production

Build the frontend:

```bash
cd frontend
npm run build
```

Package the backend:

```bash
cd backend/credit-benefits-api
./mvnw -DskipTests package
```

## Environment variables

Configure environment variables in the hosting platform or local environment. Never commit passwords, access tokens or other secrets to Git.

| Variable | Used by | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Frontend | Base URL of the Spring Boot API |
| `DB_URL` | Backend | JDBC connection URL for PostgreSQL |
| `DB_USERNAME` | Backend | PostgreSQL connection username |
| `DB_PASSWORD` | Backend | PostgreSQL password; keep this secret |
| `CORS_ALLOWED_ORIGINS` | Backend | Comma-separated list of allowed frontend origins |

For local development, `NEXT_PUBLIC_API_URL` is usually `http://localhost:8081`.

For the current hosted setup, the frontend points to:

```text
https://credit-benefits-api.onrender.com
```

When connecting Render to Supabase, use the Supabase connection details shown in your project's **Database → Connect** settings. The JDBC URL must use the appropriate pooler or database host, database name and SSL configuration for that connection method. The username format depends on the connection method; use the exact value provided by Supabase.

For `CORS_ALLOWED_ORIGINS`, use the deployed frontend origin, for example:

```text
https://creditcard-benefits.vercel.app
```

The backend CORS configuration accepts comma-separated origins. Avoid using a wildcard origin for a production application.

## Deployment

The project is currently deployed using the following services:

| Component | Platform | Location |
|---|---|---|
| Frontend | Vercel | [creditcard-benefits.vercel.app](https://creditcard-benefits.vercel.app) |
| Backend API | Render | [credit-benefits-api.onrender.com](https://credit-benefits-api.onrender.com) |
| PostgreSQL database | Supabase | Managed PostgreSQL |

### Frontend deployment (Vercel)

The Vercel project is connected to the GitHub repository and uses the `frontend` directory as its root directory.

Configure:

- Root directory: `frontend`
- Framework: Next.js
- Environment variable: `NEXT_PUBLIC_API_URL=https://credit-benefits-api.onrender.com`

A push to the production branch can trigger a new deployment through the Git integration.

### Backend deployment (Render)

The Render web service uses the Dockerfile at:

```text
backend/credit-benefits-api/Dockerfile
```

The service builds and runs the Java 21 Spring Boot application. Configure the database connection variables and `CORS_ALLOWED_ORIGINS` in the Render service's environment settings.

### Database (Supabase)

Supabase hosts the PostgreSQL database. The backend connects to it through JDBC. Keep the database password in Render's secret environment variables; do not expose it to the browser or commit it to the repository.

## Security and demo-data notes

This project is intended for development, learning and demonstration—not production banking use.

- **Synthetic data only:** The seeded customers, card accounts and spending values are sample records. Do not enter real customer, card or payment data.
- **Offers are unverified:** Demo offer records may be labelled `UNVERIFIED`; merchant details and terms should not be treated as current or authoritative.
- **Eligibility is illustrative:** The displayed eligibility result is calculated from this demo's configured benefit rules and spending data. Actual issuer rules may differ.
- **No production authentication:** Do not expose customer-specific financial information through this demo as though it were a secured customer banking service.
- **Row Level Security (RLS):** Supabase reported RLS disabled on the nine application tables at the time of deployment. Before exposing these schemas through the Supabase Data API or using real data, review the exposed-schema configuration, enable RLS where appropriate, and create policies that match the intended access model. Enabling RLS without suitable policies can block access.
- **CORS:** Restrict `CORS_ALLOWED_ORIGINS` to the trusted frontend domains rather than a wildcard.
- **Secrets:** Keep `DB_PASSWORD`, database connection details and any future API secrets out of Git and frontend environment variables.

## Future improvements

Potential next steps for the project:

- Add authentication and customer-level authorisation.
- Design and test database access policies, including Supabase RLS where applicable.
- Add automated backend and frontend tests.
- Add API documentation with OpenAPI / Swagger.
- Add pagination, improved search and more robust API error handling.
- Expand the benefit-rule engine and support issuer-specific rule versions.
- Add offer verification workflows and timestamps.
- Add monitoring, structured logging and deployment health checks.

---

## Disclaimer

Credit Benefits Hub is an independent educational software project created to demonstrate full-stack application development and deployment. Card names and issuer references are used only to describe the synthetic demonstration dataset. This project is not affiliated with or endorsed by ICICI Bank or any card network, and it does not provide official financial, banking or card-benefit information.

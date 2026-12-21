# Hosting setup

This repository is prepared for Supabase Postgres, a Render Docker web service for the Spring Boot API, and a Vercel project for the Next.js frontend.

## 1. Create the database in Supabase

1. Create a Supabase project and set a strong database password.
2. In **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql).
3. In **Connect**, choose **Session pooler** and copy the host, port, and database username shown for your project. Session mode works from IPv4-only hosts and supports this persistent Spring Boot/JPA backend. Keep the password in your service's secret settings.

The API expects these Render environment variables:

- `DB_URL`: `jdbc:postgresql://<session-pooler-host>:5432/postgres?sslmode=require`
- `DB_USERNAME`: the session-pooler username copied from Supabase (usually `postgres.<project-ref>`)
- `DB_PASSWORD`: the Supabase database password
- `CORS_ALLOWED_ORIGINS`: the exact Vercel site origin, such as `https://your-app.vercel.app` (comma-separated origins are supported)

Do not put database credentials in this repository or in any `NEXT_PUBLIC_*` variable. The database starts empty after the schema is created; import your demo data separately if you want the sample dashboard populated.

## 2. Deploy the API to Render

1. In Render, create a **Blueprint** from this GitHub repository and select `render.yaml`.
2. Set the four environment variables above when Render prompts for them.
3. Deploy and wait for `/actuator/health` to pass. The service listens on Render's `PORT` automatically.
4. Copy the API service's public origin, for example `https://credit-benefits-api.onrender.com`.

## 3. Deploy the UI to Vercel

1. Import this GitHub repository into Vercel.
2. Set the project **Root Directory** to `frontend`.
3. Add `NEXT_PUBLIC_API_URL` with the Render API origin (no trailing slash) for Production, Preview, and Development as appropriate.
4. Deploy the project and copy its production origin.
5. Add the production origin to Render's `CORS_ALLOWED_ORIGINS`, then redeploy the API. Add any preview origins only if you intend to use them.

## Before using real customer information

This demo's customer and dashboard endpoints do not require authentication. Restricting CORS does not secure an API from direct HTTP requests. Keep the hosted instance on synthetic/demo data until authentication, authorization, and appropriate handling of personal and financial data are added.

# Port25 | Disposable Email Service

A high-performance, privacy-focused disposable email service built with the modern **Next.js**, **Supabase**, and **Cloudflare** stack. 

## 🚀 The Vision
In an era of digital tracking, **Port25** provides a "stealth-mode" layer for the internet. It allows users to generate instant, temporary inboxes to bypass forced signups and protect their primary email from spam. 

The project is designed with a "Fake Landing Page" architecture—presenting a sleek, premium tech aesthetic that masks its utility for an added layer of user privacy.

## 🛠️ Tech Stack
* **Frontend:** Next.js 15 (App Router, TypeScript, Tailwind CSS)
* **Backend:** Supabase (PostgreSQL, Realtime, Edge Functions)
* **Infrastructure:** Cloudflare Email Routing & Workers
* **Deployment:** Vercel
* **AI-Orchestration:** Built using Agentic workflows in Cursor (Claude 3.7/4o)

## 🏗️ Key Features
- **Instant Generation:** Automated inbox creation on page load.
- **Realtime Inbox:** Emails appear instantly via Supabase Realtime subscriptions (no refresh needed).
- **Architecture:** SMTP traffic handled by Cloudflare and piped to the database via secure Webhooks.
- **Premium UI:** A futuristic, dark-mode interface optimized for speed and clarity.

---
*Created by [Fredrik Thulin] • Powered by the Cursor + Supabase + Vercel ecosystem.*
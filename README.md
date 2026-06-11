<div align="center">
  <h1>Mercato</h1>

  **Mercato** is a premium, self-hosted price tracking dashboard that monitors product pages across major e-commerce platforms (Amazon, Zara, Walmart, etc.) in real time. It uses AI-powered extraction to scrape prices, logs historical data, visualizes trends, and dispatches automated email notifications when prices drop below your custom target thresholds.

  [![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
  [![Resend](https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white)](https://resend.com/)
  [![Firecrawl](https://img.shields.io/badge/Firecrawl-F6B156?style=for-the-badge&logo=firecrawl&logoColor=white)](https://firecrawl.dev/)
  [![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=for-the-badge&logo=recharts&logoColor=white)](https://recharts.org/)

</div>

---

## 🎯 Key Features

- 🔍 **Universal Product Tracker** — Paste any e-commerce URL. Firecrawl handles JS rendering, rotating proxies, and anti-bot bypass automatically.
- 📊 **Price History Charts** — Interactive area charts show price trends over time.
- 🔔 **Custom Alert Thresholds** — Set a target price per product. Mercato alerts you only when the price drops below that specific number.
- 📧 **Instant Email Alerts** — Powered by Resend to deliver formatted price-drop notifications directly to your inbox.
- 🧪 **Alert Pipeline Simulator** — One-click test button to verify your email flow is working without waiting for a real price drop.
- 🔐 **Google OAuth** — User sessions managed securely via Supabase SSR Auth with Row Level Security (RLS).
- 🔄 **Automated Daily Sweeps** — Supabase `pg_cron` triggers price checks every day at 9 AM UTC.

---

## 📋 Database Schema

All migrations live in [`supabase/migrations/`](./supabase/migrations/).

### `products` table
```sql
create table products (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  url text not null,
  name text not null,
  current_price numeric(10,2) not null,
  currency text not null default 'USD',
  image_url text,
  target_price numeric(10,2),          -- User's alert threshold
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  constraint products_user_url_unique unique (user_id, url)
);
```

### `price_history` table
```sql
create table price_history (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade not null,
  price numeric(10,2) not null,
  currency text not null,
  checked_at timestamp with time zone default now()
);
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) account
- A [Firecrawl](https://firecrawl.dev) API key
- A [Resend](https://resend.com) API key
- Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com)

### 1. Install Dependencies
```bash
npm install
```

### 2. Create `.env.local`
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

FIRECRAWL_API_KEY=fc-your-key

RESEND_API_KEY=re_your-key
RESEND_FROM_EMAIL=onboarding@resend.dev

CRON_SECRET=your-random-32-byte-hex
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

To generate `CRON_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Run Supabase Migrations
Execute the contents of both files in the Supabase SQL Editor:
1. `supabase/migrations/001_schema.sql`
2. `supabase/migrations/002_setup_cron.sql` *(update the URL and secret after deployment)*

### 4. Enable Google Auth in Supabase
- Supabase Dashboard → Authentication → Providers → Google → Enable
- Paste your Google Client ID and Client Secret
- Add `https://<your-project>.supabase.co/auth/v1/callback` to your Google Console Authorized Redirect URIs

### 5. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🧪 Testing the Alert Pipeline

1. Add a product via the URL input.
2. Set a **target price** slightly above the current price in the card's threshold field and click **Save**.
3. Click **Test Email** to dispatch a simulated price-drop alert directly to your inbox.

---

## 🌐 Deployment (Vercel)

1. Push to GitHub, then connect your repo in [vercel.com](https://vercel.com).
2. Add all environment variables from `.env.local` in Vercel Project Settings.
3. After deployment, update `supabase/migrations/002_setup_cron.sql` with your actual Vercel URL and re-run it in Supabase SQL Editor.
4. Add your Vercel URL to Google Console Authorized Redirect URIs.

---

## 📄 License

MIT

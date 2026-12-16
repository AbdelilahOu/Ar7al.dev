---
title: AttijariFlare
label: "Solo · Personal tool"
seoTitle: "AttijariFlare: Personal Finance Tracker for Bank Statements | Abdelilah Ouaadouch"
description: "Personal finance tracker that turns monthly Attijariwafa bank PDF statements into a categorized ledger, built entirely on Cloudflare's free tier."
seoKeywords:
  - personal finance tracker
  - bank statement PDF parser
  - Cloudflare Workers AI
  - Cloudflare Queues
  - Vectorize merchant categorization
  - AttijariFlare
tech:
  - name: Cloudflare Workers
    use: "Runs the API, the two queue consumers, and the frontend as static assets"
  - name: Workers AI
    use: "Converts each PDF to markdown, extracts transactions with Llama 3.3 70B, and embeds merchant names with bge-m3"
  - name: Queues
    use: "Separate ingest and enrichment pipelines, each with its own dead-letter queue"
  - name: Vectorize
    use: "Holds merchant embeddings so new transactions take the category of similar confirmed merchants"
  - name: D1
    use: "Stores statements, transactions, merchants, categories and splits, in the EU jurisdiction"
  - name: R2
    use: "Stores the uploaded PDF statements, also in the EU jurisdiction"
  - name: Hono
    use: "The HTTP server inside the API Worker"
  - name: oRPC
    use: "Typed procedures between the frontend and the API, validated with Zod"
  - name: Drizzle ORM
    use: "Schema, migrations and queries for D1"
  - name: Better Auth
    use: "Email and password sign-in, with sign-ups switched off in production"
  - name: Solid
    use: "The frontend, on Solid 2 with Solid Router and TanStack Query"
  - name: Tailwind CSS
    use: "Styling, light and dark themes"
  - name: Alchemy
    use: "Infrastructure as TypeScript for the dev, per-PR preview and production stages"
  - name: GitHub Actions
    use: "Deploys a preview on every pull request and production on every push to main"
image: ./images/AttijariFlare.png
imageAlt: "AttijariFlare's dashboard with sample data, showing money in, money out, net and closing balance for October 2026, a monthly totals chart, and spending by category in MAD"
web: https://finance.ar7al.dev
github: https://github.com/AbdelilahOu/AttijariFlare
createdAt: "2026-11-25"
updatedAt: "2026-12-16"
published: true
relatedPosts:
  - go-driver-interface-pattern
  - ai-agents-remote-control-for-dummies
relatedProjects:
  - dbmcp
  - mahalli
---

AttijariFlare reads the monthly PDF statements from my Moroccan bank and turns them into a ledger I can trust. My bank only gives me a PDF each month—no export, no API—and every budgeting app wants a bank connection that doesn't exist for it. I built it solo to work from the PDF I already get: upload it, let AI extract the rows, catch any mistakes automatically, split cash withdrawals, and read the totals. Sign-ups are closed since it's a personal tool, so the live URL is a landing page with the app behind sign-in.

## The interesting parts

### Catching LLM extraction errors before they corrupt balances

LLMs are good at reading messy bank PDFs, but you cannot trust them blindly with financial numbers. If Llama 3.3 70B drops a row or flips a sign, a naive pipeline silently poisons every monthly total.

The ingest consumer converts each PDF to markdown with Workers AI, splits it into chunks, and asks Llama 3.3 70B in JSON mode for every transaction's date, description, signed amount, and running balance. After extraction, the app enforces two deterministic invariants: the opening balance plus every signed transaction must equal the closing balance, and each row's running balance must follow from the one before it. Failed chunks automatically bisect and retry, row fingerprints make re-ingesting a statement a no-op, and any balance mismatch flags the statement for review instead of silently accepting bad totals.

### Categorizing French & Arabic merchants without burning LLM quota

Calling a 70B model on every transaction is slow, inconsistent, and burns through Cloudflare's free-tier neuron quota. Moroccan bank statements also mix French and Arabic merchant strings, which trips up simple keyword rules.

Instead of hitting the LLM first, the enrichment step embeds merchant names with multilingual `bge-m3` and queries Vectorize against confirmed merchants. Close matches get categorized deterministically without touching the LLM; only genuinely unseen merchants fall back to the model with a confidence score. Whenever I fix a category, the app updates that merchant's vector memory and offers to backfill its past transactions.

### Keeping one bad PDF from blocking the pipeline

A malformed statement or a slow LLM call shouldn't stall everything else in the queue. Statements are deduplicated by file hash, stored in R2, and tracked through explicit states (`queued`, `extracting`, `parsed`, `needs review`, `failed`).

Extraction and merchant enrichment run on two separate Cloudflare Queues, each with its own dead-letter queue. If a PDF fails repeatedly, it lands in its DLQ without holding up categorization or losing messages for other statements.

### Running dev, per-PR previews, and prod for $0 on Cloudflare

The whole stack—Hono + oRPC API, both queue consumers, Solid 2 static frontend, EU-jurisdiction D1 and R2, Workers AI, and Vectorize—runs inside Cloudflare's free tier. Infrastructure is defined in TypeScript with Alchemy across three stages: local dev, an isolated preview per pull request on its own subdomain with a fresh database, and production deployed by GitHub Actions on every push to `main`.

## Also in the app

### Split cash withdrawals

A cash withdrawal (or any debit) can be split into parts with its own category and note, with helpers to split evenly or fill the remainder. Reports count the parts instead of the lump-sum withdrawal so they show where the cash actually went.

### Dashboard & review queue

Shows money in, money out, net and closing balance across any range of months, a monthly totals chart, spending by category, and a focused review queue for uncategorized rows, low-confidence matches, unsplit cash, and flagged statements.

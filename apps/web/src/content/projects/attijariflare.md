---
title: AttijariFlare
label: "Solo · Personal tool"
seoTitle: "AttijariFlare: Bank Statement Finance Tracker | Ar7al"
description: "Personal finance tracker that turns monthly Attijariwafa bank PDF statements into a categorized ledger, built entirely on Cloudflare's free tier."
applicationCategory: FinanceApplication
operatingSystem: Web
seoKeywords:
  - personal finance tracker
  - bank statement PDF parser
  - Cloudflare Workers AI
  - Cloudflare Queues
  - Vectorize merchant categorization
  - AttijariFlare
tech:
  - name: Cloudflare Workers
    use: "Runs the API, two queue consumers, and static frontend"
  - name: Workers AI
    use: "PDF to markdown, Llama 3.3 70B extraction, and bge-m3 embeddings"
  - name: Queues
    use: "Separate ingest and enrichment pipelines, each with a DLQ"
  - name: Vectorize
    use: "Matches new transactions against confirmed merchant embeddings"
  - name: D1
    use: "Stores statements, transactions, merchants, categories, and splits"
  - name: R2
    use: "Stores uploaded bank PDFs in the EU jurisdiction"
  - name: Hono
    use: "HTTP server inside the API Worker"
  - name: oRPC
    use: "Typed, Zod-validated procedures between web and API"
  - name: Drizzle ORM
    use: "D1 schema, migrations, and queries"
  - name: Better Auth
    use: "Email and password auth, with sign-ups off in prod"
  - name: Solid
    use: "Frontend on Solid 2, Solid Router, and TanStack Query"
  - name: Tailwind CSS
    use: "Styling across light and dark themes"
  - name: Alchemy
    use: "TypeScript IaC for local dev, PR previews, and prod"
  - name: GitHub Actions
    use: "Deploys PR previews and pushes to main automatically"
icon: ./images/attijariflare-icon.png
image: ./images/AttijariFlare.png
imageAlt: "AttijariFlare's redesigned homepage hero showing the new brand icon, headline 'Your bank statement, turned into clarity in MAD.', and sign-in and self-hosting actions"
web: https://finance.ar7al.dev
github: https://github.com/AbdelilahOu/AttijariFlare
createdAt: "2026-11-25"
updatedAt: "2026-12-30"
published: true
relatedPosts:
  - ai-agents-remote-control-for-dummies
relatedProjects:
  - juryrigg
---

<script>
  import AttijariBalanceCheckDiagram from "$lib/components/diagrams/AttijariBalanceCheckDiagram.svelte";
  import AttijariFlarePipelineDiagram from "$lib/components/diagrams/AttijariFlarePipelineDiagram.svelte";
  import AttijariQueueIsolationDiagram from "$lib/components/diagrams/AttijariQueueIsolationDiagram.svelte";
  import AttijariVectorMatchDiagram from "$lib/components/diagrams/AttijariVectorMatchDiagram.svelte";
</script>

AttijariFlare turns the monthly PDF statements from my Moroccan bank into a ledger I can actually trust. My bank has no CSV export and no API, so I built a personal tool around the PDF I already get: upload it, extract the rows with AI, verify the math, split cash withdrawals, and check the totals. Sign-ups are closed, so the live link is a landing page with the app behind login.

## The interesting parts

### Catching LLM mistakes before they ruin balances

You can't trust an LLM with money. If Llama 3.3 70B drops a row or flips a sign, every monthly total drifts silently. Each extracted chunk has to pass two balance checks before it touches D1.

<AttijariBalanceCheckDiagram />

### Categorizing French & Arabic merchants cheaply

Calling a 70B model on every transaction burns through the free neuron quota, and mixed French/Arabic merchant names break keyword rules. Once I confirm a merchant, it gets stored in Vectorize so repeat transactions skip the LLM.

<AttijariVectorMatchDiagram />

### Keeping one bad PDF from stalling the queue

Extraction and enrichment run on separate Cloudflare Queues, each with its own dead-letter queue, so one bad PDF gets set aside without holding up the rest.

<AttijariQueueIsolationDiagram />

### Running dev, PR previews, and prod for $0

Everything runs on Cloudflare's free tier: the Hono and oRPC API, both queue consumers, the Solid 2 frontend, EU D1 and R2, Workers AI, and Vectorize. Alchemy defines all three stages in TypeScript, and GitHub Actions spins up an isolated preview with a fresh database for every PR.

## Also in the app

### Split cash withdrawals

Any cash withdrawal or debit can be split into parts, each with its own category and note. Reports count the parts instead of the lump sum so I can see where the cash went.

### Dashboard & review queue

The dashboard shows money in, money out, net, and closing balance across any month range. There is also a review queue for uncategorized rows, low-confidence matches, unsplit cash, and flagged statements.

<AttijariFlarePipelineDiagram />

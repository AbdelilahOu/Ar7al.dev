---
title: Juryrigg
label: "Solo · Open source"
seoTitle: "Juryrigg: Edge-Native Observability & Auto-Fix Agent | Ar7al"
description: "Open-source observability and auto-fix agent on Cloudflare Workers that triages failures, drafts verified diffs, and opens PRs on email approval."
seoDescription: "Open-source observability and auto-fix agent built on Cloudflare Workers, Workflows, Artifacts, Clef 2, and Workers AI with email approval before opening PRs."
applicationCategory: DeveloperApplication
operatingSystem: Web
seoKeywords:
  - edge-native observability agent
  - Cloudflare Workers auto-fix agent
  - Cloudflare Workflows human-in-the-loop
  - Cloudflare Artifacts
  - Cloudflare Clef 2
  - Workers AI code patching
  - Juryrigg
tech:
  - name: Cloudflare Workers
    use: "Runs the web app and private API Worker over a Service Binding"
  - name: Workflows
    use: "Durable state machine that pauses at zero CPU for approval"
  - name: Artifacts
    use: "Git storage for cheap file reads and ephemeral patch forks"
  - name: Workers AI
    use: "Clef 2 for triage, Qwen 2.5 Coder 32B for diagnosis and diffs"
  - name: D1
    use: "Stores connected repos, incidents, diagnoses, and user policies"
  - name: KV
    use: "Deduplicates alert spikes and tracks single-use approval nonces"
  - name: Email Service
    use: "Sends signed approve and reject links straight to your inbox"
  - name: isomorphic-git
    use: "Applies diffs, commits, and pushes fix branches inside the Worker"
  - name: Hono
    use: "HTTP server inside the private API Worker"
  - name: oRPC
    use: "Typed, Zod-validated RPC between the console and the API"
  - name: Drizzle ORM
    use: "D1 schema, relations, and generated migrations"
  - name: Better Auth
    use: "Session auth on the API Worker, proxied through the web app"
  - name: Solid
    use: "Landing page, docs, and incident console on Solid 2 SSR"
  - name: Tailwind CSS
    use: "Styling across the console, diff viewer, and landing page"
  - name: Alchemy
    use: "TypeScript IaC for D1, KV, Workflows, Artifacts, and Email"
image: ./images/Juryrigg.png
imageAlt: "Juryrigg's homepage showing the live incident workflow trace at step 03 (Diagnose) with a dry-run validated unified diff from Cloudflare Artifacts and Workers AI, alongside key metrics"
web: https://juryrigg.ar7al.dev
github: https://github.com/AbdelilahOu/Juryrigg
createdAt: "2026-12-22"
updatedAt: "2026-12-23"
published: true
relatedPosts:
  - ai-agents-remote-control-for-dummies
relatedProjects:
  - attijariflare
---

Juryrigg is an open-source observability and auto-fix agent running completely on Cloudflare Workers. I built it to try out Cloudflare's newer features (Workflows, Artifacts, Clef 2, Email Service, and private Service Bindings) in one real app. It listens to GitHub webhooks and Cloudflare Logpush, drops noise early, writes a tested patch, and waits for an email click before opening a PR.

## The interesting parts

### Filtering out noise with Clef 2 first

Most production alerts and broken CI runs aren't code bugs. They're random timeouts, missing env vars, or bad secrets. Calling a 32B coding model on every failure wastes quota and produces useless diffs.

Every webhook gets HMAC-verified, fingerprinted, and deduplicated in KV and D1 first. Then Clef 2 (`@cf/cloudflare/clef-2`) scores whether the failure is actually patchable in code. If it's a config issue or a transient blip, the workflow stops right there with zero file reads and zero LLM calls.

### Staying inside Artifacts' free tier

Cloudflare Artifacts caps the free tier at 100 MB total storage, 32 MB per repo, and 1,000 weighted ops a day. Cloning a repo on every incident would burn through that immediately.

Instead, Juryrigg reads only the files from the stack trace using `repo.readFile()` (0.01 ops each). Qwen 2.5 Coder 32B verifies the bug, drafts a unified diff, and dry-runs it in memory before emailing anyone. Only after approval does it create a shallow fork, apply the patch with `isomorphic-git` on a `juryrigg/fix-*` branch, open the PR, and delete the fork in `finally`.

### Human approval with zero idle CPU

Waiting on a human can take hours, and letting an agent push straight to `main` is a bad idea. Email scanners also prefetch links, which breaks naive one-click approve URLs.

Each incident runs in a Cloudflare Workflow that sends a signed email and sleeps on `step.waitForEvent()`, using zero CPU while waiting. `GET /approvals/:token` only shows a confirmation page. The workflow only resumes on an explicit `POST` with a single-use KV nonce, and never touches `main`.

### Private API Worker behind a Service Binding

`apps/server` deploys with `workersDev: false` and no public domain. It connects privately to `apps/web` over a Cloudflare Service Binding, so all auth, webhook, and approval traffic stays on `juryrigg.ar7al.dev`.

## Also in the app

### Incident console & diff viewer

Shows deduplicated incidents, occurrence counts, Clef 2 triage notes, step-by-step workflow timelines, and the generated diff with a link to the PR.

### Repo picker, policies & self-hosting docs

Includes a one-click GitHub repo picker, per-user settings for approval email and Clef 2 thresholds, and a `/docs` guide to self-host with just a Cloudflare and GitHub account.

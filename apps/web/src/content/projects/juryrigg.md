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
    use: "Runs the Solid 2 SSR web app and the private Hono API Worker, linked over a Service Binding"
  - name: Workflows
    use: "Durable per-incident state machine that retries steps and pauses at zero CPU on step.waitForEvent()"
  - name: Artifacts
    use: "Versioned Git storage for cheap repo.readFile() inspection and ephemeral shallow patch forks"
  - name: Workers AI
    use: "Runs Clef 2 for Pass 0 triage and Qwen 2.5 Coder 32B for two-pass root-cause verification and unified diffs"
  - name: D1
    use: "Stores connected repositories, incidents, triage verdicts, diagnoses, and user policies"
  - name: KV
    use: "Deduplicates alert spikes by stack-trace fingerprint and tracks single-use approval nonces"
  - name: Email Service
    use: "Delivers signed, single-use approve and reject links directly to the operator's inbox"
  - name: isomorphic-git
    use: "Applies validated diffs, commits to a juryrigg/fix-* branch, and pushes to GitHub inside the Worker"
  - name: Hono
    use: "The HTTP server inside the private API Worker for webhooks, approval callbacks, and oRPC"
  - name: oRPC
    use: "Typed, Zod-validated procedures shared between the Solid 2 console and the API Worker"
  - name: Drizzle ORM
    use: "SQLite schema, relations, and generated migrations for D1"
  - name: Better Auth
    use: "Session authentication mounted on the private API Worker and proxied through the web app"
  - name: Solid
    use: "The landing page, self-hosting docs, and incident console on Solid 2 SSR, Solid Router, TanStack Query, and @ui-sdk/solid"
  - name: Tailwind CSS
    use: "Styling across the monochrome console, diff viewer, and landing page"
  - name: Alchemy
    use: "Infrastructure as TypeScript in packages/infra for D1, KV, Workflows, Artifacts, Email, and Service Bindings"
image: ./images/Juryrigg.png
imageAlt: "Juryrigg's homepage showing the live incident workflow trace at step 03 (Diagnose) with a dry-run validated unified diff from Cloudflare Artifacts and Workers AI, alongside key metrics"
web: https://juryrigg.ar7al.dev
github: https://github.com/AbdelilahOu/Juryrigg
createdAt: "2026-12-22"
updatedAt: "2026-12-22"
published: true
relatedPosts:
  - ai-agents-remote-control-for-dummies
  - go-driver-interface-pattern
relatedProjects:
  - attijariflare
  - dbmcp
---

Juryrigg is an open-source, edge-native observability and auto-fix agent built entirely on Cloudflare Workers. I built it solo to put Cloudflare's newer platform primitives—Workflows, Artifacts, Clef 2, Workers AI, Email Service, and private Service Bindings—together in one end-to-end app. It watches connected repositories and services via GitHub webhooks and Cloudflare Logpush, filters out noise before touching source code, drafts a dry-run validated patch, and waits for an explicit email sign-off before opening a PR.

## The interesting parts

### Gating noisy alerts with Clef 2 before touching code or LLMs

Production logs and CI runs fail all the time for reasons a code patch cannot fix: transient upstream blips, missing environment variables, or broken secrets. Reading repository files and calling a 32B coding model on every alert burns Artifacts operations and AI neurons, and risks proposing bogus diffs for configuration issues.

Incoming GitHub webhooks (`check_run`, `workflow_run`, `pull_request`) and Cloudflare Logpush alerts are HMAC-verified, fingerprinted, and deduplicated in KV and D1 before starting an `IncidentWorkflow`—and for GitHub Actions failures, the workflow pulls the failed job logs so downstream steps see the real compiler or runtime error. Pass 0 then runs Cloudflare's Clef 2 decision model (`@cf/cloudflare/clef-2`) to classify the incident (`code_bug`, `setup_or_config`, `transient_external`, or `not_actionable`) and score `is_patchable_in_code` as a calibrated probability. Noise and config failures get dismissed early with zero Artifacts reads and zero generative tokens.

### Diagnosing and patching inside Artifacts' free-tier limits

Cloudflare Artifacts' free tier caps storage at 100 MB across the account, 32 MB per repo, and 1,000 weighted operations a day. Cloning a repository upfront on every incident would chew through that budget before a single useful patch landed.

When Clef 2 marks an incident patchable, Juryrigg auto-imports the repo on demand, resolves monorepo package-relative paths, and reads only the relevant files through `repo.readFile()` (0.01 ops per read). `@cf/qwen/qwen2.5-coder-32b-instruct` runs in two passes: Pass 1 verifies the root cause against the real source files, and Pass 2 writes a minimal unified diff that is dry-run validated in memory with sliding-window hunk matching (retrying once on mismatch) before anyone is notified. Only after human approval does the workflow create a shallow ephemeral fork, mint a single short-lived write token (0.2 ops), apply the diff in-Worker with `isomorphic-git` on a `juryrigg/fix-*` branch, push to GitHub, open or update the PR, and delete the ephemeral fork in a `finally` block.

### Zero-CPU human approval over Workflows and Email

Waiting for a human to review a diff can take minutes or hours, and an agent that pushes straight to `main` is a liability. At the same time, email security scanners routinely prefetch links inside incoming messages, which breaks naive one-click approve URLs.

Each incident runs as a Cloudflare Workflow that sends an approval email through Cloudflare Email Service and hibernates on `step.waitForEvent("human-approval")`, consuming zero idle Worker CPU while waiting. Every approve and reject link carries a short-lived HMAC-SHA256-signed token paired with a single-use nonce in KV. `GET /approvals/:token` only renders a confirmation page and never mutates state—the workflow only resumes on an explicit `POST`, and approved patches always land on a dedicated branch rather than `main`.

### Keeping the API Worker private behind a Service Binding

Exposing the API on its own public subdomain or `*.workers.dev` URL doubles the surface area to secure and adds extra origins for auth cookies and webhooks to juggle.

`apps/server` deploys with `workersDev: false` and no custom domain, bound privately to `apps/web` through a Cloudflare Service Binding (`API`). All browser traffic, webhooks, and approval callbacks (`/api/auth/*`, `/rpc/*`, `/webhooks/*`, `/approvals/*`) terminate on `juryrigg.ar7al.dev` and forward internally over `env.API.fetch(...)`, with the full stack defined in TypeScript using Alchemy 2.

## Also in the app

### Incident console & workflow timeline

Lists deduplicated incidents with their source, status, occurrence count, Clef 2 triage reasoning, step-by-step workflow timeline, and a unified diff viewer linking straight to the generated branch or pull request.

### Connected projects, policies & self-hosting docs

Includes a GitHub repository search picker to map services to repositories in one click, per-user policy controls for approval email, Clef 2 patchability threshold, and max files read per incident, plus a `/docs` self-hosting guide requiring only a Cloudflare and GitHub account.

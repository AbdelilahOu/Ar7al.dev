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

<script>
  import JuryriggApprovalSafeDiagram from "$lib/components/diagrams/JuryriggApprovalSafeDiagram.svelte";
  import JuryriggArchitectureDiagram from "$lib/components/diagrams/JuryriggArchitectureDiagram.svelte";
  import JuryriggArtifactsQuotaDiagram from "$lib/components/diagrams/JuryriggArtifactsQuotaDiagram.svelte";
  import JuryriggClefGateDiagram from "$lib/components/diagrams/JuryriggClefGateDiagram.svelte";
</script>

Juryrigg is an open-source observability and auto-fix agent running completely on Cloudflare Workers. I built it to try out Cloudflare's newer features (Workflows, Artifacts, Clef 2, Email Service, and private Service Bindings) in one real app. It listens to GitHub webhooks and Cloudflare Logpush, drops noise early, writes a tested patch, and waits for an email click before opening a PR.

## The interesting parts

### Filtering out noise with Clef 2 first

Most production alerts and broken CI runs aren't code bugs; they're timeouts, missing env vars, or bad secrets. Calling a 32B coding model on every failure wastes quota and produces bad diffs, so Clef 2 (`@cf/cloudflare/clef-2`) checks every alert before any file is opened.

<JuryriggClefGateDiagram />

### Staying inside Artifacts' free tier

Cloudflare Artifacts caps the free tier at 100 MB total storage, 32 MB per repo, and 1,000 weighted ops a day. Cloning on every alert burns through that fast, so Juryrigg only reads the files mentioned in the stack trace first and doesn't create a fork until you approve.

<JuryriggArtifactsQuotaDiagram />

### Human approval with zero idle CPU

Waiting on a human can take hours, and email scanners routinely prefetch links, which breaks naive one-click approve URLs. Each incident pauses on `step.waitForEvent()` and separates safe `GET` previews from nonce-verified `POST` approvals.

<JuryriggApprovalSafeDiagram />

## Also in the app

### Incident console & diff viewer

You can browse deduplicated incidents with occurrence counts, Clef 2 triage notes, step-by-step workflow timelines, and the generated diff alongside a link to the PR.

### Repo picker, policies & self-hosting docs

There is a one-click GitHub repo picker, per-user settings for your approval email and Clef 2 thresholds, and a `/docs` guide for self-hosting with just a Cloudflare and GitHub account.

<JuryriggArchitectureDiagram />

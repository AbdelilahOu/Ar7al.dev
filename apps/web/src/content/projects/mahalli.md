---
title: Mahalli
label: "Solo · Local-first desktop"
seoTitle: "Mahalli: Local-First B2B Invoicing Software | Ar7al"
description: "Local-first desktop app for Moroccan B2B businesses that handles the whole document chain, from quotes and orders to invoices, payments and credit notes."
applicationCategory: BusinessApplication
operatingSystem: "Windows, macOS, Linux"
seoKeywords:
  - local-first business management software
  - Tauri Rust desktop app
  - SQLite invoicing software
  - Moroccan B2B invoicing
  - Mahalli
tech:
  - name: Tauri v2
    use: "Native packaging, file dialogs, notifications, and auto-updates"
  - name: Rust
    use: "Backend exposed as typed Tauri commands"
  - name: SeaORM
    use: "Entities, migrations, and queries across catalog and tenant crates"
  - name: SQLite
    use: "One database file per workspace, plus a catalog database"
  - name: tauri-specta
    use: "Generates TypeScript bindings straight from Rust commands"
  - name: Nuxt 4
    use: "Frontend running inside the Tauri window"
  - name: TypeScript
    use: "Frontend language"
  - name: Tailwind CSS
    use: "Styling"
  - name: shadcn/vue
    use: "Tables, forms, and dialogs on Radix Vue"
  - name: VeeValidate and Zod
    use: "Form validation for clients, products, and documents"
  - name: Unovis
    use: "Dashboard charts"
  - name: vue-pdf
    use: "Printable PDF generation for quotes, orders, and invoices"
  - name: Nuxt i18n
    use: "Interface translations"
  - name: GitHub Actions
    use: "Formats on push and builds signed releases for all three OSes"
image: ./images/Mahalli.png
imageAlt: "Mahalli's invoices page, listing invoices with their client, status, total and amount paid in MAD"
web: https://mahalli-web.pages.dev/
github: https://github.com/AbdelilahOu/Mahalli
createdAt: "2026-01-15"
updatedAt: "2026-12-23"
published: true
relatedPosts:
  - hello-world
relatedProjects:
  - dbmcp
---

<script>
  import MahalliLifecycleDiagram from "$lib/components/diagrams/MahalliLifecycleDiagram.svelte";
</script>

Mahalli (Arabic for "local") is a local-first desktop app for inventory and B2B invoicing in Morocco. Small businesses need invoicing that works offline without a monthly server, so I built it on Tauri v2, Nuxt 4, Rust, SeaORM, and SQLite. It ships as signed installers for Windows, macOS, and Linux.

## The interesting parts

### Live workspace switching with two SQLite layers

Each workspace is its own SQLite tenant file, while a separate catalog database tracks which one is active. Splitting SeaORM into catalog and tenant crates lets you switch businesses live without restarting, and backing up a workspace is just copying a file.

### Immutable invoices & Moroccan legal compliance

Mahalli covers the full B2B chain: quotes, orders, delivery notes, invoices, partial payments, and credit notes. Once an invoice is finalized, the Rust backend blocks direct edits so fixes have to go through a credit note. ICE, IF, RC, and Patente are built into the schema and PDF templates.

### Typed Rust-to-Nuxt IPC without Electron

Pairing Tauri v2 with `tauri-specta` generates TypeScript bindings directly from the Rust commands, so every frontend call is type-checked at compile time without shipping Chromium.

## Also in the app

### Inventory, clients & dashboard

The app also tracks stock and products, groups each client's documents and unpaid balances, and renders a multi-language dashboard with Unovis charts.

<MahalliLifecycleDiagram />

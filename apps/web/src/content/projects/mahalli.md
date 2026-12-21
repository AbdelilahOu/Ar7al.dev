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
    use: "Packages the app for Windows, macOS and Linux, with file dialogs, notifications and auto-updates"
  - name: Rust
    use: "The backend, exposed to the frontend as Tauri commands for every document type"
  - name: SeaORM
    use: "Entities, migrations and queries, split into crates for the catalog and tenant databases"
  - name: SQLite
    use: "One database file per workspace, plus a catalog database that tracks them"
  - name: tauri-specta
    use: "Generates TypeScript bindings from the Rust commands, so frontend calls are typed"
  - name: Nuxt 4
    use: "The frontend, running inside the Tauri window"
  - name: TypeScript
    use: "The language for the frontend"
  - name: Tailwind CSS
    use: "Styling"
  - name: shadcn/vue
    use: "UI components for tables, forms and dialogs, built on Radix Vue"
  - name: VeeValidate and Zod
    use: "Form validation for clients, products and documents"
  - name: Unovis
    use: "The charts on the dashboard"
  - name: vue-pdf
    use: "Renders quotes, orders, delivery notes and invoices as printable PDFs"
  - name: Nuxt i18n
    use: "Translations for the interface"
  - name: GitHub Actions
    use: "Formats the code on every push to main and builds signed releases for Windows, macOS and Linux"
image: ./images/Mahalli.png
imageAlt: "Mahalli's invoices page, listing invoices with their client, status, total and amount paid in MAD"
web: https://mahalli-web.pages.dev/
github: https://github.com/AbdelilahOu/Mahalli
createdAt: "2026-01-15"
updatedAt: "2026-12-16"
published: true
relatedPosts:
  - hello-world
  - go-driver-interface-pattern
relatedProjects:
  - dbmcp
  - attijariflare
---

Mahalli (Arabic for "local") is a local-first desktop app for inventory and invoicing, built around the B2B document chain Moroccan businesses use. Small businesses need invoicing software that works offline without a monthly server to maintain, so I built it on Tauri v2 with a Nuxt 4 frontend and a Rust backend using SeaORM and SQLite. It ships as signed native installers for Windows, macOS, and Linux.

## The interesting parts

### Live workspace switching across two layers of SQLite

Users often manage more than one business entity or want a sandbox to test pricing without mixing data, and they shouldn't have to restart the app or run a server to switch between them.

Each workspace lives in its own SQLite tenant database, while a separate catalog database tracks every workspace and which one is active. Splitting SeaORM entities and migrations into separate catalog and tenant crates keeps workspace metadata separate from business documents: switching workspaces hot-swaps the tenant connection live, and backing up or cloning a workspace is just copying a file.

### Immutable invoices and Moroccan legal compliance

In real B2B accounting, you can't silently edit an invoice after it's issued, and every Moroccan business document has to carry legal identifiers for both the seller and the client.

Mahalli models the full document chain: quote, customer order, delivery note, invoice, partial or full payment, and credit note. An approved quote turns into an order, and once an invoice is finalized the Rust backend blocks direct edits so corrections have to go through a credit note. ICE, IF, RC, and Patente are baked into both the data model and the printable PDF templates out of the box.

### Typed Rust-to-Nuxt IPC without Electron's overhead

Pairing Tauri v2 with `tauri-specta` generates TypeScript bindings directly from the Rust commands, so frontend calls across every document type are checked at compile time without bundling Chromium.

## Also in the app

### Inventory, clients, and dashboard

Tracks stock and products, groups each client's documents and unpaid balances together, and renders a dashboard with Unovis charts and multi-language UI support via Nuxt i18n.

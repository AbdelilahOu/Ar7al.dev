---
title: Cobracase
label: "Solo · Full-stack"
seoTitle: "Cobracase: Custom Phone Case E-Commerce Store | Ar7al"
description: "Custom phone case store where customers upload an image, place it on their phone model, pick a color, material and finish, and pay with Stripe."
applicationCategory: ShoppingApplication
operatingSystem: Web
seoKeywords:
  - custom phone case ecommerce
  - Next.js Stripe storefront
  - Drizzle ORM PostgreSQL
  - Cobracase
tech:
  - name: Next.js
    use: "App Router storefront, configurator, server actions, and webhooks"
  - name: TypeScript
    use: "Language across the whole app"
  - name: Tailwind CSS
    use: "Styling on top of shadcn/ui"
  - name: shadcn/ui
    use: "Buttons, dialogs, dropdowns, and dashboard progress bars"
  - name: Drizzle ORM
    use: "Schema and queries for configurations, orders, and users"
  - name: PostgreSQL
    use: "Neon serverless Postgres database"
  - name: Kinde
    use: "Customer sign-in and admin dashboard gating"
  - name: UploadThing
    use: "Stores uploaded images and cropped case designs"
  - name: react-rnd
    use: "Drag and resize controls on the phone mockup"
  - name: Stripe
    use: "Checkout sessions and verified payment webhooks"
  - name: Resend
    use: "Order confirmation emails built with React Email"
web: https://case-ecommerce.vercel.app/
github: https://github.com/AbdelilahOu/Case-ecommerce
createdAt: "2026-01-10"
updatedAt: "2026-12-23"
published: true
relatedPosts:
  - hello-world
relatedProjects:
  - attijariflare
---

<script>
  import CobracaseFlowDiagram from "$lib/components/diagrams/CobracaseFlowDiagram.svelte";
</script>

Cobracase is a custom phone case store built with Next.js, PostgreSQL via Drizzle ORM, Kinde, and Stripe. Customers upload an image, place it on their phone model, pick a color, material, and finish, and check out.

## The interesting parts

### Cropping the print file in the browser

Customers drag and resize their image over a phone mockup with `react-rnd`. Instead of processing images on serverless functions, the configurator redraws the image onto an HTML canvas at the exact chosen scale, crops it to the case bounds in the browser, and uploads the print-ready file through UploadThing.

### Webhook-driven fulfillment

Trusting a Stripe success redirect breaks if a customer closes the tab right after paying. A verified Stripe webhook handles the state change instead: it marks the order paid, saves shipping and billing addresses to Postgres, and sends the confirmation email through Resend.

## Also in the app

### Admin dashboard

A Kinde-gated view lists every paid order, updates fulfillment status, and tracks weekly and monthly revenue against a target.

<CobracaseFlowDiagram />

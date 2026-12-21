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
    use: "The App Router storefront, the case configurator, server actions, and the auth, upload and webhook routes"
  - name: TypeScript
    use: "The language for the whole app"
  - name: Tailwind CSS
    use: "Styling, on top of shadcn/ui components"
  - name: shadcn/ui
    use: "Buttons, dialogs, dropdowns and the progress bars on the admin dashboard"
  - name: Drizzle ORM
    use: "Schema and queries for configurations, orders, users and addresses"
  - name: PostgreSQL
    use: "The database, hosted on Neon and reached through its serverless driver"
  - name: Kinde
    use: "Sign-in before checkout, and the admin check on the dashboard"
  - name: UploadThing
    use: "Stores the uploaded image and the cropped design"
  - name: react-rnd
    use: "Drag and resize the image on top of the phone in the configurator"
  - name: Stripe
    use: "Checkout sessions, and the webhook that marks an order as paid and saves its addresses"
  - name: Resend
    use: "Sends the order confirmation email, written with React Email"
web: https://case-ecommerce.vercel.app/
github: https://github.com/AbdelilahOu/Case-ecommerce
createdAt: "2026-01-10"
updatedAt: "2026-12-16"
published: true
relatedPosts:
  - hello-world
relatedProjects:
  - attijariflare
  - mahalli
---

Cobracase is an online store for custom phone cases built with Next.js, PostgreSQL through Drizzle ORM, Kinde for sign-in, and Stripe for payments. Customers upload an image, position it on their phone model, pick a color, material, and finish, and check out.

## The interesting parts

### Cropping the preview to the exact case in the browser

Customers drag and resize their image freely over a phone mockup with `react-rnd`, but fulfillment needs a print-ready file cropped to the exact case area. Running image processing on serverless functions adds latency and cost, so the configurator redraws the image onto an HTML canvas at the exact coordinates and scale the customer chose, crops it to the case bounds in the browser, and uploads the result through UploadThing. What the customer saw on screen is what gets attached to the order.

### Webhook-driven fulfillment instead of trusting redirects

Marking an order as paid from a client-side Stripe success redirect breaks the moment a customer closes the tab or loses connection right after paying.

Checkout only collects payment and shipping details (for Morocco or the US). A verified Stripe webhook handles the state change: it marks the order paid, saves shipping and billing addresses to PostgreSQL, and triggers the confirmation email through Resend and React Email.

## Also in the app

### Admin dashboard

An admin view gated by Kinde lists every paid order, updates fulfillment status, and tracks weekly and monthly revenue against a target.

<section class="cc-flow mt-phi-xl space-y-phi-md" aria-labelledby="cobracase-flow-heading">
  <h2
    id="cobracase-flow-heading"
    class="!m-0 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl"
  >
    Order &amp; fulfillment flow
  </h2>

  <div class="overflow-x-auto rounded-xs border border-line bg-card p-3 sm:p-4">
    <svg
      class="block h-auto w-full min-w-[580px]"
      viewBox="0 0 720 144"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Cobracase checkout flow: browser canvas crop and upload via UploadThing, Stripe checkout session, and verified webhook updating Neon PostgreSQL and emailing via Resend"
    >
      <defs>
        <marker
          id="cc-arr-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--cc-accent)" />
        </marker>
      </defs>

      <!-- Step 1: Browser Canvas Crop -->
      <rect
        x="12"
        y="16"
        width="210"
        height="112"
        rx="6"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="24" y="36" fill="var(--color-ink-mute)" font-size="8.5" letter-spacing="0.06em">
        01 · BROWSER
      </text>
      <text x="24" y="55" fill="var(--color-ink)" font-size="11" font-weight="600">
        Configurator &amp; Crop
      </text>
      <text x="24" y="74" fill="var(--color-ink-soft)" font-size="9">
        react-rnd drag &amp; resize
      </text>
      <text x="24" y="90" fill="var(--color-ink-soft)" font-size="9"> HTML Canvas exact crop </text>
      <text x="24" y="109" fill="var(--cc-accent)" font-size="8.5"> uploads via UploadThing </text>

      <path
        d="M 222 72 L 254 72"
        fill="none"
        stroke="var(--cc-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#cc-arr-accent)"
      />

      <!-- Step 2: Stripe Checkout -->
      <rect
        x="258"
        y="16"
        width="200"
        height="112"
        rx="6"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="270" y="36" fill="var(--color-ink-mute)" font-size="8.5" letter-spacing="0.06em">
        02 · CHECKOUT
      </text>
      <text x="270" y="55" fill="var(--color-ink)" font-size="11" font-weight="600">
        Kinde + Stripe
      </text>
      <text x="270" y="74" fill="var(--color-ink-soft)" font-size="9">
        model, material &amp; finish
      </text>
      <text x="270" y="90" fill="var(--color-ink-soft)" font-size="9">
        Morocco &amp; US shipping
      </text>
      <text x="270" y="109" fill="var(--color-ink-mute)" font-size="8.5">
        redirect never marks paid
      </text>

      <path
        d="M 458 72 L 490 72"
        fill="none"
        stroke="var(--cc-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#cc-arr-accent)"
      />

      <!-- Step 3: Verified Webhook -->
      <rect
        x="494"
        y="16"
        width="214"
        height="112"
        rx="6"
        fill="var(--cc-accent-bg)"
        stroke="var(--cc-accent)"
        stroke-width="1.25"
      />
      <text
        x="506"
        y="36"
        fill="var(--cc-accent)"
        font-size="8.5"
        font-weight="600"
        letter-spacing="0.06em"
      >
        03 · WEBHOOK
      </text>
      <text x="506" y="55" fill="var(--color-ink)" font-size="11" font-weight="600">
        Verified Fulfillment
      </text>
      <text x="506" y="74" fill="var(--color-ink-soft)" font-size="9">
        marks paid in Neon Postgres
      </text>
      <text x="506" y="90" fill="var(--color-ink-soft)" font-size="9">
        saves shipping addresses
      </text>
      <text x="506" y="109" fill="var(--color-ink-mute)" font-size="8.5">
        Resend + React Email receipt
      </text>
    </svg>
  </div>

  <p class="text-xs leading-6 text-ink-mute">
    Built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Drizzle ORM, Neon
    PostgreSQL, Kinde, UploadThing, Stripe, and Resend.
  </p>
</section>

<style>
  .cc-flow {
    --cc-accent: light-dark(#059669, #10b981);
    --cc-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
  }

  .cc-flow svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .cc-flow .flow-line {
    stroke-dasharray: 5 3;
    animation: cc-dash-flow 1.1s linear infinite;
  }

  @keyframes cc-dash-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cc-flow .flow-line {
      animation: none;
    }
  }
</style>

<section class="mh-diag mt-phi-xl space-y-phi-md" aria-labelledby="mahalli-lifecycle-heading">
  <h2
    id="mahalli-lifecycle-heading"
    class="!m-0 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl"
  >
    Document chain &amp; dual SQLite
  </h2>

  <div class="overflow-x-auto rounded-xs border border-line bg-card p-3 sm:p-4">
    <svg
      class="block h-auto w-full min-w-[600px]"
      viewBox="0 0 720 318"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mahalli diagram showing the immutable B2B document chain from quote to order, delivery note, locked invoice, payments and credit notes, above a dual-layer SQLite workspace switching architecture"
    >
      <defs>
        <marker
          id="mh-arr-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--mh-accent)" />
        </marker>
        <marker
          id="mh-arr-amber"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--mh-amber)" />
        </marker>
        <marker
          id="mh-arr-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--color-ink-mute)" />
        </marker>
      </defs>

      <!-- Top band: B2B Document Chain -->
      <rect
        x="12"
        y="12"
        width="696"
        height="152"
        rx="7"
        fill="var(--mh-band)"
        stroke="var(--color-line)"
        stroke-width="1.1"
      />
      <text
        x="24"
        y="30"
        fill="var(--color-ink-mute)"
        font-size="9"
        font-weight="600"
        letter-spacing="0.06em"
      >
        B2B DOCUMENT LIFECYCLE
      </text>
      <text x="694" y="30" text-anchor="end" fill="var(--mh-accent)" font-size="8.5">
        ICE · IF · RC · PATENTE BUILT IN
      </text>

      <!-- Quote -->
      <rect
        x="24"
        y="52"
        width="96"
        height="52"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text
        x="72"
        y="74"
        text-anchor="middle"
        fill="var(--color-ink)"
        font-size="10.5"
        font-weight="600"
      >
        Quote
      </text>
      <text x="72" y="90" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8.5">
        Devis
      </text>

      <path
        d="M 120 78 L 146 78"
        fill="none"
        stroke="var(--mh-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#mh-arr-accent)"
      />

      <!-- Order -->
      <rect
        x="150"
        y="52"
        width="96"
        height="52"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text
        x="198"
        y="74"
        text-anchor="middle"
        fill="var(--color-ink)"
        font-size="10.5"
        font-weight="600"
      >
        Order
      </text>
      <text x="198" y="90" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8.5">
        Bon commande
      </text>

      <path
        d="M 246 78 L 272 78"
        fill="none"
        stroke="var(--mh-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#mh-arr-accent)"
      />

      <!-- Delivery Note -->
      <rect
        x="276"
        y="52"
        width="106"
        height="52"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text
        x="329"
        y="74"
        text-anchor="middle"
        fill="var(--color-ink)"
        font-size="10.5"
        font-weight="600"
      >
        Delivery
      </text>
      <text x="329" y="90" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8.5">
        Bon livraison
      </text>

      <path
        d="M 382 78 L 408 78"
        fill="none"
        stroke="var(--mh-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#mh-arr-accent)"
      />

      <!-- Finalized Invoice (Immutable) -->
      <rect
        x="412"
        y="44"
        width="132"
        height="68"
        rx="5"
        fill="var(--mh-accent-bg)"
        stroke="var(--mh-accent)"
        stroke-width="1.3"
      />
      <text x="424" y="61" fill="var(--mh-accent)" font-size="8" font-weight="600">IMMUTABLE</text>
      <text x="424" y="78" fill="var(--color-ink)" font-size="11" font-weight="600">Invoice</text>
      <text x="424" y="93" fill="var(--color-ink-soft)" font-size="8.5">locked on finalize</text>
      <text x="424" y="105" fill="var(--color-ink-mute)" font-size="8">PDF via vue-pdf</text>

      <!-- Branch to Payments & Credit Note -->
      <path
        d="M 544 64 L 580 64"
        fill="none"
        stroke="var(--mh-accent)"
        stroke-width="1.3"
        class="flow-line"
        marker-end="url(#mh-arr-accent)"
      />
      <rect
        x="584"
        y="44"
        width="112"
        height="38"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="595" y="61" fill="var(--color-ink)" font-size="10" font-weight="600">Payments</text>
      <text x="595" y="74" fill="var(--color-ink-mute)" font-size="8">partial or full</text>

      <path
        d="M 544 96 L 564 96 L 564 114 L 580 114"
        fill="none"
        stroke="var(--mh-amber)"
        stroke-width="1.3"
        stroke-dasharray="4 3"
        marker-end="url(#mh-arr-amber)"
      />
      <rect
        x="584"
        y="94"
        width="112"
        height="40"
        rx="5"
        fill="var(--mh-amber-bg)"
        stroke="var(--mh-amber)"
        stroke-width="1.15"
      />
      <text x="595" y="112" fill="var(--color-ink)" font-size="10" font-weight="600"
        >Credit Note</text
      >
      <text x="595" y="125" fill="var(--mh-amber)" font-size="8">for corrections</text>

      <!-- Footnote inside top band -->
      <text x="24" y="148" fill="var(--color-ink-mute)" font-size="8.5">
        Rust backend blocks edits on finalized invoices — reversals always leave an audit trail.
      </text>

      <!-- Bottom band: Dual SQLite Architecture -->
      <rect
        x="12"
        y="178"
        width="696"
        height="128"
        rx="7"
        fill="var(--mh-band)"
        stroke="var(--color-line)"
        stroke-width="1.1"
      />
      <text
        x="24"
        y="196"
        fill="var(--color-ink-mute)"
        font-size="9"
        font-weight="600"
        letter-spacing="0.06em"
      >
        LOCAL-FIRST DUAL SQLITE WORKSPACES
      </text>
      <text x="694" y="196" text-anchor="end" fill="var(--color-ink-mute)" font-size="8.5">
        ZERO SERVER · HOT-SWAP LIVE
      </text>

      <!-- Nuxt 4 + tauri-specta -->
      <rect
        x="24"
        y="212"
        width="156"
        height="76"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="35" y="231" fill="var(--color-ink-mute)" font-size="8.5">TAURI V2 WINDOW</text>
      <text x="35" y="248" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        Nuxt 4 + Rust
      </text>
      <text x="35" y="263" fill="var(--color-ink-soft)" font-size="8.5">typed IPC commands</text>
      <text x="35" y="277" fill="var(--mh-accent)" font-size="8.5">tauri-specta bindings</text>

      <path
        d="M 180 250 L 222 250"
        fill="none"
        stroke="var(--mh-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#mh-arr-accent)"
      />

      <!-- Catalog DB -->
      <rect
        x="226"
        y="212"
        width="158"
        height="76"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-ink)"
        stroke-opacity="0.6"
        stroke-width="1.2"
      />
      <text x="237" y="231" fill="var(--color-ink-mute)" font-size="8.5">CATALOG CRATE</text>
      <text x="237" y="248" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        catalog.sqlite
      </text>
      <text x="237" y="263" fill="var(--color-ink-soft)" font-size="8.5">tracks all workspaces</text
      >
      <text x="237" y="277" fill="var(--color-ink-mute)" font-size="8.5">points to active DB</text>

      <!-- Swap arrows to Tenant SQLite files -->
      <path
        d="M 384 250 L 424 250 L 424 226 L 454 226"
        fill="none"
        stroke="var(--mh-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#mh-arr-accent)"
      />
      <path
        d="M 384 250 L 454 250"
        fill="none"
        stroke="var(--color-ink-mute)"
        stroke-width="1.1"
        stroke-dasharray="3 3"
        marker-end="url(#mh-arr-muted)"
      />
      <path
        d="M 384 250 L 424 250 L 424 274 L 454 274"
        fill="none"
        stroke="var(--color-ink-mute)"
        stroke-width="1.1"
        stroke-dasharray="3 3"
        marker-end="url(#mh-arr-muted)"
      />

      <!-- Tenant files -->
      <rect
        x="458"
        y="212"
        width="236"
        height="24"
        rx="4"
        fill="var(--mh-accent-bg)"
        stroke="var(--mh-accent)"
        stroke-width="1.15"
      />
      <text x="469" y="227.5" fill="var(--color-ink)" font-size="9.5" font-weight="600">
        company-a.sqlite
      </text>
      <text x="684" y="227.5" text-anchor="end" fill="var(--mh-accent)" font-size="8.5">
        ACTIVE
      </text>

      <rect
        x="458"
        y="240"
        width="236"
        height="22"
        rx="4"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1"
      />
      <text x="469" y="254.5" fill="var(--color-ink-soft)" font-size="9">company-b.sqlite</text>
      <text x="684" y="254.5" text-anchor="end" fill="var(--color-ink-mute)" font-size="8">
        isolated tenant
      </text>

      <rect
        x="458"
        y="266"
        width="236"
        height="22"
        rx="4"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1"
      />
      <text x="469" y="280.5" fill="var(--color-ink-soft)" font-size="9">sandbox.sqlite</text>
      <text x="684" y="280.5" text-anchor="end" fill="var(--color-ink-mute)" font-size="8">
        copy file = backup
      </text>
    </svg>
  </div>

  <p class="text-xs leading-6 text-ink-mute">
    Built with Tauri v2, Rust, SeaORM, SQLite, tauri-specta, Nuxt 4, Tailwind CSS, shadcn/vue,
    Unovis, and vue-pdf — shipped as signed installers via GitHub Actions.
  </p>
</section>

<style>
  .mh-diag {
    --mh-accent: light-dark(#059669, #10b981);
    --mh-amber: light-dark(#d97706, #f59e0b);
    --mh-band: light-dark(rgba(29, 27, 23, 0.02), rgba(236, 231, 222, 0.02));
    --mh-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
    --mh-amber-bg: light-dark(rgba(217, 119, 6, 0.08), rgba(245, 158, 11, 0.08));
  }

  .mh-diag svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .mh-diag .flow-line {
    stroke-dasharray: 5 3;
    animation: mh-dash-flow 1.1s linear infinite;
  }

  @keyframes mh-dash-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .mh-diag .flow-line {
      animation: none;
    }
  }
</style>

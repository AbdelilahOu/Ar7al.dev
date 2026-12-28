<section class="af-pipe mt-phi-xl space-y-phi-md" aria-labelledby="attijari-pipeline-heading">
  <input id="af-stage-all" type="radio" name="af-stage" class="sr-only" checked />
  <input id="af-stage-extract" type="radio" name="af-stage" class="sr-only" />
  <input id="af-stage-enrich" type="radio" name="af-stage" class="sr-only" />

  <div class="flex flex-wrap items-end justify-between gap-3">
    <h2
      id="attijari-pipeline-heading"
      class="!m-0 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl"
    >
      How a PDF becomes a ledger
    </h2>
    <div
      class="flex flex-wrap gap-1.5 text-[11px]"
      role="group"
      aria-label="Highlight pipeline stage"
    >
      <label
        for="af-stage-all"
        class="cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        Full flow
      </label>
      <label
        for="af-stage-extract"
        class="cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        01 Extract &amp; verify
      </label>
      <label
        for="af-stage-enrich"
        class="cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        02 Vectorize &amp; ledger
      </label>
    </div>
  </div>

  <div class="af-canvas overflow-x-auto rounded-xs border border-line bg-card p-3 sm:p-4">
    <svg
      class="block h-auto w-full min-w-[600px]"
      viewBox="0 0 720 330"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="AttijariFlare pipeline diagram showing bank PDF upload to R2, Queue 1 extraction with Llama 3.3 70B and balance invariant verification, and Queue 2 merchant categorization with bge-m3 and Vectorize into D1"
    >
      <defs>
        <marker
          id="af-arr-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--af-accent)" />
        </marker>
        <marker
          id="af-arr-amber"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--af-amber)" />
        </marker>
      </defs>

      <!-- Row 1: Queue 01 — Ingest & Balance Verification -->
      <g class="stage st-extract">
        <rect
          x="12"
          y="14"
          width="696"
          height="136"
          rx="7"
          fill="var(--af-band)"
          stroke="var(--color-line)"
          stroke-width="1.1"
        />
        <text
          x="24"
          y="32"
          fill="var(--af-cf)"
          font-size="9"
          font-weight="600"
          letter-spacing="0.06em"
        >
          QUEUE 01 · INGEST &amp; MATH CHECK
        </text>
        <text x="694" y="32" text-anchor="end" fill="var(--color-ink-mute)" font-size="8.5">
          EU R2 + DLQ
        </text>

        <!-- Bank PDF -> R2 -->
        <rect
          x="24"
          y="46"
          width="136"
          height="74"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="35" y="65" fill="var(--color-ink-mute)" font-size="8.5">R2 · DEDUP HASH</text>
        <text x="35" y="81" fill="var(--color-ink)" font-size="11" font-weight="600">Bank PDF</text>
        <text x="35" y="96" fill="var(--color-ink-soft)" font-size="8.5">Oct 2026 statement</text>
        <text x="35" y="109" fill="var(--color-ink-mute)" font-size="8.5">PDF -&gt; markdown</text>

        <path
          d="M 160 83 L 194 83"
          fill="none"
          stroke="var(--af-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#af-arr-accent)"
        />

        <!-- Llama 3.3 70B Extraction -->
        <rect
          x="198"
          y="46"
          width="174"
          height="74"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="209" y="65" fill="var(--color-ink-mute)" font-size="8.5">WORKERS AI · JSON</text>
        <text x="209" y="81" fill="var(--color-ink)" font-size="11" font-weight="600">
          Llama 3.3 70B
        </text>
        <text x="209" y="96" fill="var(--color-ink-soft)" font-size="8.5">
          chunked row extraction
        </text>
        <text x="209" y="109" fill="var(--color-ink-mute)" font-size="8.5">
          date · merchant · amount
        </text>

        <path
          d="M 372 83 L 406 83"
          fill="none"
          stroke="var(--af-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#af-arr-accent)"
        />

        <!-- Balance Invariant Gate -->
        <rect
          x="410"
          y="46"
          width="284"
          height="74"
          rx="5"
          fill="var(--af-accent-bg)"
          stroke="var(--af-accent)"
          stroke-width="1.25"
        />
        <text x="422" y="65" fill="var(--af-accent)" font-size="8.5" font-weight="600">
          INVARIANT CHECK
        </text>
        <text x="422" y="82" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          opening + sum(rows) === closing
        </text>
        <text x="422" y="97" fill="var(--color-ink-soft)" font-size="8.5">
          running balance verified row-by-row
        </text>
        <text x="422" y="110" fill="var(--af-amber)" font-size="8.5">
          mismatch -&gt; bisect chunk &amp; retry, or flag review
        </text>
      </g>

      <!-- Connector Row 1 -> Row 2 -->
      <path
        d="M 552 120 L 552 176"
        fill="none"
        stroke="var(--af-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#af-arr-accent)"
      />
      <rect
        x="368"
        y="156"
        width="172"
        height="18"
        rx="3"
        fill="var(--color-card)"
        stroke="var(--color-line)"
        stroke-width="1"
      />
      <text x="454" y="168" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8.5">
        verified rows -&gt; enqueue
      </text>

      <!-- Row 2: Queue 02 — Merchant Categorization & Ledger -->
      <g class="stage st-enrich">
        <rect
          x="12"
          y="180"
          width="696"
          height="136"
          rx="7"
          fill="var(--af-band)"
          stroke="var(--color-line)"
          stroke-width="1.1"
        />
        <text
          x="24"
          y="198"
          fill="var(--af-cf)"
          font-size="9"
          font-weight="600"
          letter-spacing="0.06em"
        >
          QUEUE 02 · MERCHANT ENRICHMENT &amp; LEDGER
        </text>
        <text x="694" y="198" text-anchor="end" fill="var(--color-ink-mute)" font-size="8.5">
          FRENCH + ARABIC
        </text>

        <!-- Sample Row -->
        <rect
          x="24"
          y="212"
          width="174"
          height="84"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="35" y="230" fill="var(--color-ink-mute)" font-size="8.5">SAMPLE ROW</text>
        <text x="35" y="246" fill="var(--color-ink)" font-size="9.5" font-weight="600">
          PAIEMENT CARTE
        </text>
        <text x="35" y="259" fill="var(--color-ink)" font-size="9.5" font-weight="600">
          MARCHE CENTRAL
        </text>
        <text x="35" y="275" fill="var(--af-rose)" font-size="9">-295,69 MAD</text>
        <text x="35" y="288" fill="var(--color-ink-mute)" font-size="8">row fingerprint dedup</text>

        <path
          d="M 198 254 L 228 254"
          fill="none"
          stroke="var(--af-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#af-arr-accent)"
        />

        <!-- bge-m3 + Vectorize -->
        <rect
          x="232"
          y="212"
          width="216"
          height="84"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-ink)"
          stroke-opacity="0.55"
          stroke-width="1.2"
        />
        <text x="243" y="230" fill="var(--color-ink-mute)" font-size="8.5">
          BGE-M3 + VECTORIZE
        </text>
        <text x="243" y="247" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          Similar merchant lookup
        </text>
        <text x="243" y="263" fill="var(--af-accent)" font-size="8.5">
          92% match -&gt; Groceries (0 LLM)
        </text>
        <text x="243" y="277" fill="var(--af-amber)" font-size="8.5">
          unseen -&gt; LLM fallback + score
        </text>
        <text x="243" y="290" fill="var(--color-ink-mute)" font-size="8">
          edits update vector memory
        </text>

        <path
          d="M 448 254 L 478 254"
          fill="none"
          stroke="var(--af-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#af-arr-accent)"
        />

        <!-- D1 Ledger + Splits -->
        <rect
          x="482"
          y="212"
          width="212"
          height="84"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--af-accent)"
          stroke-width="1.2"
        />
        <text x="493" y="230" fill="var(--af-accent)" font-size="8.5" font-weight="600">
          D1 LEDGER (EU)
        </text>
        <text x="493" y="247" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          Categorized totals
        </text>
        <text x="493" y="263" fill="var(--color-ink-soft)" font-size="8.5">
          monthly charts + review queue
        </text>
        <text x="493" y="277" fill="var(--color-ink-soft)" font-size="8.5">
          split cash debits into parts
        </text>
        <text x="493" y="290" fill="var(--color-ink-mute)" font-size="8">
          $0/mo across dev, PR &amp; prod
        </text>
      </g>
    </svg>
  </div>

  <p class="text-xs leading-6 text-ink-mute">
    Built with Solid 2, Hono, oRPC, Drizzle ORM, Better Auth, and Tailwind CSS — running on
    Cloudflare's free tier via Alchemy and GitHub Actions.
  </p>
</section>

<style>
  .af-pipe {
    --af-accent: light-dark(#059669, #10b981);
    --af-cf: light-dark(#ea580c, #f6821f);
    --af-amber: light-dark(#d97706, #f59e0b);
    --af-rose: light-dark(#dc2626, #f87171);
    --af-band: light-dark(rgba(29, 27, 23, 0.02), rgba(236, 231, 222, 0.02));
    --af-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
  }

  .af-pipe svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .af-pipe .stage {
    transition: opacity 220ms ease;
  }

  .af-pipe .flow-line {
    stroke-dasharray: 5 3;
    animation: af-dash-flow 1.1s linear infinite;
  }

  @keyframes af-dash-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .af-pipe .flow-line {
      animation: none;
    }
  }

  #af-stage-all:checked ~ div label[for="af-stage-all"],
  #af-stage-extract:checked ~ div label[for="af-stage-extract"],
  #af-stage-enrich:checked ~ div label[for="af-stage-enrich"] {
    border-color: var(--color-ink);
    background-color: var(--color-raised);
    color: var(--color-ink);
  }

  #af-stage-extract:checked ~ .af-canvas .stage:not(.st-extract),
  #af-stage-enrich:checked ~ .af-canvas .stage:not(.st-enrich) {
    opacity: 0.22;
  }
</style>

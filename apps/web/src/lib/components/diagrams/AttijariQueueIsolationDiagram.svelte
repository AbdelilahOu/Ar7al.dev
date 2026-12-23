<figure class="afq-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-md border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 112"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Queue isolation diagram showing separate Ingest and Enrich queues each with their own dead-letter queue so one malformed PDF never blocks categorizing other statements"
    >
      <defs>
        <marker
          id="afq-arr-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--m-accent)" />
        </marker>
        <marker
          id="afq-arr-rose"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--m-rose)" />
        </marker>
      </defs>

      <!-- R2 Upload -->
      <rect
        x="8"
        y="14"
        width="116"
        height="48"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="19" y="34" fill="var(--color-ink)" font-size="10" font-weight="600">PDF Upload</text>
      <text x="19" y="49" fill="var(--color-ink-mute)" font-size="8.5">hash dedup · R2</text>

      <path
        d="M 124 38 L 154 38"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#afq-arr-accent)"
      />

      <!-- Queue 1: Ingest -->
      <rect
        x="158"
        y="14"
        width="172"
        height="48"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-ink)"
        stroke-opacity="0.55"
        stroke-width="1.2"
      />
      <text x="169" y="34" fill="var(--color-ink)" font-size="10" font-weight="600">
        Queue 1 · Ingest
      </text>
      <text x="169" y="49" fill="var(--color-ink-soft)" font-size="8.5">
        queued -&gt; extracting -&gt; parsed
      </text>

      <!-- DLQ 1 -->
      <path
        d="M 244 62 L 244 80"
        fill="none"
        stroke="var(--m-rose)"
        stroke-width="1.2"
        stroke-dasharray="3 2"
        marker-end="url(#afq-arr-rose)"
      />
      <rect
        x="170"
        y="82"
        width="148"
        height="22"
        rx="4"
        fill="var(--m-rose-bg)"
        stroke="var(--m-rose)"
        stroke-opacity="0.6"
        stroke-width="1"
      />
      <text x="244" y="96" text-anchor="middle" fill="var(--m-rose)" font-size="8.5">
        DLQ 1 · bad PDF isolated
      </text>

      <!-- Handoff Queue 1 -> Queue 2 -->
      <path
        d="M 330 38 L 368 38"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#afq-arr-accent)"
      />

      <!-- Queue 2: Enrich -->
      <rect
        x="372"
        y="14"
        width="172"
        height="48"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-ink)"
        stroke-opacity="0.55"
        stroke-width="1.2"
      />
      <text x="383" y="34" fill="var(--color-ink)" font-size="10" font-weight="600">
        Queue 2 · Enrich
      </text>
      <text x="383" y="49" fill="var(--color-ink-soft)" font-size="8.5">
        Vectorize + category match
      </text>

      <!-- DLQ 2 -->
      <path
        d="M 458 62 L 458 80"
        fill="none"
        stroke="var(--m-rose)"
        stroke-width="1.2"
        stroke-dasharray="3 2"
        marker-end="url(#afq-arr-rose)"
      />
      <rect
        x="398"
        y="82"
        width="120"
        height="22"
        rx="4"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1"
      />
      <text x="458" y="96" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8.5">
        DLQ 2 · retries
      </text>

      <path
        d="M 544 38 L 570 38"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#afq-arr-accent)"
      />

      <!-- D1 Ready -->
      <rect
        x="574"
        y="14"
        width="78"
        height="48"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text
        x="613"
        y="35"
        text-anchor="middle"
        fill="var(--m-accent)"
        font-size="10"
        font-weight="600"
      >
        D1
      </text>
      <text x="613" y="49" text-anchor="middle" fill="var(--color-ink-soft)" font-size="8">
        ledger
      </text>
    </svg>
  </div>
</figure>

<style>
  .afq-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-rose: light-dark(#dc2626, #f87171);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
    --m-rose-bg: light-dark(rgba(220, 38, 38, 0.06), rgba(248, 113, 113, 0.08));
  }

  .afq-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .afq-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: afq-flow 1.1s linear infinite;
  }

  @keyframes afq-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .afq-mini .flow-line {
      animation: none;
    }
  }
</style>

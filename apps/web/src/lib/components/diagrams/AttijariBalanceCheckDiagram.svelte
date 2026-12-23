<figure class="afb-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-xs border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 132"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Balance invariant check showing extracted rows verified against opening plus sum equals closing balance, committing on match or bisecting and retrying failed chunks on mismatch"
    >
      <defs>
        <marker
          id="afb-arr-accent"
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
          id="afb-arr-amber"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--m-amber)" />
        </marker>
      </defs>

      <!-- Extracted rows ledger preview -->
      <rect
        x="8"
        y="12"
        width="206"
        height="108"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="19" y="30" fill="var(--color-ink-mute)" font-size="8" letter-spacing="0.06em">
        EXTRACTED CHUNK (MAD)
      </text>
      <text x="19" y="50" fill="var(--color-ink-soft)" font-size="8.5">opening</text>
      <text x="202" y="50" text-anchor="end" fill="var(--color-ink)" font-size="9">12,400.00</text>
      <line x1="19" y1="57" x2="202" y2="57" stroke="var(--color-line)" stroke-width="0.8" />
      <text x="19" y="72" fill="var(--m-rose)" font-size="8.5">-295.69</text>
      <text x="202" y="72" text-anchor="end" fill="var(--color-ink-soft)" font-size="8.5">
        -&gt; 12,104.31
      </text>
      <text x="19" y="88" fill="var(--m-accent)" font-size="8.5">+300.00</text>
      <text x="202" y="88" text-anchor="end" fill="var(--color-ink-soft)" font-size="8.5">
        -&gt; 12,404.31
      </text>
      <line x1="19" y1="96" x2="202" y2="96" stroke="var(--color-line)" stroke-width="0.8" />
      <text x="19" y="111" fill="var(--color-ink-mute)" font-size="8.5">closing</text>
      <text
        x="202"
        y="111"
        text-anchor="end"
        fill="var(--color-ink)"
        font-size="9"
        font-weight="600"
      >
        12,404.31
      </text>

      <path
        d="M 214 66 L 242 66"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#afb-arr-accent)"
      />

      <!-- Two invariant checks -->
      <rect
        x="246"
        y="30"
        width="178"
        height="72"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-ink)"
        stroke-opacity="0.6"
        stroke-width="1.25"
      />
      <text x="257" y="48" fill="var(--color-ink-mute)" font-size="8">2 MATH INVARIANTS</text>
      <text x="257" y="65" fill="var(--color-ink)" font-size="9.5" font-weight="600">
        open + sum == close
      </text>
      <text x="257" y="82" fill="var(--color-ink-soft)" font-size="8.5">
        row[n].bal == row[n-1] + amt
      </text>
      <text x="257" y="95" fill="var(--color-ink-mute)" font-size="8">zero silent drift</text>

      <!-- Match branch -->
      <path
        d="M 424 50 L 448 50 L 448 34 L 468 34"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#afb-arr-accent)"
      />
      <rect
        x="472"
        y="12"
        width="180"
        height="44"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text x="483" y="30" fill="var(--m-accent)" font-size="9.5" font-weight="600">
        Exact match
      </text>
      <text x="483" y="45" fill="var(--color-ink-soft)" font-size="8.5">
        commit rows to D1 ledger
      </text>

      <!-- Mismatch branch -->
      <path
        d="M 424 82 L 448 82 L 448 98 L 468 98"
        fill="none"
        stroke="var(--m-amber)"
        stroke-width="1.3"
        stroke-dasharray="4 3"
        marker-end="url(#afb-arr-amber)"
      />
      <rect
        x="472"
        y="76"
        width="180"
        height="44"
        rx="5"
        fill="var(--m-amber-bg)"
        stroke="var(--m-amber)"
        stroke-width="1.2"
      />
      <text x="483" y="94" fill="var(--m-amber)" font-size="9.5" font-weight="600">
        Any mismatch
      </text>
      <text x="483" y="109" fill="var(--color-ink-soft)" font-size="8.5">
        bisect &amp; retry, or flag review
      </text>
    </svg>
  </div>
</figure>

<style>
  .afb-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-amber: light-dark(#d97706, #f59e0b);
    --m-rose: light-dark(#dc2626, #f87171);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
    --m-amber-bg: light-dark(rgba(217, 119, 6, 0.08), rgba(245, 158, 11, 0.08));
  }

  .afb-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .afb-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: afb-flow 1.1s linear infinite;
  }

  @keyframes afb-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .afb-mini .flow-line {
      animation: none;
    }
  }
</style>

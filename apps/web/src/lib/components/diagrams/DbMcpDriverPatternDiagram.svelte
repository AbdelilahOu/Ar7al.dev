<figure class="dbd-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-md border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 124"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Driver interface delegation replacing scattered if/else database checks across 27 tools with a single Driver interface backed by Postgres, MySQL, and SQLite drivers"
    >
      <defs>
        <marker
          id="dbd-arr-accent"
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
          id="dbd-arr-muted"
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

      <!-- MCP Tools -->
      <rect
        x="8"
        y="30"
        width="144"
        height="64"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="19" y="48" fill="var(--color-ink-mute)" font-size="8">27 MCP TOOLS</text>
      <text x="19" y="65" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        Tool handlers
      </text>
      <text x="19" y="81" fill="var(--color-ink-soft)" font-size="8.5">zero dbType branches</text>

      <path
        d="M 152 62 L 196 62"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#dbd-arr-accent)"
      />

      <!-- Driver Interface -->
      <rect
        x="200"
        y="24"
        width="186"
        height="76"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text x="212" y="43" fill="var(--m-accent)" font-size="8" font-weight="600">GO INTERFACE</text
      >
      <text x="212" y="60" fill="var(--color-ink)" font-size="11" font-weight="600">
        type Driver
      </text>
      <text x="212" y="76" fill="var(--color-ink-soft)" font-size="8.5">
        database/sql + cap flags
      </text>
      <text x="212" y="90" fill="var(--color-ink-mute)" font-size="8">
        new dialect = 1 new file
      </text>

      <!-- Fan out to 3 engines -->
      <path
        d="M 386 62 L 424 62 L 424 24 L 456 24"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.3"
        class="flow-line"
        marker-end="url(#dbd-arr-accent)"
      />
      <path
        d="M 386 62 L 456 62"
        fill="none"
        stroke="var(--color-ink-mute)"
        stroke-width="1.2"
        stroke-dasharray="3 3"
        marker-end="url(#dbd-arr-muted)"
      />
      <path
        d="M 386 62 L 424 62 L 424 100 L 456 100"
        fill="none"
        stroke="var(--color-ink-mute)"
        stroke-width="1.2"
        stroke-dasharray="3 3"
        marker-end="url(#dbd-arr-muted)"
      />

      <!-- Postgres -->
      <rect
        x="460"
        y="10"
        width="192"
        height="28"
        rx="4"
        fill="var(--color-page)"
        stroke="var(--m-accent)"
        stroke-width="1.15"
      />
      <text x="471" y="28" fill="var(--color-ink)" font-size="9.5" font-weight="600"
        >PostgreSQL</text
      >
      <text x="642" y="28" text-anchor="end" fill="var(--m-accent)" font-size="8">
        enums · seqs
      </text>

      <!-- MySQL -->
      <rect
        x="460"
        y="48"
        width="192"
        height="28"
        rx="4"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.1"
      />
      <text x="471" y="66" fill="var(--color-ink)" font-size="9.5" font-weight="600">MySQL</text>
      <text x="642" y="66" text-anchor="end" fill="var(--color-ink-mute)" font-size="8">
        views · triggers
      </text>

      <!-- SQLite -->
      <rect
        x="460"
        y="86"
        width="192"
        height="28"
        rx="4"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.1"
      />
      <text x="471" y="104" fill="var(--color-ink)" font-size="9.5" font-weight="600">SQLite</text>
      <text x="642" y="104" text-anchor="end" fill="var(--color-ink-mute)" font-size="8">
        no cgo · graceful N/A
      </text>
    </svg>
  </div>
</figure>

<style>
  .dbd-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
  }

  .dbd-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .dbd-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: dbd-flow 1.1s linear infinite;
  }

  @keyframes dbd-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .dbd-mini .flow-line {
      animation: none;
    }
  }
</style>

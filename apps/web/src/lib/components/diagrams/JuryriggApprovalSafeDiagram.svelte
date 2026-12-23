<figure class="jap-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-md border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 132"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Approval safety diagram showing workflow sleeping at 0ms CPU on waitForEvent, GET requests from email scanners never mutating state, and only explicit POST with single-use KV nonce resuming to open a fix branch"
    >
      <defs>
        <marker
          id="jap-arr-accent"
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
          id="jap-arr-amber"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--m-amber)" />
        </marker>
        <marker
          id="jap-arr-muted"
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

      <!-- Workflow sleeping -->
      <rect
        x="8"
        y="34"
        width="162"
        height="64"
        rx="5"
        fill="var(--m-amber-bg)"
        stroke="var(--m-amber)"
        stroke-width="1.2"
      />
      <text x="19" y="52" fill="var(--m-amber)" font-size="8" font-weight="600">0 MS IDLE CPU</text>
      <text x="19" y="68" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        waitForEvent()
      </text>
      <text x="19" y="84" fill="var(--color-ink-soft)" font-size="8.5">
        sends HMAC email link
      </text>

      <!-- Top path: Email scanner GET -->
      <path
        d="M 170 50 L 200 50 L 200 32 L 222 32"
        fill="none"
        stroke="var(--color-ink-faint)"
        stroke-width="1.2"
        stroke-dasharray="3 2"
        marker-end="url(#jap-arr-muted)"
      />
      <rect
        x="226"
        y="10"
        width="196"
        height="44"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.1"
      />
      <text x="237" y="28" fill="var(--color-ink-soft)" font-size="9.5" font-weight="600">
        Scanner -&gt; GET /approvals
      </text>
      <text x="237" y="43" fill="var(--color-ink-mute)" font-size="8.5">
        renders confirm page only
      </text>

      <path
        d="M 422 32 L 452 32"
        fill="none"
        stroke="var(--color-ink-faint)"
        stroke-width="1.2"
        stroke-dasharray="3 2"
        marker-end="url(#jap-arr-muted)"
      />
      <rect
        x="456"
        y="14"
        width="196"
        height="36"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.1"
      />
      <text x="467" y="36" fill="var(--color-ink-mute)" font-size="9">
        no mutation · still paused
      </text>

      <!-- Bottom path: Human POST -->
      <path
        d="M 170 82 L 200 82 L 200 98 L 222 98"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jap-arr-accent)"
      />
      <rect
        x="226"
        y="74"
        width="196"
        height="48"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--m-accent)"
        stroke-width="1.2"
      />
      <text x="237" y="93" fill="var(--color-ink)" font-size="9.5" font-weight="600">
        You click -&gt; POST confirm
      </text>
      <text x="237" y="109" fill="var(--m-accent)" font-size="8.5">
        burns single-use KV nonce
      </text>

      <path
        d="M 422 98 L 452 98"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jap-arr-accent)"
      />
      <rect
        x="456"
        y="74"
        width="196"
        height="48"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text x="467" y="93" fill="var(--color-ink)" font-size="9.5" font-weight="600">
        Resumes -&gt; juryrigg/fix-*
      </text>
      <text x="467" y="109" fill="var(--m-rose)" font-size="8.5" font-weight="600">
        never pushes to main
      </text>
    </svg>
  </div>
</figure>

<style>
  .jap-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-amber: light-dark(#d97706, #f59e0b);
    --m-rose: light-dark(#dc2626, #f87171);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
    --m-amber-bg: light-dark(rgba(217, 119, 6, 0.08), rgba(245, 158, 11, 0.08));
  }

  .jap-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .jap-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: jap-flow 1.1s linear infinite;
  }

  @keyframes jap-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .jap-mini .flow-line {
      animation: none;
    }
  }
</style>

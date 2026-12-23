<figure class="jaq-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-xs border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 144"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Comparison showing naive git clone costing 1.0 op upfront versus Juryrigg reading targeted files at 0.01 ops each and only creating a shallow ephemeral fork at 0.2 ops after approval then deleting it"
    >
      <defs>
        <marker
          id="jaq-arr-accent"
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
          id="jaq-arr-amber"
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

      <!-- Row 1: Naive approach (dimmed) -->
      <rect
        x="8"
        y="10"
        width="644"
        height="40"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-dasharray="4 3"
        stroke-width="1.1"
      />
      <text x="20" y="34" fill="var(--color-ink-mute)" font-size="9.5">
        Naive: git clone on every alert
      </text>
      <text x="415" y="34" fill="var(--m-rose)" font-size="9">
        1.0 op + full history -&gt; burns quota fast
      </text>

      <!-- Row 2: Juryrigg free-tier path -->
      <text
        x="10"
        y="70"
        fill="var(--m-accent)"
        font-size="8.5"
        font-weight="600"
        letter-spacing="0.06em"
      >
        JURYRIGG · READ CHEAP, FORK ONLY AFTER APPROVAL
      </text>

      <!-- Step 1: repo.readFile -->
      <rect
        x="8"
        y="78"
        width="144"
        height="54"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="19" y="98" fill="var(--color-ink)" font-size="10" font-weight="600">
        repo.readFile()
      </text>
      <text x="19" y="112" fill="var(--m-accent)" font-size="8.5">0.01 ops / file</text>
      <text x="19" y="124" fill="var(--color-ink-mute)" font-size="8">stack-trace files only</text>

      <path
        d="M 152 105 L 174 105"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jaq-arr-accent)"
      />

      <!-- Step 2: Dry-run diff -->
      <rect
        x="178"
        y="78"
        width="136"
        height="54"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="189" y="98" fill="var(--color-ink)" font-size="10" font-weight="600">
        Dry-run diff
      </text>
      <text x="189" y="112" fill="var(--color-ink-soft)" font-size="8.5">Qwen 32B in memory</text>
      <text x="189" y="124" fill="var(--color-ink-mute)" font-size="8">0 writes before email</text>

      <path
        d="M 314 105 L 336 105"
        fill="none"
        stroke="var(--m-amber)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jaq-arr-amber)"
      />

      <!-- Step 3: Approved gate -->
      <rect
        x="340"
        y="86"
        width="84"
        height="38"
        rx="5"
        fill="var(--m-amber-bg)"
        stroke="var(--m-amber)"
        stroke-width="1.2"
      />
      <text
        x="382"
        y="103"
        text-anchor="middle"
        fill="var(--m-amber)"
        font-size="8.5"
        font-weight="600"
      >
        APPROVED
      </text>
      <text x="382" y="116" text-anchor="middle" fill="var(--color-ink-soft)" font-size="8">
        1 token
      </text>

      <path
        d="M 424 105 L 446 105"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jaq-arr-accent)"
      />

      <!-- Step 4: Shallow fork + delete -->
      <rect
        x="450"
        y="78"
        width="202"
        height="54"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text x="461" y="98" fill="var(--color-ink)" font-size="10" font-weight="600">
        Shallow fork + push
      </text>
      <text x="461" y="112" fill="var(--m-accent)" font-size="8.5"> 0.2 ops · isomorphic-git </text>
      <text x="461" y="124" fill="var(--color-ink-soft)" font-size="8">
        finally: delete fork (~0 MB held)
      </text>
    </svg>
  </div>
</figure>

<style>
  .jaq-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-amber: light-dark(#d97706, #f59e0b);
    --m-rose: light-dark(#dc2626, #f87171);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
    --m-amber-bg: light-dark(rgba(217, 119, 6, 0.08), rgba(245, 158, 11, 0.08));
  }

  .jaq-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .jaq-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: jaq-flow 1.1s linear infinite;
  }

  @keyframes jaq-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .jaq-mini .flow-line {
      animation: none;
    }
  }
</style>

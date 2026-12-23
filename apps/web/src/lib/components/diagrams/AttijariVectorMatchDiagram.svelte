<figure class="afv-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-md border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 144"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vectorize merchant lookup showing multilingual bge-m3 embeddings matching confirmed merchants at 0 LLM cost, falling back to Llama 3.3 only for unseen merchants, and updating vector memory on manual fixes"
    >
      <defs>
        <marker
          id="afv-arr-accent"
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
          id="afv-arr-amber"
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

      <!-- Raw merchant string -->
      <rect
        x="8"
        y="26"
        width="156"
        height="64"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="19" y="44" fill="var(--color-ink-mute)" font-size="8">FRENCH / ARABIC</text>
      <text x="19" y="61" fill="var(--color-ink)" font-size="9.5" font-weight="600">
        MARCHE CENTRAL
      </text>
      <text x="19" y="77" fill="var(--color-ink-soft)" font-size="8.5"> embed with bge-m3 </text>

      <path
        d="M 164 58 L 194 58"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#afv-arr-accent)"
      />

      <!-- Vectorize lookup -->
      <rect
        x="198"
        y="26"
        width="162"
        height="64"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-ink)"
        stroke-opacity="0.6"
        stroke-width="1.25"
      />
      <text x="209" y="44" fill="var(--color-ink-mute)" font-size="8">VECTORIZE</text>
      <text x="209" y="61" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        Nearest merchant
      </text>
      <text x="209" y="77" fill="var(--color-ink-soft)" font-size="8.5"> vs confirmed memory </text>

      <!-- Fast path: hit -->
      <path
        d="M 360 44 L 386 44 L 386 30 L 408 30"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#afv-arr-accent)"
      />
      <rect
        x="412"
        y="8"
        width="240"
        height="44"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text x="423" y="26" fill="var(--m-accent)" font-size="9.5" font-weight="600">
        Close match (92%) -&gt; Groceries
      </text>
      <text x="423" y="41" fill="var(--color-ink-soft)" font-size="8.5">
        categorized right away · 0 LLM calls
      </text>

      <!-- Slow path: miss -->
      <path
        d="M 360 72 L 386 72 L 386 86 L 408 86"
        fill="none"
        stroke="var(--m-amber)"
        stroke-width="1.3"
        stroke-dasharray="4 3"
        marker-end="url(#afv-arr-amber)"
      />
      <rect
        x="412"
        y="64"
        width="240"
        height="44"
        rx="5"
        fill="var(--m-amber-bg)"
        stroke="var(--m-amber)"
        stroke-width="1.2"
      />
      <text x="423" y="82" fill="var(--m-amber)" font-size="9.5" font-weight="600">
        Unseen merchant -&gt; LLM fallback
      </text>
      <text x="423" y="97" fill="var(--color-ink-soft)" font-size="8.5">
        Llama 3.3 70B + confidence score
      </text>

      <!-- Feedback loop underneath -->
      <path
        d="M 532 108 L 532 128 L 279 128 L 279 94"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.2"
        stroke-dasharray="3 3"
        marker-end="url(#afv-arr-accent)"
      />
      <rect
        x="318"
        y="118"
        width="192"
        height="18"
        rx="3"
        fill="var(--color-card)"
        stroke="var(--color-line)"
        stroke-width="0.9"
      />
      <text x="414" y="130" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8">
        fix category -&gt; update vector + backfill
      </text>
    </svg>
  </div>
</figure>

<style>
  .afv-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-amber: light-dark(#d97706, #f59e0b);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
    --m-amber-bg: light-dark(rgba(217, 119, 6, 0.08), rgba(245, 158, 11, 0.08));
  }

  .afv-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .afv-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: afv-flow 1.1s linear infinite;
  }

  @keyframes afv-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .afv-mini .flow-line {
      animation: none;
    }
  }
</style>

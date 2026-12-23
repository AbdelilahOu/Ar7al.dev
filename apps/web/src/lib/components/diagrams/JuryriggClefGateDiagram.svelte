<figure class="jr-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-xs border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 128"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Clef 2 triage gate: webhooks are HMAC verified and deduplicated in KV and D1, then scored by Clef 2 to dismiss noise and config errors early or forward patchable code bugs to Artifacts and Qwen 32B"
    >
      <defs>
        <marker
          id="jcg-arr-accent"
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
          id="jcg-arr-muted"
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

      <!-- Incoming alert -->
      <rect
        x="8"
        y="38"
        width="120"
        height="52"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="19" y="59" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        Webhook / Log
      </text>
      <text x="19" y="75" fill="var(--color-ink-mute)" font-size="8.5">GitHub · Logpush</text>

      <path
        d="M 128 64 L 154 64"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jcg-arr-accent)"
      />

      <!-- HMAC + Dedup -->
      <rect
        x="158"
        y="38"
        width="120"
        height="52"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="169" y="59" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        HMAC + Dedup
      </text>
      <text x="169" y="75" fill="var(--color-ink-mute)" font-size="8.5">KV + D1 fingerprint</text>

      <path
        d="M 278 64 L 304 64"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jcg-arr-accent)"
      />

      <!-- Clef 2 Gate -->
      <rect
        x="308"
        y="32"
        width="128"
        height="64"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-ink)"
        stroke-opacity="0.6"
        stroke-width="1.25"
      />
      <text x="319" y="50" fill="var(--color-ink-mute)" font-size="8">PASS 0 GATE</text>
      <text x="319" y="66" fill="var(--color-ink)" font-size="11" font-weight="600">Clef 2</text>
      <text x="319" y="82" fill="var(--color-ink-soft)" font-size="8.5">scores patchability</text>

      <!-- Upper dim branch: dismiss -->
      <path
        d="M 436 50 L 460 50 L 460 32 L 480 32"
        fill="none"
        stroke="var(--color-ink-faint)"
        stroke-width="1.2"
        stroke-dasharray="3 2"
        marker-end="url(#jcg-arr-muted)"
      />
      <rect
        x="484"
        y="10"
        width="168"
        height="44"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.1"
      />
      <text x="495" y="28" fill="var(--color-ink-soft)" font-size="9.5" font-weight="600">
        config · transient · noise
      </text>
      <text x="495" y="43" fill="var(--color-ink-mute)" font-size="8.5">
        dismiss -&gt; 0 reads · 0 LLM
      </text>

      <!-- Lower bright branch: code_bug -->
      <path
        d="M 436 78 L 460 78 L 460 96 L 480 96"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#jcg-arr-accent)"
      />
      <rect
        x="484"
        y="74"
        width="168"
        height="44"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text x="495" y="92" fill="var(--m-accent)" font-size="9.5" font-weight="600">
        code_bug (p &gt;= 0.5)
      </text>
      <text x="495" y="107" fill="var(--color-ink-soft)" font-size="8.5">
        continue -&gt; Artifacts + AI
      </text>
    </svg>
  </div>
</figure>

<style>
  .jr-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
  }

  .jr-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .jr-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: jcg-flow 1.1s linear infinite;
  }

  @keyframes jcg-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .jr-mini .flow-line {
      animation: none;
    }
  }
</style>

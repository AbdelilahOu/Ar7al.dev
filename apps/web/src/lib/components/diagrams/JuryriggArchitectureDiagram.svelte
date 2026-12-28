<section class="jr-arch mt-phi-xl space-y-phi-md" aria-labelledby="juryrigg-arch-heading">
  <input id="jr-stage-all" type="radio" name="jr-stage" class="sr-only" checked />
  <input id="jr-stage-ingest" type="radio" name="jr-stage" class="sr-only" />
  <input id="jr-stage-triage" type="radio" name="jr-stage" class="sr-only" />
  <input id="jr-stage-approval" type="radio" name="jr-stage" class="sr-only" />

  <div class="flex flex-wrap items-end justify-between gap-3">
    <h2
      id="juryrigg-arch-heading"
      class="!m-0 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl"
    >
      Architecture
    </h2>
    <div
      class="flex flex-wrap gap-1.5 text-[11px]"
      role="group"
      aria-label="Highlight pipeline stage"
    >
      <label
        for="jr-stage-all"
        class="jr-pill cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        Full flow
      </label>
      <label
        for="jr-stage-ingest"
        class="jr-pill cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        01 Ingest
      </label>
      <label
        for="jr-stage-triage"
        class="jr-pill cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        02 Triage &amp; AI
      </label>
      <label
        for="jr-stage-approval"
        class="jr-pill cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        03 Approval &amp; PR
      </label>
    </div>
  </div>

  <div class="jr-canvas overflow-x-auto rounded-xs border border-line bg-card p-3 sm:p-4">
    <svg
      class="block h-auto w-full min-w-[600px]"
      viewBox="0 0 720 468"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Juryrigg Cloudflare architecture diagram showing GitHub webhooks and Logpush entering apps/web, crossing a private Service Binding to apps/server with D1 and KV deduplication, running IncidentWorkflow with Clef 2 triage, Artifacts file reads, Workers AI two-pass diff validation, zero-CPU email approval via waitForEvent, and ephemeral fork PR creation via isomorphic-git"
    >
      <defs>
        <marker
          id="jr-arr-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--color-ink-mute)" />
        </marker>
        <marker
          id="jr-arr-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--jr-accent)" />
        </marker>
        <marker
          id="jr-arr-amber"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--jr-amber)" />
        </marker>
      </defs>

      <!-- Outer Cloudflare boundary -->
      <rect
        x="156"
        y="12"
        width="414"
        height="444"
        rx="8"
        fill="var(--jr-cf-bg)"
        stroke="var(--jr-cf)"
        stroke-opacity="0.55"
        stroke-width="1.25"
        stroke-dasharray="5 4"
      />
      <rect
        x="170"
        y="3"
        width="178"
        height="19"
        rx="3"
        fill="var(--color-card)"
        stroke="var(--jr-cf)"
        stroke-opacity="0.5"
        stroke-width="1"
      />
      <circle cx="182" cy="12.5" r="3" fill="var(--jr-cf)" />
      <text
        x="191"
        y="16"
        fill="var(--jr-cf)"
        font-size="9.5"
        font-weight="600"
        letter-spacing="0.06em"
      >
        CLOUDFLARE · ALCHEMY 2
      </text>

      <!-- Stage 01: External Sources + Edge Ingest + Private API -->
      <g class="stage st-ingest">
        <text x="12" y="36" fill="var(--color-ink-mute)" font-size="9" letter-spacing="0.08em">
          EVENTS
        </text>
        <rect
          x="12"
          y="44"
          width="124"
          height="78"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="23" y="63" fill="var(--color-ink)" font-size="11" font-weight="600">GitHub</text>
        <text x="23" y="76" fill="var(--color-ink-mute)" font-size="8.5">webhooks · CI logs</text>
        <line x1="23" y1="86" x2="124" y2="86" stroke="var(--color-line)" stroke-width="1" />
        <text x="23" y="102" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          CF Logpush
        </text>
        <text x="23" y="114" fill="var(--color-ink-mute)" font-size="8.5">5xx &amp; exceptions</text
        >

        <path
          d="M 136 80 L 172 80"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />

        <rect
          x="176"
          y="44"
          width="146"
          height="74"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="188" y="64" fill="var(--color-ink)" font-size="11" font-weight="600">apps/web</text
        >
        <text x="188" y="79" fill="var(--color-ink-soft)" font-size="9.5">Solid 2 SSR + Proxy</text>
        <text x="188" y="95" fill="var(--color-ink-mute)" font-size="8.5">
          /webhooks · /approvals
        </text>
        <text x="188" y="108" fill="var(--color-ink-mute)" font-size="8.5">/rpc · /api/auth</text>

        <path
          d="M 322 78 L 386 78"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.5"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />
        <rect
          x="328"
          y="54"
          width="52"
          height="16"
          rx="3"
          fill="var(--jr-accent-bg)"
          stroke="var(--jr-accent)"
          stroke-opacity="0.45"
          stroke-width="0.9"
        />
        <text
          x="354"
          y="65"
          text-anchor="middle"
          fill="var(--jr-accent)"
          font-size="8"
          font-weight="600"
        >
          BINDING
        </text>
        <text x="354" y="92" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8">
          private
        </text>

        <rect
          x="390"
          y="44"
          width="164"
          height="74"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-ink)"
          stroke-opacity="0.65"
          stroke-width="1.3"
        />
        <text x="402" y="64" fill="var(--color-ink)" font-size="11" font-weight="600">
          apps/server
        </text>
        <text
          x="544"
          y="64"
          text-anchor="end"
          fill="var(--jr-accent)"
          font-size="8.5"
          font-weight="600"
        >
          PRIVATE
        </text>
        <text x="402" y="79" fill="var(--color-ink-soft)" font-size="9.5">
          Hono · oRPC · Better Auth
        </text>
        <text x="402" y="94" fill="var(--color-ink-mute)" font-size="8.5">
          HMAC verify + fingerprint
        </text>
        <text x="402" y="108" fill="var(--color-ink-mute)" font-size="8.5">
          KV dedup · D1 persist
        </text>

        <line
          x1="472"
          y1="118"
          x2="472"
          y2="132"
          stroke="var(--color-ink-mute)"
          stroke-width="1.1"
        />
        <rect
          x="390"
          y="132"
          width="78"
          height="24"
          rx="4"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1"
        />
        <text x="429" y="147.5" text-anchor="middle" fill="var(--color-ink-soft)" font-size="9.5">
          D1 · State
        </text>
        <rect
          x="476"
          y="132"
          width="78"
          height="24"
          rx="4"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1"
        />
        <text x="515" y="147.5" text-anchor="middle" fill="var(--color-ink-soft)" font-size="9.5">
          KV · Dedup
        </text>

        <path
          d="M 390 100 L 352 100 L 352 178"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />
        <text x="345" y="156" text-anchor="end" fill="var(--color-ink-mute)" font-size="8.5">
          trigger
        </text>
      </g>

      <!-- IncidentWorkflow container -->
      <rect
        x="174"
        y="182"
        width="380"
        height="258"
        rx="6"
        fill="var(--jr-wf-bg)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text
        x="186"
        y="200"
        fill="var(--color-ink)"
        font-size="10"
        font-weight="600"
        letter-spacing="0.05em"
      >
        INCIDENT WORKFLOW
      </text>
      <text x="542" y="200" text-anchor="end" fill="var(--color-ink-mute)" font-size="8.5">
        DURABLE · RETRYABLE
      </text>

      <!-- Stage 02: Clef 2 -> Artifacts -> Workers AI -->
      <g class="stage st-triage">
        <rect
          x="188"
          y="212"
          width="112"
          height="66"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="198" y="229" fill="var(--color-ink-mute)" font-size="8.5">PASS 0</text>
        <text x="198" y="244" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          Clef 2 Triage
        </text>
        <text x="198" y="258" fill="var(--color-ink-soft)" font-size="8.5">code_bug vs</text>
        <text x="198" y="270" fill="var(--color-ink-soft)" font-size="8.5">config / noise</text>

        <path
          d="M 244 278 L 244 304"
          fill="none"
          stroke="var(--color-ink-faint)"
          stroke-width="1.2"
          stroke-dasharray="3 2"
          marker-end="url(#jr-arr-muted)"
        />
        <rect
          x="194"
          y="306"
          width="100"
          height="22"
          rx="4"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1"
        />
        <text x="244" y="320" text-anchor="middle" fill="var(--color-ink-mute)" font-size="8.5">
          dismiss · 0 ops
        </text>

        <path
          d="M 300 245 L 316 245"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />

        <rect
          x="320"
          y="212"
          width="104"
          height="66"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="330" y="229" fill="var(--color-ink-mute)" font-size="8.5">INSPECT</text>
        <text x="330" y="244" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          Artifacts
        </text>
        <text x="330" y="258" fill="var(--color-ink-soft)" font-size="8.5">repo.readFile()</text>
        <text x="330" y="270" fill="var(--jr-accent)" font-size="8.5">0.01 ops / read</text>

        <path
          d="M 424 245 L 440 245"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />

        <rect
          x="444"
          y="212"
          width="98"
          height="66"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-line)"
          stroke-width="1.2"
        />
        <text x="453" y="229" fill="var(--color-ink-mute)" font-size="8.5">2-PASS AI</text>
        <text x="453" y="244" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          Qwen 32B
        </text>
        <text x="453" y="258" fill="var(--color-ink-soft)" font-size="8.5">verify bug +</text>
        <text x="453" y="270" fill="var(--color-ink-soft)" font-size="8.5">dry-run diff</text>
      </g>

      <!-- Stage 03: Email Approval -> Human -> Ephemeral Fork -> GitHub PR -->
      <g class="stage st-approval">
        <path
          d="M 493 278 L 493 310 L 314 310 L 314 348"
          fill="none"
          stroke="var(--jr-amber)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#jr-arr-amber)"
        />

        <rect
          x="188"
          y="352"
          width="166"
          height="72"
          rx="5"
          fill="var(--jr-amber-bg)"
          stroke="var(--jr-amber)"
          stroke-width="1.25"
        />
        <text x="199" y="369" fill="var(--jr-amber)" font-size="8.5" font-weight="600">
          APPROVAL GATE
        </text>
        <text x="199" y="385" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          Email + waitForEvent()
        </text>
        <text x="199" y="400" fill="var(--color-ink-soft)" font-size="8.5">
          0 ms idle CPU · 24h pause
        </text>
        <text x="199" y="414" fill="var(--color-ink-mute)" font-size="8.5">
          HMAC link · single-use nonce
        </text>

        <text x="12" y="344" fill="var(--color-ink-mute)" font-size="9" letter-spacing="0.08em">
          OPERATOR
        </text>
        <rect
          x="12"
          y="352"
          width="124"
          height="72"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--jr-amber)"
          stroke-dasharray="4 3"
          stroke-width="1.2"
        />
        <text x="23" y="373" fill="var(--color-ink)" font-size="11" font-weight="600">
          You (Inbox)
        </text>
        <text x="23" y="389" fill="var(--color-ink-soft)" font-size="9">Reviews diff</text>
        <text x="23" y="403" fill="var(--jr-amber)" font-size="8.5" font-weight="600">
          POST /approvals
        </text>
        <text x="23" y="416" fill="var(--color-ink-mute)" font-size="8">GET never mutates</text>

        <path
          d="M 188 377 L 140 377"
          fill="none"
          stroke="var(--jr-amber)"
          stroke-width="1.3"
          class="flow-line"
          marker-end="url(#jr-arr-amber)"
        />
        <path
          d="M 136 401 L 184 401"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.3"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />

        <path
          d="M 354 388 L 382 388"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.4"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />

        <rect
          x="386"
          y="352"
          width="156"
          height="72"
          rx="5"
          fill="var(--jr-accent-bg)"
          stroke="var(--jr-accent)"
          stroke-width="1.25"
        />
        <text x="397" y="369" fill="var(--jr-accent)" font-size="8.5" font-weight="600">
          ON APPROVE
        </text>
        <text x="397" y="385" fill="var(--color-ink)" font-size="10.5" font-weight="600">
          Ephemeral Fork
        </text>
        <text x="397" y="400" fill="var(--color-ink-soft)" font-size="8.5">
          isomorphic-git in-Worker
        </text>
        <text x="397" y="414" fill="var(--color-ink-mute)" font-size="8.5">
          shallow · delete in finally
        </text>

        <path
          d="M 542 388 L 584 388"
          fill="none"
          stroke="var(--jr-accent)"
          stroke-width="1.5"
          class="flow-line"
          marker-end="url(#jr-arr-accent)"
        />

        <text x="588" y="344" fill="var(--color-ink-mute)" font-size="9" letter-spacing="0.08em">
          OUTPUT
        </text>
        <rect
          x="588"
          y="352"
          width="120"
          height="72"
          rx="5"
          fill="var(--color-page)"
          stroke="var(--color-ink)"
          stroke-opacity="0.7"
          stroke-width="1.3"
        />
        <text x="599" y="373" fill="var(--color-ink)" font-size="11" font-weight="600">
          GitHub PR
        </text>
        <text x="599" y="389" fill="var(--jr-accent)" font-size="9">juryrigg/fix-*</text>
        <text x="599" y="403" fill="var(--color-ink-soft)" font-size="8.5">1 squashed commit</text>
        <text x="599" y="416" fill="var(--jr-rose)" font-size="8.5" font-weight="600">
          never touches main
        </text>
      </g>
    </svg>
  </div>

  <p class="text-xs leading-6 text-ink-mute">
    Built with Solid 2, Hono, oRPC, Drizzle ORM, Better Auth, and Tailwind CSS — all wired in
    TypeScript with Alchemy 2.
  </p>
</section>

<style>
  .jr-arch {
    --jr-accent: light-dark(#059669, #10b981);
    --jr-cf: light-dark(#ea580c, #f6821f);
    --jr-amber: light-dark(#d97706, #f59e0b);
    --jr-rose: light-dark(#dc2626, #f87171);
    --jr-cf-bg: light-dark(rgba(234, 88, 12, 0.04), rgba(246, 130, 31, 0.035));
    --jr-wf-bg: light-dark(rgba(29, 27, 23, 0.025), rgba(236, 231, 222, 0.025));
    --jr-accent-bg: light-dark(rgba(5, 150, 105, 0.08), rgba(16, 185, 129, 0.08));
    --jr-amber-bg: light-dark(rgba(217, 119, 6, 0.08), rgba(245, 158, 11, 0.08));
  }

  .jr-arch svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .jr-arch .stage {
    transition: opacity 220ms ease;
  }

  .jr-arch .flow-line {
    stroke-dasharray: 5 3;
    animation: jr-dash-flow 1.1s linear infinite;
  }

  @keyframes jr-dash-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .jr-arch .flow-line {
      animation: none;
    }
  }

  #jr-stage-all:checked ~ div label[for="jr-stage-all"],
  #jr-stage-ingest:checked ~ div label[for="jr-stage-ingest"],
  #jr-stage-triage:checked ~ div label[for="jr-stage-triage"],
  #jr-stage-approval:checked ~ div label[for="jr-stage-approval"] {
    border-color: var(--color-ink);
    background-color: var(--color-raised);
    color: var(--color-ink);
  }

  #jr-stage-ingest:checked ~ .jr-canvas .stage:not(.st-ingest),
  #jr-stage-triage:checked ~ .jr-canvas .stage:not(.st-triage),
  #jr-stage-approval:checked ~ .jr-canvas .stage:not(.st-approval) {
    opacity: 0.22;
  }
</style>

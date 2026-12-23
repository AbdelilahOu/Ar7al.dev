<figure class="ccc-mini mt-4 pl-9 sm:pl-12">
  <div class="overflow-x-auto rounded-xs border border-line bg-card p-3">
    <svg
      class="block h-auto w-full min-w-[540px]"
      viewBox="0 0 660 116"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Browser canvas crop flow: user drags and scales image over phone mockup with react-rnd, browser redraws and crops to exact case bounds on HTML Canvas, and uploads print-ready file to UploadThing with zero server image processing"
    >
      <defs>
        <marker
          id="ccc-arr-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--m-accent)" />
        </marker>
      </defs>

      <!-- Phone mockup with drag box -->
      <rect
        x="8"
        y="12"
        width="196"
        height="92"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <!-- Tiny phone silhouette -->
      <rect
        x="22"
        y="24"
        width="38"
        height="68"
        rx="6"
        fill="var(--color-card)"
        stroke="var(--color-ink)"
        stroke-opacity="0.5"
        stroke-width="1.2"
      />
      <rect
        x="27"
        y="36"
        width="28"
        height="40"
        rx="2"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-dasharray="3 2"
        stroke-width="1"
      />
      <circle cx="27" cy="36" r="2" fill="var(--m-accent)" />
      <circle cx="55" cy="76" r="2" fill="var(--m-accent)" />
      <text x="72" y="42" fill="var(--color-ink)" font-size="10" font-weight="600">react-rnd</text>
      <text x="72" y="58" fill="var(--color-ink-soft)" font-size="8.5">drag &amp; scale on</text>
      <text x="72" y="71" fill="var(--color-ink-soft)" font-size="8.5">phone mockup</text>
      <text x="72" y="87" fill="var(--color-ink-mute)" font-size="8">x, y, width, height</text>

      <path
        d="M 204 58 L 236 58"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#ccc-arr-accent)"
      />

      <!-- HTML Canvas crop in browser -->
      <rect
        x="240"
        y="12"
        width="202"
        height="92"
        rx="5"
        fill="var(--m-accent-bg)"
        stroke="var(--m-accent)"
        stroke-width="1.25"
      />
      <text x="252" y="33" fill="var(--m-accent)" font-size="8" font-weight="600">
        CLIENT-SIDE CANVAS
      </text>
      <text x="252" y="51" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        Exact case crop
      </text>
      <text x="252" y="68" fill="var(--color-ink-soft)" font-size="8.5">
        redraws at chosen coords
      </text>
      <text x="252" y="83" fill="var(--color-ink-soft)" font-size="8.5">
        exports print-ready PNG
      </text>
      <text x="252" y="96" fill="var(--m-accent)" font-size="8">0 serverless compute cost</text>

      <path
        d="M 442 58 L 474 58"
        fill="none"
        stroke="var(--m-accent)"
        stroke-width="1.4"
        class="flow-line"
        marker-end="url(#ccc-arr-accent)"
      />

      <!-- UploadThing -->
      <rect
        x="478"
        y="12"
        width="174"
        height="92"
        rx="5"
        fill="var(--color-page)"
        stroke="var(--color-line)"
        stroke-width="1.2"
      />
      <text x="490" y="33" fill="var(--color-ink-mute)" font-size="8">UPLOADTHING</text>
      <text x="490" y="51" fill="var(--color-ink)" font-size="10.5" font-weight="600">
        Attached to order
      </text>
      <text x="490" y="68" fill="var(--color-ink-soft)" font-size="8.5">
        original + cropped file
      </text>
      <text x="490" y="84" fill="var(--color-ink-mute)" font-size="8.5">
        what you see = printed
      </text>
    </svg>
  </div>
</figure>

<style>
  .ccc-mini {
    --m-accent: light-dark(#059669, #10b981);
    --m-accent-bg: light-dark(rgba(5, 150, 105, 0.07), rgba(16, 185, 129, 0.08));
  }

  .ccc-mini svg text {
    font-family: "JetBrains Mono Variable", monospace;
  }

  .ccc-mini .flow-line {
    stroke-dasharray: 5 3;
    animation: ccc-flow 1.1s linear infinite;
  }

  @keyframes ccc-flow {
    to {
      stroke-dashoffset: -16;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ccc-mini .flow-line {
      animation: none;
    }
  }
</style>

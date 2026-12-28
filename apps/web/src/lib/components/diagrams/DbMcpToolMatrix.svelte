<section class="db-matrix mt-phi-xl space-y-phi-md" aria-labelledby="dbmcp-matrix-heading">
  <input id="db-tab-engines" type="radio" name="db-tab" class="sr-only" checked />
  <input id="db-tab-core" type="radio" name="db-tab" class="sr-only" />
  <input id="db-tab-advanced" type="radio" name="db-tab" class="sr-only" />

  <div class="flex flex-wrap items-end justify-between gap-3">
    <h2
      id="dbmcp-matrix-heading"
      class="!m-0 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl"
    >
      Drivers &amp; tool map
    </h2>
    <div class="flex flex-wrap gap-1.5 text-[11px]" role="group" aria-label="Switch DBMcp view">
      <label
        for="db-tab-engines"
        class="cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        Engine matrix
      </label>
      <label
        for="db-tab-core"
        class="cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        Core (10)
      </label>
      <label
        for="db-tab-advanced"
        class="cursor-pointer rounded-xs border border-line bg-card px-2.5 py-1 text-ink-soft transition-colors hover:border-ink-mute hover:text-ink"
      >
        Advanced (+17)
      </label>
    </div>
  </div>

  <!-- Panel 1: Driver Capability Matrix -->
  <div class="db-panel db-panel-engines overflow-x-auto rounded-xs border border-line bg-card">
    <table class="w-full min-w-[460px] border-collapse text-left text-xs">
      <thead>
        <tr class="border-b border-line text-[11px] uppercase tracking-wider text-ink-mute">
          <th class="px-4 py-3 font-normal">Capability</th>
          <th class="px-4 py-3 font-normal text-ink">PostgreSQL</th>
          <th class="px-4 py-3 font-normal text-ink">MySQL</th>
          <th class="px-4 py-3 font-normal text-ink">SQLite</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-line text-ink-soft">
        <tr>
          <td class="px-4 py-2.5 text-ink">Driver package</td>
          <td class="px-4 py-2.5"><code>lib/pq</code></td>
          <td class="px-4 py-2.5"><code>go-sql-driver</code></td>
          <td class="px-4 py-2.5"><code>modernc/sqlite</code></td>
        </tr>
        <tr>
          <td class="px-4 py-2.5 text-ink">Tables, columns &amp; foreign keys</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
        </tr>
        <tr>
          <td class="px-4 py-2.5 text-ink">Views, indexes &amp; triggers</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
        </tr>
        <tr>
          <td class="px-4 py-2.5 text-ink">Multiple schemas</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-ink-mute">main only</td>
        </tr>
        <tr>
          <td class="px-4 py-2.5 text-ink">Stored functions</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-ink-mute">—</td>
        </tr>
        <tr>
          <td class="px-4 py-2.5 text-ink">Enums &amp; sequences</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-ink-mute">column enum</td>
          <td class="px-4 py-2.5 text-ink-mute">—</td>
        </tr>
        <tr>
          <td class="px-4 py-2.5 text-ink">Static binary (no cgo)</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
          <td class="px-4 py-2.5 text-accent">yes</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Panel 2: Core 10 Tools -->
  <div
    class="db-panel db-panel-core grid gap-3 rounded-xs border border-line bg-card p-4 sm:grid-cols-2"
  >
    <div class="space-y-2 rounded-xs border border-line bg-page p-3.5">
      <div class="text-[11px] uppercase tracking-wider text-ink-mute">Connections (3)</div>
      <div class="flex flex-wrap gap-1.5 text-xs">
        <code>list_connections</code>
        <code>switch_connection</code>
        <code>test_connection</code>
      </div>
    </div>
    <div class="space-y-2 rounded-xs border border-line bg-page p-3.5">
      <div class="text-[11px] uppercase tracking-wider text-ink-mute">Discovery (4)</div>
      <div class="flex flex-wrap gap-1.5 text-xs">
        <code>get_db_info</code>
        <code>list_schemas</code>
        <code>list_tables</code>
        <code>describe_table</code>
      </div>
    </div>
    <div class="space-y-2 rounded-xs border border-line bg-page p-3.5">
      <div class="text-[11px] uppercase tracking-wider text-ink-mute">Guarded queries (2)</div>
      <div class="flex flex-wrap gap-1.5 text-xs">
        <code>select_query</code>
        <code>execute_query</code>
      </div>
    </div>
    <div class="space-y-2 rounded-xs border border-line bg-page p-3.5">
      <div class="text-[11px] uppercase tracking-wider text-ink-mute">Utilities (1)</div>
      <div class="flex flex-wrap gap-1.5 text-xs">
        <code>generate_id</code>
      </div>
    </div>
  </div>

  <!-- Panel 3: Advanced +17 Tools -->
  <div class="db-panel db-panel-advanced space-y-3 rounded-xs border border-line bg-card p-4">
    <div class="text-xs text-ink-soft">
      Enabled when <code>settings.advanced</code> is <code>true</code> (default). Capability flags return
      clean responses on engines without sequences or enums.
    </div>
    <div class="flex flex-wrap gap-1.5 text-xs">
      <code>list_foreign_keys</code>
      <code>table_relationships</code>
      <code>list_constraints</code>
      <code>list_indexes</code>
      <code>find_column</code>
      <code>list_views</code>
      <code>describe_view</code>
      <code>list_materialized_views</code>
      <code>list_triggers</code>
      <code>list_functions</code>
      <code>list_sequences</code>
      <code>list_enums</code>
      <code>analyze_table</code>
      <code>table_stats</code>
      <code>database_size</code>
      <code>explain_query</code>
      <code>show_query</code>
    </div>
  </div>

  <p class="text-xs leading-6 text-ink-mute">
    Single static Go binary built with <code>modelcontextprotocol/go-sdk</code>, Cobra,
    <code>database/sql</code>, and pure-Go drivers over stdio.
  </p>
</section>

<style>
  .db-matrix .db-panel {
    display: none;
  }

  #db-tab-engines:checked ~ .db-panel-engines {
    display: block;
  }

  #db-tab-core:checked ~ .db-panel-core {
    display: grid;
  }

  #db-tab-advanced:checked ~ .db-panel-advanced {
    display: block;
  }

  #db-tab-engines:checked ~ div label[for="db-tab-engines"],
  #db-tab-core:checked ~ div label[for="db-tab-core"],
  #db-tab-advanced:checked ~ div label[for="db-tab-advanced"] {
    border-color: var(--color-ink);
    background-color: var(--color-raised);
    color: var(--color-ink);
  }
</style>

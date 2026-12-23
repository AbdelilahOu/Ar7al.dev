---
title: DBMcp
label: "Solo · Open source"
seoTitle: "DBMcp: Go MCP Server for Postgres, MySQL & SQLite | Ar7al"
description: "MCP server in Go that gives AI assistants 27 tools to explore and query PostgreSQL, MySQL, and SQLite databases, with named connections you can switch between mid-session."
seoDescription: "Go MCP server giving AI assistants 27 tools to explore and query PostgreSQL, MySQL, and SQLite databases with named connections."
applicationCategory: DeveloperApplication
operatingSystem: "Windows, macOS, Linux"
seoKeywords:
  - database MCP server
  - Go MCP server
  - MCP server for PostgreSQL
  - MCP server for MySQL
  - MCP server for SQLite
  - building MCP servers in Go
  - DBMcp
tech:
  - name: Go
    use: "Single static binary that AI clients launch over stdio"
  - name: MCP Go SDK
    use: "Registers all 27 tools with typed input and output structs"
  - name: Cobra
    use: "CLI commands and --config / --connection flags"
  - name: database/sql
    use: "Standard SQL layer shared by all three drivers"
  - name: lib/pq
    use: "PostgreSQL driver"
  - name: go-sql-driver/mysql
    use: "MySQL driver"
  - name: modernc.org/sqlite
    use: "Pure Go SQLite driver so the binary builds without cgo"
  - name: uuid and cuid2
    use: "Powers the generate_id tool (UUID v1-v7, CUID, CUID2)"
image: ./images/DBMcp.png
imageAlt: "Claude Code using DBMcp to find the clients table in the Mahalli database and count its 150 clients"
github: https://github.com/AbdelilahOu/DBMcp
createdAt: "2026-01-20"
updatedAt: "2026-12-23"
published: true
relatedPosts:
  - go-driver-interface-pattern
relatedProjects:
  - mahalli
---

<script>
  import DbMcpDriverPatternDiagram from "$lib/components/diagrams/DbMcpDriverPatternDiagram.svelte";
  import DbMcpGuardrailsDiagram from "$lib/components/diagrams/DbMcpGuardrailsDiagram.svelte";
  import DbMcpToolMatrix from "$lib/components/diagrams/DbMcpToolMatrix.svelte";
</script>

DBMcp is a Go MCP server that lets AI assistants like Claude Code and Cursor inspect and query PostgreSQL, MySQL, and SQLite databases. It started as a Postgres-only tool and grew to handle all three engines from one `connections.json` file, letting the assistant switch databases mid-session.

## The interesting parts

### One Driver interface instead of scattered branches

The first version had `if dbType == ...` branches inside every handler, so engine quirks leaked across all 27 tools. Putting each dialect behind one `Driver` interface with capability flags meant adding a new engine only takes a single file (full write-up in [Go Driver Interface Pattern: Refactoring DBMcp](/blog/go-driver-interface-pattern)).

<DbMcpDriverPatternDiagram />

### Keeping LLM queries safe and focused

Raw database access goes wrong fast when an agent runs unbounded queries or gets lost in too many tool schemas. DBMcp enforces read/write guardrails at the tool layer and lets you cut the exposed list down to 10 core tools.

<DbMcpGuardrailsDiagram />

### One static binary over stdio

AI clients spawn local MCP servers on every session, so startup speed matters. Building in Go with `modernc.org/sqlite` gives one cross-compiled binary with no cgo and no Node or Python runtime. Connections are defined in `connections.json`, and the assistant can switch between them on the fly.

## Quickstart and configuration

### Configure connections in `connections.json`

Define your PostgreSQL, MySQL, and SQLite databases once in `connections.json`. Set `settings.advanced` to `false` if you only want the 10 core tools registered instead of all 27.

```json
{
  "connections": {
    "APP_PG": {
      "name": "App-PostgreSQL",
      "type": "postgres",
      "url": "postgresql://user:password@localhost:5432/appdb?sslmode=disable",
      "description": "Primary application PostgreSQL database"
    },
    "LEGACY_MYSQL": {
      "name": "Legacy-MySQL",
      "type": "mysql",
      "url": "user:password@tcp(localhost:3306)/legacy?parseTime=true&timeout=30s",
      "description": "Legacy MySQL reporting database"
    },
    "LOCAL_SQLITE": {
      "name": "Local-SQLite",
      "type": "sqlite",
      "url": "./data/local.sqlite",
      "description": "Local SQLite workspace database"
    }
  },
  "default_connection": "APP_PG",
  "settings": {
    "advanced": false
  }
}
```

### Connect from Claude Code or an MCP client

Point your client's `.mcp.json` at the compiled `DBMcp` binary running in `stdio` mode with `--config`. You can also override the starting connection through `DB_CONN_STRING` or `--connection`.

```json
{
  "mcpServers": {
    "database": {
      "command": "/path/to/DBMcp",
      "args": ["stdio", "--config", "./connections.json"],
      "env": {
        "DB_CONN_STRING": "APP_PG"
      }
    }
  }
}
```

<DbMcpToolMatrix />

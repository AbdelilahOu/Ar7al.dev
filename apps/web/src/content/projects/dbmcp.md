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

DBMcp is a Go MCP server that lets AI assistants like Claude Code and Cursor inspect and query PostgreSQL, MySQL, and SQLite databases. It started as a Postgres-only tool and grew to handle all three engines from one `connections.json` file, with mid-session database switching.

## The interesting parts

### One Driver interface instead of scattered branches

The first version stored the database type as a string and branched with `if dbType == ...` inside every handler. Adding MySQL and SQLite that way meant leaking engine quirks across all 27 tools.

I moved every engine-specific query behind a single `Driver` interface with capability flags (like SQLite having no enums or sequences). Adding another SQL dialect now takes one file. Full write-up in [Go Driver Interface Pattern: Refactoring DBMcp](/blog/go-driver-interface-pattern).

### Keeping LLM queries safe and focused

`select_query` only allows `SELECT` and `WITH`, adds `LIMIT 100` by default, and times out after 30 seconds. `execute_query` blocks destructive DDL (`DROP DATABASE`, `DROP SCHEMA`, `TRUNCATE`). Setting `advanced: false` trims the 27 tools down to 10 core ones so the model has less noise to pick from.

### One static binary over stdio

AI clients spawn local MCP servers on every session, so startup speed matters. Building in Go with `modernc.org/sqlite` gives one cross-compiled binary with no cgo and no Node or Python runtime. Named connections live in `connections.json`, and the assistant can switch between them live.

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

### Available MCP tools

The 10 core tools cover connection management (`list_connections`, `switch_connection`, `test_connection`), discovery (`get_db_info`, `list_schemas`, `list_tables`, `describe_table`), guarded queries (`select_query`, `execute_query`), and ID generation (`generate_id`). Enabling `advanced: true` adds 17 deeper introspection tools for foreign keys and table relationships, constraints, `find_column`, views and materialized views, triggers, stored functions, sequences, PostgreSQL enums, `analyze_table`, and `show_query`.

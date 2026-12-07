---
title: DBMcp
seoTitle: "DBMcp: Go MCP Server for PostgreSQL, MySQL & SQLite | Abdelilah Ouaadouch"
description: "MCP server in Go that gives AI assistants 27 tools to explore and query PostgreSQL, MySQL, and SQLite databases, with named connections you can switch between mid-session."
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
    use: "The whole server: a single binary that AI clients start over stdio"
  - name: MCP Go SDK
    use: "The official modelcontextprotocol/go-sdk, which registers each tool with typed input and output structs"
  - name: Cobra
    use: "The command line, with the stdio command and the --config and --connection flags"
  - name: database/sql
    use: "Go's standard database layer: all three drivers plug into it, and every Driver method runs its queries through it"
  - name: lib/pq
    use: "The PostgreSQL driver"
  - name: go-sql-driver/mysql
    use: "The MySQL driver"
  - name: modernc.org/sqlite
    use: "A pure Go SQLite driver, so the binary builds without cgo"
  - name: uuid and cuid2
    use: "Back the generate_id tool, which returns UUID v1 to v7, CUID, or CUID2"
image: ./images/DBMcp.png
imageAlt: "Claude Code using DBMcp to find the clients table in the Mahalli database and count its 150 clients"
github: https://github.com/AbdelilahOu/DBMcp
createdAt: "2026-01-20"
updatedAt: "2026-12-07"
published: true
relatedPosts:
  - go-driver-interface-pattern
  - ai-agents-remote-control-for-dummies
  - the-concurrent-map-with-sharded-locks
relatedProjects:
  - attijariflare
  - mahalli
---

DBMcp is a Model Context Protocol (MCP) server, written in Go, that lets AI assistants like Claude look inside relational databases and query them. It started with PostgreSQL and later picked up MySQL and SQLite. You list your databases once in a `connections.json` file, and the assistant can switch between them in the middle of a session.

## What it does

### Named connections

Each connection in `connections.json` has a name, a type, a URL, and a description. The server opens the default one on startup, and the `list_connections`, `switch_connection`, and `test_connection` tools let the assistant see the others and move between them.

### Schema introspection

The tools list schemas, tables, and views, describe columns and indexes, and dig into foreign keys, table relationships, constraints, triggers, stored functions, sequences, materialized views, and enums wherever the database has them. `find_column` looks up a column by name across every table.

### Queries with guard rails

`select_query` only accepts `SELECT` and `WITH` statements, adds `LIMIT 100` when there is no limit, and stops after 30 seconds. `execute_query` handles writes and schema changes but refuses `DROP DATABASE`, `DROP SCHEMA`, and `TRUNCATE`.

### Core or full tool set

All 27 tools load by default. Setting `advanced` to `false` in the config keeps only the 10 core ones, so the assistant has fewer tools to pick from.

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

## What was hard

### Moving to a driver interface

The first version hard-coded the database type as a string in the session, and every tool branched on it to pick which queries to run. I moved all the database-specific queries behind a Driver interface, so the session now holds a Driver and the tools just call through to it. Capability flags on the interface say what each database supports (SQLite has no enums or sequences, for example), and adding a fourth database means writing exactly one file. I wrote up the refactor in [Go Driver Interface Pattern: Refactoring DBMcp](/blog/go-driver-interface-pattern).

## Technical decisions and results

### Single static Go binary over stdio

AI clients like Claude Code and Cursor launch local MCP servers as child processes over stdio, so startup overhead and runtime dependencies matter immediately. Writing DBMcp in Go with `database/sql` and the pure-Go `modernc.org/sqlite` driver produces a single cross-compiled binary with no cgo, no Node/Python runtime, and no per-machine setup beyond `connections.json`.

### Driver interface with capability flags

Instead of leaking PostgreSQL, MySQL, and SQLite metadata quirks into 27 tool handlers, each engine implements one `Driver` interface backed by `database/sql`. Engines declare optional features through capability flags (such as enums, sequences, and materialized views) so unsupported introspection calls return clean, predictable responses rather than SQL errors. The refactor eliminated the scattered `if dbType == ...` branches across the tool layer and reduced adding a new SQL dialect to a single driver file.

### Guard rails and bounded tool surface

Giving an LLM raw database access fails in two common ways: unbounded queries that flood context or hang, and too many tool definitions competing for the model's attention. Enforcing a default `LIMIT 100` and 30-second timeout on `select_query`, blocking destructive DDL (`DROP DATABASE`, `DROP SCHEMA`, `TRUNCATE`) in `execute_query`, and exposing an `advanced: false` mode that trims the surface from 27 tools down to 10 core tools keeps day-to-day database sessions fast and safe.

### Personal contribution

I designed and built DBMcp solo from scratch: the CLI and connection-switching session layer, the `Driver` abstraction and all three engine implementations (PostgreSQL, MySQL, SQLite), the 27 typed MCP tools on the official Go SDK, and the guard-rail query validation.

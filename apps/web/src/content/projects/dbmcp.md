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
updatedAt: "2026-12-16"
published: true
relatedPosts:
  - go-driver-interface-pattern
  - ai-agents-remote-control-for-dummies
  - the-concurrent-map-with-sharded-locks
relatedProjects:
  - juryrigg
  - attijariflare
---

DBMcp is a Model Context Protocol (MCP) server I built solo in Go that lets AI assistants like Claude Code and Cursor inspect and query PostgreSQL, MySQL, and SQLite databases. It started as a PostgreSQL-only tool and grew to support all three engines behind one `connections.json` file, letting the assistant switch databases mid-session without restarting.

## The interesting parts

### Replacing scattered database branches with one Driver interface

The first version hard-coded the database type as a string on the session, so every tool handler branched on `if dbType == ...` to pick the right metadata queries. Adding MySQL and SQLite that way meant leaking engine quirks across all 27 tools.

I moved every database-specific query behind a single `Driver` interface backed by Go's `database/sql`. Each engine declares what it supports through capability flags (SQLite has no enums or sequences, for example), so unsupported introspection calls return predictable responses instead of SQL errors. Adding a fourth SQL dialect now means writing one file. I wrote up the refactor in [Go Driver Interface Pattern: Refactoring DBMcp](/blog/go-driver-interface-pattern).

### Keeping LLM database access fast and safe (27 tools, or 10)

Giving an LLM raw database access fails in two common ways: unbounded queries that flood the context window or hang, and too many tool definitions competing for the model's attention.

`select_query` only accepts `SELECT` and `WITH` statements, injects `LIMIT 100` when no limit is given, and times out after 30 seconds. `execute_query` allows writes and schema changes while blocking destructive DDL (`DROP DATABASE`, `DROP SCHEMA`, `TRUNCATE`). All 27 tools load by default, and setting `advanced: false` trims that down to 10 core tools so the model has fewer tools to pick from.

### Shipping one static binary over stdio

AI clients launch local MCP servers as child processes over stdio, so startup time and runtime dependencies show up on every session. Writing DBMcp in Go with the pure-Go `modernc.org/sqlite` driver produces a single cross-compiled binary with no cgo and no Node or Python runtime to manage.

Named connections live in one `connections.json` file with a name, engine type, URL, and description. The server opens the default connection on startup, and `list_connections`, `switch_connection`, and `test_connection` let the assistant move between databases mid-session.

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

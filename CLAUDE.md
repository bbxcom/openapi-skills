# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

This is a **Claude Code plugin** — a collection of BBX OpenAPI skills for crypto market data and whale analytics, powered by BBX Open API.

## Architecture

```
openapi-skills/
├── skills/              # 2 skills (v1.0)
│   ├── market/          # Prices, K-lines, news, signals, airdrops, drop radar
│   └── hyperliquid/     # HL whale tracking, analytics
├── AGENTS.md            # Skill routing for AI agents
├── CLAUDE.md            # Dev instructions
└── .claude-plugin/      # Plugin metadata
```

Each skill is self-contained with its own `SKILL.md`, `lib/`, and `scripts/`. Scripts use `../lib/bbx-api.mjs` import path.

## Available Skills

| Skill | Purpose | When to Use |
|-------|---------|-------------|
| market | Prices, K-lines, news, signals, airdrops, drop radar | Crypto prices, charts, funding rates, news, airdrops |
| hyperliquid | HL whale tracking | Hyperliquid whales, liquidations, OI |

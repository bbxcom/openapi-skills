<div align="center">

<pre>
██████╗ ██████╗ ██╗  ██╗
██╔══██╗██╔══██╗╚██╗██╔╝
██████╔╝██████╔╝ ╚███╔╝
██╔══██╗██╔══██╗ ██╔██╗
██████╔╝██████╔╝██╔╝ ██╗
╚═════╝ ╚═════╝ ╚═╝  ╚═╝
</pre>

### `> Crypto market data & whale analytics for AI Agents_`

<br />

[![Version](https://img.shields.io/badge/v1.0.0-blueviolet?style=for-the-badge&logo=semver&logoColor=white)](https://github.com/bbxcom/openapi-skills/releases)
[![JavaScript](https://img.shields.io/badge/ESM-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](https://nodejs.org/)
[![BBX API](https://img.shields.io/badge/BBX_API-00d4aa?style=for-the-badge&logo=bitcoin&logoColor=white)](https://bbx.com/zh-Hans/open-api)
[![License](https://img.shields.io/badge/MIT-License-f59e0b?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](./LICENSE)
[![Skills](https://img.shields.io/badge/Skills-2-ff6b6b?style=for-the-badge&logo=openai&logoColor=white)](./skills/)

<br />

[English](./README.md) · [简体中文](./README-CN.md)

<br />

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

</div>

<div align="center">

## What is BBX OpenAPI Skills?

**One sentence to check prices. One sentence to track whales.**

</div>

<div align="center">

BBX OpenAPI Skills is a collection of AI Skills wrapping the [BBX Open API](https://bbx.com/zh-Hans/open-api) — providing AI Agents with real-time crypto market data and Hyperliquid whale analytics.

Works with **Claude Code, Cursor, Codex, OpenClaw, Windsurf, Gemini CLI** and more.

</div>

<div align="center">

<table>
<tr><td>

- No API Key needed — **built-in free key**, works out of the box
- Data from **BBX**, a leading crypto analytics platform
- **2 Skills**, fully independent, install as needed

</td></tr>
</table>

<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## Skill Matrix

</div>

<div align="center">
<table>
<tr>
<td width="50%">

**Market Data**

| Skill | Capabilities |
|:--|:--|
| **market** | Prices, K-lines, funding rates, OI, whale orders, news, signals, airdrops, drop radar |

</td>
<td width="50%">

**Whale Analytics**

| Skill | Capabilities |
|:--|:--|
| **hyperliquid** | Hyperliquid whale position tracking, liquidation data, trader PnL analytics |

</td>
</tr>
</table>
</div>

<div align="center">
<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## Quick Start

</div>

```bash
# Install via npx
npx skills add bbxcom/openapi-skills

# Select skills to install, or use --yes for all
```

<div align="center">

Then just talk to your AI:

</div>

```
> "What's the current BTC price?"
> "Show me ETH 1h K-line"
> "Any airdrop opportunities?"
> "What are BTC whales doing on Hyperliquid?"
```

<div align="center">

No configuration needed. Built-in free API Key works out of the box.

<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## Environment Variables

</div>

Create a `.env` file (scripts auto-load from: cwd → `~/.openclaw/workspace/.env` → `~/.openclaw/.env`):

```bash
# BBX API (optional — built-in free key has IP rate limits)
BBX_ACCESS_KEY_ID="your-key"
BBX_ACCESS_SECRET="your-secret"

# Proxy (optional)
PROXY_URL="socks5://127.0.0.1:7890"
```

<div align="center">

<br />

## License

[MIT License](./LICENSE)

<br />

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

<br />

**Powered by** [BBX Open API](https://bbx.com/zh-Hans/open-api)

<br />

```
Built for AI-native crypto analytics.
```

<br />

<sub>Made by <a href="https://www.bbx.com">BBX</a></sub>

</div>

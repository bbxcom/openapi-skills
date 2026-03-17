<div align="center">

<pre>
██████╗ ██████╗ ██╗  ██╗
██╔══██╗██╔══██╗╚██╗██╔╝
██████╔╝██████╔╝ ╚███╔╝
██╔══██╗██╔══██╗ ██╔██╗
██████╔╝██████╔╝██╔╝ ██╗
╚═════╝ ╚═════╝ ╚═╝  ╚═╝
</pre>

### `> 为 AI Agent 打造的加密货币行情与鲸鱼分析工具_`

<br />

[![Version](https://img.shields.io/badge/v1.0.0-blueviolet?style=for-the-badge&logo=semver&logoColor=white)](https://github.com/bbxcom/openapi-skills/releases)
[![JavaScript](https://img.shields.io/badge/ESM-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](https://nodejs.org/)
[![BBX API](https://img.shields.io/badge/BBX_API-00d4aa?style=for-the-badge&logo=bitcoin&logoColor=white)](https://bbx.com/zh-Hans/open-api)
[![License](https://img.shields.io/badge/MIT-License-f59e0b?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](./LICENSE)
[![Skills](https://img.shields.io/badge/Skills-2_个-ff6b6b?style=for-the-badge&logo=openai&logoColor=white)](./skills/)

<br />

[English](./README.md) · [简体中文](./README-CN.md)

<br />

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

</div>

<div align="center">

## BBX OpenAPI Skills 是什么？

**一句话查行情。一句话追踪鲸鱼。**

</div>

<div align="center">

BBX OpenAPI Skills 是一套 AI Skill 集合，封装 [BBX Open API](https://bbx.com/zh-Hans/open-api) — 为 AI Agent 提供实时加密货币行情、Hyperliquid 鲸鱼分析能力。

支持 **Claude Code、Cursor、Codex、OpenClaw、Windsurf、Gemini CLI** 等 AI 编程工具。

</div>

<div align="center">

<table>
<tr><td>

- 无需 API Key — **内置免费 Key** 开箱即用
- 数据来自 **BBX**，领先的加密货币分析平台
- **2 个 Skill**，各自独立，可按需安装

</td></tr>
</table>

<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## Skill 矩阵

</div>

<div align="center">
<table>
<tr>
<td width="50%">

**行情数据**

| Skill | 能力 |
|:--|:--|
| **market** | 价格、K线、资金费率、持仓量、大单、新闻、信号、空投、上币雷达 |

</td>
<td width="50%">

**鲸鱼分析**

| Skill | 能力 |
|:--|:--|
| **hyperliquid** | Hyperliquid 大户持仓追踪、清算数据、交易员盈亏分析 |

</td>
</tr>
</table>
</div>

<div align="center">
<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## 架构

</div>

```
                         ┌─────────────────────┐
                         │   AI Agent (自然语言) │
                         └──────────┬───────────┘
                                    │
                         ┌──────────▼───────────┐
                         │  BBX OpenAPI Skills   │
                         └──────────┬───────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │                               │
             ┌──────▼──────┐                 ┌──────▼──────┐
             │   market    │                 │  hyper      │
             │   行情数据   │                 │  liquid     │
             │             │                 │  鲸鱼分析    │
             │ coin.mjs    │                 │hl-market.mjs│
             │ market.mjs  │                 │hl-trader.mjs│
             │ news.mjs    │                 │             │
             │ features.mjs│                 │             │
             │ twitter.mjs │                 │             │
             │newsflash.mjs│                 │             │
             └──────┬──────┘                 └──────┬──────┘
                    │                               │
                    └───────────┬───────────────────┘
                                │
                     ┌──────────▼───────────┐
                     │    BBX Open API      │
                     │    (数据层)           │
                     └──────────────────────┘
```

<div align="center">

每个 Skill **完全独立**，拥有自己的 `SKILL.md`、`lib/` 和 `scripts/`。所有脚本共享 `bbx-api.mjs` 客户端库。

<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## 快速开始

</div>

```bash
# 通过 npx 安装
npx skills add bbxcom/openapi-skills

# 选择要安装的 skill，或用 --yes 全部安装
```

<div align="center">

然后，直接和你的 AI 对话：

</div>

```
> "BTC 现在多少钱？"
> "给我看一下 ETH 的 1 小时 K 线"
> "最近有什么空投项目？"
> "Hyperliquid 上 BTC 大户都在做什么方向？"
```

<div align="center">

无需任何配置。内置免费 API Key 开箱即用。

<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## 使用示例

</div>

<details open>
<summary><strong>行情查询</strong></summary>

```
You:     BTC 现在多少钱？

BBX:     BTC/USDT — $84,302.50
         24h 涨跌:   +2.34%
         24h 最高:   $85,100.00
         24h 最低:   $82,450.00
         24h 成交量: $28.5B
```

</details>

<details>
<summary><strong>K线与技术分析</strong></summary>

```
You:     给我看一下 ETH 的 1 小时 K 线

BBX:     从 OKX 获取 100 根 K 线，返回 OHLCV 数据
         包含时间戳，可用于图表绘制或分析。
```

```bash
# 直接调用脚本
node skills/market/scripts/market.mjs kline \
  '{"symbol":"ethusdt:okex","period":"3600","size":"100"}'
```

</details>

<details>
<summary><strong>Hyperliquid 鲸鱼追踪</strong></summary>

```
You:     Hyperliquid 上 BTC 大户都在做什么方向？

BBX:     BTC 鲸鱼持仓 Top (Hyperliquid)
         ─────────────────────────────────────
         🐋 0x1a2b...  做多   $12.5M   +$340K 盈亏
         🐋 0x3c4d...  做空   $8.2M    -$120K 盈亏
         🐋 0x5e6f...  做多   $6.8M    +$89K  盈亏
         ─────────────────────────────────────
         整体偏向: 65% 做多
```

</details>

<div align="center">
<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

## 环境变量

</div>

创建 `.env` 文件（脚本自动加载，依次查找当前目录、`~/.openclaw/workspace/.env`、`~/.openclaw/.env`）：

```bash
# BBX API（可选 — 内置免费 Key，有 IP 频率限制）
BBX_ACCESS_KEY_ID="your-key"
BBX_ACCESS_SECRET="your-secret"

# 代理（可选）
PROXY_URL="socks5://127.0.0.1:7890"
```

<div align="center">
<br />
<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />
</div>

<details>
<summary><strong>项目结构</strong></summary>

<br />

```
openapi-skills/
├── skills/
│   ├── market/              # 行情、K线、新闻、信号
│   │   ├── SKILL.md
│   │   ├── lib/
│   │   └── scripts/
│   │       ├── coin.mjs          价格、行情、币种信息
│   │       ├── market.mjs        K线、资金费率、持仓量
│   │       ├── features.mjs      大单、鲸鱼订单
│   │       ├── news.mjs          新闻推送、搜索
│   │       ├── newsflash.mjs     快讯提醒
│   │       ├── twitter.mjs       加密推特/X 动态
│   │       ├── airdrop.mjs       空投查询
│   │       └── drop_radar.mjs    上币雷达与项目分析
│   │
│   └── hyperliquid/         # 鲸鱼分析
│       ├── SKILL.md
│       ├── lib/
│       └── scripts/
│           ├── hl-market.mjs     行情、订单簿、成交
│           └── hl-trader.mjs     大户持仓、盈亏、排行榜
│
├── AGENTS.md                 # AI Agent 路由指引
├── CLAUDE.md                 # 开发说明
└── .claude-plugin/
    └── plugin.json           # 插件元数据
```

</details>

<div align="center">

<br />

## License

[MIT License](./LICENSE)

<br />

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----" />

<br />

**基于** [BBX Open API](https://bbx.com/zh-Hans/open-api)

<br />

```
为 AI 原生加密货币分析而生。
```

<br />

<sub>Made by <a href="https://www.bbx.com">BBX</a></sub>

</div>

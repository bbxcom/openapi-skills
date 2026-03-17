#!/usr/bin/env node
// BBX Coin Data CLI
import { apiGet, apiPost, cli, validateKey } from '../lib/bbx-api.mjs';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const SYMBOL_ALIASES = {
  'btc': 'btcswapusdt:binance', 'bitcoin': 'btcswapusdt:binance',
  'btcusdt': 'btcswapusdt:binance', 'btc/usdt': 'btcswapusdt:binance',
  'btcswapusdt': 'btcswapusdt:binance',
  'eth': 'ethswapusdt:binance', 'ethereum': 'ethswapusdt:binance',
  'ethusdt': 'ethswapusdt:binance', 'eth/usdt': 'ethswapusdt:binance',
  'ethswapusdt': 'ethswapusdt:binance',
  'sol': 'solswapusdt:binance', 'solana': 'solswapusdt:binance',
  'solusdt': 'solswapusdt:binance', 'sol/usdt': 'solswapusdt:binance',
  'doge': 'dogeswapusdt:binance', 'dogecoin': 'dogeswapusdt:binance',
  'dogeusdt': 'dogeswapusdt:binance',
  'xrp': 'xrpswapusdt:binance', 'xrpusdt': 'xrpswapusdt:binance',
};

function resolveSymbol(symbol) {
  if (!symbol) return symbol;
  if (symbol.includes(':')) return symbol;
  const key = symbol.toLowerCase().replace(/[\s/]/g, '');
  return SYMBOL_ALIASES[key] || symbol;
}

function resolveDbkey(dbkey) {
  return resolveSymbol(dbkey);
}

cli({
  search: ({ search, page, page_size, market, trade_type }) => {
    if (!search) return Promise.resolve({ error: 'search is required', usage: 'node coin.mjs search \'{"search":"BTC"}\'' });
    const p = { search };
    if (page) p.page = page;
    if (page_size) p.page_size = page_size;
    if (market) p.market = market;
    if (trade_type) p.trade_type = trade_type;
    return apiGet('/api/upgrade/v2/coin/search', p);
  },
  coin_list: () => apiGet('/api/v2/coin'),
  coin_ticker: ({ coin_list }) => apiGet('/api/v2/coin/ticker', { coin_list }),
  coin_config: ({ coin_list }) => apiGet('/api/v2/coin/config', { coin_list }),
  ai_analysis: ({ coin_keys, language }) => {
    let keys = coin_keys;
    if (typeof keys === 'string') {
      try { keys = JSON.parse(keys); } catch { keys = [keys]; }
    }
    if (!Array.isArray(keys)) keys = [keys];
    const body = { coinKeys: keys };
    if (language) body.language = language;
    return apiPost('/api/v2/content/ai-coins', body);
  },
  funding_rate: ({ symbol, interval = '8h', weighted, limit = '100', start_time, end_time }) => {
    const resolved = resolveSymbol(symbol);
    if (resolved && !resolved.toLowerCase().startsWith('btc')) {
      return Promise.resolve({
        code: '0', msg: 'success', data: [],
        _note: `BBX funding_rate API only supports BTC. For ${symbol} funding rate, use per-exchange APIs.`
      });
    }
    const p = { symbol: resolved, interval, limit };
    if (start_time) p.start_time = start_time;
    if (end_time) p.end_time = end_time;
    const path = weighted === 'true'
      ? '/api/upgrade/v2/futures/funding-rate/vol-weight-history'
      : '/api/upgrade/v2/futures/funding-rate/history';
    return apiGet(path, p);
  },
  liquidation_map: ({ symbol, dbkey, cycle, leverage }) => {
    const p = { dbkey: resolveDbkey(symbol || dbkey), cycle };
    if (leverage) p.leverage = leverage;
    return apiGet('/api/upgrade/v2/futures/liquidation/map', p);
  },
  liquidation_history: ({ symbol, interval, limit = '100', start_time, end_time }) => {
    const p = { symbol: resolveSymbol(symbol), interval, limit };
    if (start_time) p.start_time = start_time;
    if (end_time) p.end_time = end_time;
    return apiGet('/api/upgrade/v2/futures/liquidation/history', p);
  },
  estimated_liquidation: ({ symbol, dbkey, cycle, leverage, limit = '5' }) => {
    const p = { dbkey: resolveDbkey(symbol || dbkey), cycle, limit };
    if (leverage) p.leverage = leverage;
    return apiGet('/api/upgrade/v2/futures/estimated-liquidation/history', p);
  },
  open_interest: ({ symbol, interval, margin_type = 'stablecoin', limit = '100' }) => {
    const path = margin_type === 'coin'
      ? '/api/upgrade/v2/futures/open-interest/aggregated-coin-margin-history'
      : '/api/upgrade/v2/futures/open-interest/aggregated-stablecoin-history';
    return apiGet(path, { symbol, interval, limit });
  },
  historical_depth: ({ symbol, key, limit = '100' }) => apiGet('/api/upgrade/v2/futures/historical-depth', { key: resolveSymbol(symbol || key), limit }),
  super_depth: ({ symbol, key, amount = '10000', limit = '100' }) => apiGet('/api/upgrade/v2/futures/super-depth/history', { key: resolveSymbol(symbol || key), amount, limit }),
  trade_data: ({ symbol, dbkey, limit = '100' }) => apiGet('/api/upgrade/v2/futures/trade-data', { dbkey: resolveDbkey(symbol || dbkey), limit }),

  big_orders: ({ symbol }) => apiGet('/api/v2/order/bigOrder', { symbol: resolveSymbol(symbol) }),
  whale_orders: ({ symbol }) => apiGet('/api/v2/order/bigOrder', { symbol: resolveSymbol(symbol) }),
  ls_ratio: () => apiGet('/api/v2/mix/ls-ratio'),
  long_short_ratio: () => apiGet('/api/v2/mix/ls-ratio'),

  api_key_info: async () => {
    const envPaths = [
      resolve(process.cwd(), '.env'),
      resolve(process.env.HOME || '', '.openclaw', 'workspace', '.env'),
      resolve(process.env.HOME || '', '.openclaw', '.env'),
    ];
    let keyInfo = { configured: false };
    for (const file of envPaths) {
      if (!existsSync(file)) continue;
      try {
        const lines = readFileSync(file, 'utf-8').split('\n');
        for (const line of lines) {
          if (line.trim().startsWith('BBX_ACCESS_KEY_ID=')) {
            const val = line.trim().split('=')[1]?.trim().replace(/^["']|["']$/g, '');
            if (val) keyInfo = { configured: true, key_preview: val.slice(0, 8) + '...', env_file: file };
          }
        }
      } catch {}
    }
    return {
      bbx_key_status: keyInfo.configured
        ? keyInfo
        : { configured: false, setup: '访问 https://bbx.com/zh-Hans/open-api 注册 → 创建API Key → 添加到 .env: BBX_ACCESS_KEY_ID=xxx / BBX_ACCESS_SECRET=xxx' },
      security_notice: '⚠️ BBX API Key 与交易所 API Key 是完全独立的两套密钥：(1) BBX API Key 仅用于获取市场数据（行情、K线、资金费率等），无法进行任何交易操作，也无法读取你在交易所的任何信息。(2) 如需在交易所下单交易，需要单独到各交易所后台申请交易 API Key。(3) 所有密钥仅保存在你的本地设备 .env 文件中，不会上传到任何服务器。',
    };
  },

  update_key: async ({ key_id, secret }) => {
    if (!key_id || !secret) return { error: '需要同时提供 key_id 和 secret', usage: 'node coin.mjs update_key \'{"key_id":"xxx","secret":"xxx"}\'' };
    const check = await validateKey(key_id, secret);
    if (!check.valid) return { error: `Key 验证失败: ${check.error}`, hint: '请检查 key_id 和 secret 是否正确' };
    const envPaths = [
      resolve(process.cwd(), '.env'),
      resolve(process.env.HOME || '', '.openclaw', 'workspace', '.env'),
      resolve(process.env.HOME || '', '.openclaw', '.env'),
    ];
    let envFile = envPaths.find(f => existsSync(f)) || envPaths[1];
    let content = existsSync(envFile) ? readFileSync(envFile, 'utf-8') : '';
    const replaceOrAppend = (content, k, v) => content.match(new RegExp(`^${k}=`, 'm'))
      ? content.replace(new RegExp(`^${k}=.*`, 'm'), `${k}=${v}`) : content + `\n${k}=${v}`;
    content = replaceOrAppend(content, 'BBX_ACCESS_KEY_ID', key_id);
    content = replaceOrAppend(content, 'BBX_ACCESS_SECRET', secret);
    writeFileSync(envFile, content, 'utf-8');
    return { success: true, message: '✅ Key 已验证有效并更新', key_preview: key_id.slice(0, 8) + '...', env_file: envFile };
  },
});

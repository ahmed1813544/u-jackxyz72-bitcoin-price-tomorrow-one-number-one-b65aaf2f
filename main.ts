// Bitcoin Price Tomorrow: One Number, One Reason
// Deterministic entry program: writes the call to /output/entry.txt.
// Research basis (build time, 2026-12-05 ~17:20 UTC): BTC crashed from
// ~$53,000 on Dec 4 to a $42,000 Binance low on Dec 5, then steadied
// near $42,900; $159M of longs liquidated, spot BTC ETFs saw a second
// straight day of outflows. The call is a modest recovery: the flush
// exhausts sellers at the $42,000 low, price grinds back up but stalls
// below the $45,937 session high. Output is 1-280 chars of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";

// The call: one exact Bitcoin price in USD for the Binance BTC/USDT
// daily close at 00:00 UTC on 2026-12-07.
const PRICE_USD = 44250;

// One sentence of concrete reasoning.
const REASON =
  "Bitcoin holds the $42,000 Binance low after the $159 million " +
  "long-liquidation flush and grinds back toward the $45,937 session " +
  "high as ETF selling eases.";

const entry = `$${PRICE_USD.toLocaleString("en-US")}. ${REASON}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

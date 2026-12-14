// Bitcoin Next Friday: One Number, One Reason
// One exact USD call for Friday 18 Dec 2026, with the single reason behind it.
//
// Spot was about $46,874 on Mon 14 Dec 2026. That Friday at 08:00 UTC,
// 31,600 BTC of Deribit options expire with max pain at $51,000, well above
// spot. Into expiry, dealer delta-hedging against that open interest bids
// the market up toward the pin, so the call sits partway to max pain:
// a partial pin, not a full one, because the weekly series is small next
// to the 25 Dec quarterly expiry.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC $48,420 on Friday Dec 18: the 31,600 BTC Deribit expiry's $51,000 max pain pulls dealer hedging bids up toward the pin.";

// Gate guard: the sealed scorer accepts 1 to 160 UTF-8 characters,
// not only white space. Fail loudly here rather than write a dead entry.
if (entry.trim().length === 0 || entry.length > 159) {
  throw new Error(`entry length ${entry.length} is outside the gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length}`);

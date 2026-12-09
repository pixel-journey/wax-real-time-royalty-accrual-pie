/**
 * Split a sale price by royalty basis points. Truncates toward zero.
 * Not a live payout and not a pie chart of chain history.
 */

export type Split = { ok: false; reason: string } | { ok: true; royalty: bigint; seller: bigint };

export function splitSale(price: bigint, royaltyBps: number): Split {
  if (price < 0n) return { ok: false, reason: "price must be non-negative" };
  if (!Number.isInteger(royaltyBps) || royaltyBps < 0 || royaltyBps > 10_000) {
    return { ok: false, reason: "royaltyBps must be an integer from 0 to 10000" };
  }
  const royalty = (price * BigInt(royaltyBps)) / 10_000n;
  return { ok: true, royalty, seller: price - royalty };
}

/** True when royaltyBps is zero (seller keeps the full price). */
export function isZeroRoyalty(price: bigint, royaltyBps: number): {
  ok: false;
  reason: string;
} | { ok: true; zero: boolean } {
  const row = splitSale(price, royaltyBps);
  if (!row.ok) return row;
  return { ok: true, zero: royaltyBps === 0 };
}

/** True when the seller receives the entire price (royalty is 0). */
export function isFullSeller(price: bigint, royaltyBps: number): {
  ok: false;
  reason: string;
} | { ok: true; full: boolean } {
  const row = splitSale(price, royaltyBps);
  if (!row.ok) return row;
  return { ok: true, full: row.royalty === 0n && row.seller === price };
}

/** True when royalty is the full 10000 bps (seller receives 0). Not a live payout. */
export function isMaxRoyalty(price: bigint, royaltyBps: number): {
  ok: false;
  reason: string;
} | { ok: true; max: boolean } {
  const row = splitSale(price, royaltyBps);
  if (!row.ok) return row;
  return { ok: true, max: royaltyBps === 10_000 && row.seller === 0n };
}

/** True when both royalty and seller keep a positive share. Not a live payout. */
export function isPartialSplit(price: bigint, royaltyBps: number): {
  ok: false;
  reason: string;
} | { ok: true; partial: boolean } {
  const row = splitSale(price, royaltyBps);
  if (!row.ok) return row;
  return { ok: true, partial: row.royalty > 0n && row.seller > 0n };
}

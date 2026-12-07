import { describe, expect, it } from "vitest";
import { isFullSeller, isZeroRoyalty, splitSale } from "./royalty";

describe("isZeroRoyalty / isFullSeller", () => {
  it("keeps the full price for the seller at 0 bps", () => {
    expect(splitSale(100n, 0)).toEqual({ ok: true, royalty: 0n, seller: 100n });
    expect(isZeroRoyalty(100n, 0)).toEqual({ ok: true, zero: true });
    expect(isFullSeller(100n, 0)).toEqual({ ok: true, full: true });
    expect(isZeroRoyalty(100n, 500)).toEqual({ ok: true, zero: false });
  });
});

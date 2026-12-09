import { describe, expect, it } from "vitest";
import { isFullSeller, isMaxRoyalty, splitSale } from "./royalty";

describe("isMaxRoyalty", () => {
  it("is true only at 10000 bps", () => {
    expect(splitSale(100n, 10_000)).toEqual({ ok: true, royalty: 100n, seller: 0n });
    expect(isMaxRoyalty(100n, 10_000)).toEqual({ ok: true, max: true });
    expect(isFullSeller(100n, 0)).toEqual({ ok: true, full: true });
    expect(isMaxRoyalty(100n, 0)).toEqual({ ok: true, max: false });
  });
});

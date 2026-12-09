import { describe, expect, it } from "vitest";
import { isMaxRoyalty, isPartialSplit, isZeroRoyalty, splitSale } from "./royalty";

describe("isPartialSplit", () => {
  it("is true when both sides keep a share", () => {
    expect(splitSale(10_000n, 500)).toEqual({
      ok: true,
      royalty: 500n,
      seller: 9_500n,
    });
    expect(isPartialSplit(10_000n, 500)).toEqual({ ok: true, partial: true });
    expect(isZeroRoyalty(10_000n, 0)).toEqual({ ok: true, zero: true });
    expect(isPartialSplit(10_000n, 0)).toEqual({ ok: true, partial: false });
    expect(isMaxRoyalty(10_000n, 10_000)).toEqual({ ok: true, max: true });
    expect(isPartialSplit(10_000n, 10_000)).toEqual({ ok: true, partial: false });
  });
});

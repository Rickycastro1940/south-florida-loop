import assert from "node:assert/strict";
import test from "node:test";
import { isLivePromotion, livePromotions, places, recommendationsFor } from "./places.ts";

const today = new Date("2026-12-08T15:00:00Z");

test("recommendations stay empty until an interest is chosen", () => {
  assert.deepEqual(recommendationsFor([]), []);
  const dining = recommendationsFor(["dining"]);
  assert.ok(dining.every((place) => place.interests.includes("dining")));
  assert.ok(dining.length > 0);
});

test("only approved promotions that have not expired are live", () => {
  const river = places.find((place) => place.slug === "las-olas-river-counter");
  const window = places.find((place) => place.slug === "calle-ocho-window");
  const stall = places.find((place) => place.slug === "grove-shade-stall");
  assert.ok(river && window && stall);
  assert.equal(livePromotions(river, today).length, 1);
  assert.equal(livePromotions(window, today).length, 0);
  assert.equal(livePromotions(stall, today).length, 0);
  assert.equal(isLivePromotion(window.promotions[0], today), false);
  assert.equal(isLivePromotion(stall.promotions[0], today), false);
});

test("the catalog does not carry ratings or engagement counts", () => {
  for (const place of places) {
    assert.equal("rating" in place, false);
    assert.equal("reviews" in place, false);
    assert.equal("trending" in place, false);
  }
});

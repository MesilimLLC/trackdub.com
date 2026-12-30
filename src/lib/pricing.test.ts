import assert from "node:assert/strict";
import { test } from "node:test";
import { PRICING_PLANS, pricingOffers } from "./pricing";

test("displayed Free and $149 Pro plans emit numeric USD offers, excluding Studio", () => {
  assert.deepEqual(pricingOffers(PRICING_PLANS), [
    { "@type": "Offer", name: "Personal", price: 0, priceCurrency: "USD" },
    { "@type": "Offer", name: "Pro", price: 149, priceCurrency: "USD" },
  ]);
});

test("unconfirmed or malformed display prices never emit offers", () => {
  const base = PRICING_PLANS[0]!;
  for (const price of [
    "In development",
    "Pricing at launch",
    "$149 one-time",
    "$",
    "$-1",
    "$1,499",
    "$NaN",
  ]) {
    assert.deepEqual(pricingOffers([{ ...base, price }]), []);
  }
  assert.equal(pricingOffers([{ ...base, price: "$149.50" }])[0]?.price, 149.5);
});

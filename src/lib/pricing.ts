export type PricingPlan = {
  name: string;
  price: string;
  note: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

// Only confirmed display amounts become machine-readable USD offers.
export function pricingOffers(plans: readonly PricingPlan[]) {
  return plans.flatMap((plan) => {
    const amount = plan.price === "Free" ? "0" : /^\$(\d+(?:\.\d{1,2})?)$/.exec(plan.price)?.[1];
    if (amount === undefined) return [];
    const price = Number(amount);
    if (!Number.isFinite(price)) return [];
    return [{ "@type": "Offer", name: plan.name, price, priceCurrency: "USD" }];
  });
}

// Single source of truth for the homepage pricing section and the
// standalone /pricing route, so the two can't drift out of sync.
export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Personal",
    price: "Free",
    note: "Commercial use allowed",
    features: [
      "Full desktop app, every pipeline stage",
      "All languages and bundled models",
      "CLI access included",
      "Exports watermarked, 5-minute max",
    ],
    cta: "Join the list",
    href: "/?interest=personal#waitlist",
  },
  {
    name: "Pro",
    price: "$149",
    note: "One-time purchase · 2 machine activations",
    features: [
      "Everything in Personal",
      "No watermark, no duration limit",
      "Commercial use license",
      "Lifetime updates within v1.x",
    ],
    cta: "Reserve Pro",
    href: "/?interest=pro#waitlist",
    featured: true,
  },
  {
    name: "Studio",
    price: "In development",
    note: "Post-launch · not sold yet",
    features: [
      "Batch and multi-GPU processing",
      "4K-optimized export pipeline",
      "Commercial redistribution rights",
      "Ships after Pro, once real",
    ],
    cta: "Get updates",
    href: "/?interest=studio#waitlist",
  },
];

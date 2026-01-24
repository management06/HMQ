/* ------------------------------------------------------------------ */
/* SUBSCRIPTION PLANS – SINGLE SOURCE OF TRUTH                         */
/* ------------------------------------------------------------------ */

export const SUBSCRIPTION_PLANS = Object.freeze({
  BASIC: {
    key: "basic",
    name: "Basic",
    price: 500, // INR
    maxStaff: 4,
    multiBranch: false,
    maxBranches: 1,
    features: Object.freeze([
      "Single Restaurant",
      "Up to 4 Staff",
      "QR Ordering",
    ]),
  },

  STANDARD: {
    key: "standard",
    name: "Standard",
    price: 800, // INR
    maxStaff: 8,
    multiBranch: false,
    maxBranches: 1,
    features: Object.freeze([
      "Single Restaurant",
      "Up to 8 Staff",
      "QR Ordering",
      "Basic Analytics",
    ]),
  },

  PREMIUM: {
    key: "premium",
    name: "Premium",
    price: 1800, // INR
    maxStaff: 20,
    multiBranch: true,
    maxBranches: 5,
    features: Object.freeze([
      "Multi-Branch Support",
      "Up to 20 Staff",
      "QR Ordering",
      "Advanced Analytics",
      "Priority Support",
    ]),
  },

  ENTERPRISE: {
    key: "enterprise",
    name: "Enterprise",
    price: 5000, // INR
    maxStaff: 100,
    multiBranch: true,
    maxBranches: Infinity,
    features: Object.freeze([
      "Unlimited Branches",
      "Up to 100 Staff",
      "QR Ordering",
      "Full Analytics",
      "Dedicated Support",
    ]),
  },
});

/* ------------------------------------------------------------------ */
/* HELPERS (SAFE & EXPLICIT)                                           */
/* ------------------------------------------------------------------ */

export const getPlanByKey = (key) => {
  if (!key) return null;
  return SUBSCRIPTION_PLANS[key.toUpperCase()] || null;
};

export const getPlanByPrice = (price) => {
  if (typeof price !== "number") return null;
  return (
    Object.values(SUBSCRIPTION_PLANS).find(
      (plan) => plan.price === price,
    ) || null
  );
};

export const getAllPlans = () => {
  return Object.values(SUBSCRIPTION_PLANS);
};

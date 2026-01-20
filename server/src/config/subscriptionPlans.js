export const subscriptionPlans = {
  basic: {
    name: "Basic",
    price: 500, // ₹
    maxStaff: 4,
    multiBranch: false,
    features: ["Single Restaurant", "Up to 4 Staff", "QR Ordering"],
  },
  standard: {
    name: "Standard",
    price: 800, // ₹
    maxStaff: 8,
    multiBranch: false,
    features: [
      "Single Restaurant",
      "Up to 8 Staff",
      "QR Ordering",
      "Basic Analytics",
    ],
  },
  premium: {
    name: "Premium",
    price: 1800, // ₹
    maxStaff: 20,
    multiBranch: true,
    features: [
      "Multi-Branch Support",
      "Up to 20 Staff",
      "QR Ordering",
      "Advanced Analytics",
      "Priority Support",
    ],
  },
  enterprise: {
    name: "Enterprise",
    price: 5000, // ₹
    maxStaff: 100,
    multiBranch: true,
    features: [
      "Unlimited Branches",
      "Up to 100 Staff",
      "QR Ordering",
      "Full Analytics",
      "Dedicated Support",
    ],
  },
};

export const getPlanByPrice = (price) => {
  return (
    Object.values(subscriptionPlans).find((plan) => plan.price === price) ||
    null
  );
};

export const getPlanByName = (name) => {
  return subscriptionPlans[name.toLowerCase()] || null;
};

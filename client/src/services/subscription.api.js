import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

/* -------------------- PLANS -------------------- */

export const getPlans = async () => {
  const res = await api.get("/subscriptions/plans");
  return res.data.plans;
};

/* -------------------- RAZORPAY -------------------- */

export const createOrder = async (planKey) => {
  const res = await api.post("/payments/create-order", {
    planKey,
  });
  return res.data;
};

export const verifyPayment = async (payload) => {
  await api.post("/payments/verify", payload);
};

/* -------------------- SUBSCRIPTION -------------------- */

export const getMySubscription = async () => {
  const res = await api.get("/subscriptions/my");
  return res.data.subscription;
};

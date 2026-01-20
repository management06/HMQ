import express from "express";
import subscriptionRoutes from "./modules/subscriptions/subscription.routes.js";
import staffRoutes from "./modules/staff/staff.routes.js";
import paymentRoutes from "./modules/payments/payment.routes.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

router.use("/subscriptions", subscriptionRoutes);
router.use("/staff", staffRoutes);
router.use("/payments", paymentRoutes);

export default router;

import express from "express";
import { PaymentController } from "./payment.controller.js";
import { auth } from "../../config/betterauth.js";

const router = express.Router();

const requireAuth = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    req.user = session.user;
    next();
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
};

router.post(
  "/create-subscription-order",
  requireAuth,
  PaymentController.createSubscriptionOrder,
);
router.post("/verify-payment", requireAuth, PaymentController.verifyPayment);

export default router;

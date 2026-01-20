import express from "express";
import { SubscriptionController } from "./subscription.controller.js";
import { auth } from "../../config/betterauth.js";

const router = express.Router();

// Middleware to check auth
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

router.get("/plans", SubscriptionController.getPlans);
router.get("/my", requireAuth, SubscriptionController.getMySubscription);

export default router;

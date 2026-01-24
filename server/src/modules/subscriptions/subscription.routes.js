import express from "express";
import { SubscriptionController } from "./subscription.controller.js";
import { auth } from "../../config/betterauth.js";

const router = express.Router();

const requireOwner = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session || session.user.role !== "restaurant_owner") {
      return res.status(403).json({
        error: "Restaurant owner access required",
      });
    }

    req.user = session.user;
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
};

router.get("/plans", SubscriptionController.getPlans);
router.get("/my", requireOwner, SubscriptionController.getMySubscription);

export default router;

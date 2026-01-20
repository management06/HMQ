import { SubscriptionService } from "./subscription.service.js";
import { subscriptionPlans } from "../../config/subscriptionPlans.js";

export class SubscriptionController {
  static async getPlans(req, res) {
    try {
      res.json({ plans: Object.values(subscriptionPlans) });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getMySubscription(req, res) {
    try {
      const adminId = req.user.id; // From auth middleware
      const subscription =
        await SubscriptionService.getActiveSubscription(adminId);
      res.json({ subscription });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Other methods for creating subscription via Razorpay will be in payments module
}

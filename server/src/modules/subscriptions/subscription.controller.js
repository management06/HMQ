import { SubscriptionService } from "./subscription.service.js";
import { getAllPlans } from "../../config/subscriptionPlans.js";

export class SubscriptionController {
  static async getPlans(req, res) {
    res.json({ plans: getAllPlans() });
  }

  static async getMySubscription(req, res) {
    const ownerId = req.user.id;

    const subscription =
      await SubscriptionService.getActiveSubscription(ownerId);

    if (!subscription) {
      return res.json({ subscription: null });
    }

    const plan = await SubscriptionService.getMyPlan(ownerId);

    res.json({
      subscription: {
        id: subscription._id,
        planKey: subscription.planKey,
        status: subscription.status,
        startDate: subscription.startDate,
        endDate: subscription.endDate,
        plan,
      },
    });
  }
}

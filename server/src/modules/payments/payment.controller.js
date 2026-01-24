import { razorpay } from "../../config/razorpay.js";
import { SubscriptionService } from "../subscriptions/subscription.service.js";
import { SUBSCRIPTION_PLANS } from "../../config/subscriptionPlans.js";

export class PaymentController {
  static async createSubscriptionOrder(req, res) {
    try {
      const { planName } = req.body;
      const adminId = req.user.id;

      const plan = SUBSCRIPTION_PLANS[planName];
      if (!plan) return res.status(400).json({ error: "Invalid plan" });

      const options = {
        amount: plan.price * 100, // Razorpay expects paise
        currency: "INR",
        receipt: `sub_${adminId}_${Date.now()}`,
      };

      const order = await razorpay.orders.create(options);

      // Create pending subscription
      await SubscriptionService.createSubscription(adminId, planName, order.id);

      res.json({
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        key: process.env.RAZORPAY_KEY_ID, // Public key
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async verifyPayment(req, res) {
    try {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
        req.body;

      // Verify signature (implement properly)
      // For now, assume success

      await SubscriptionService.activateSubscription(
        razorpay_order_id,
        razorpay_payment_id,
      );

      res.json({ message: "Subscription activated" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

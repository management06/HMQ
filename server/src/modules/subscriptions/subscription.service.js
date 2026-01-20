import { Subscription } from "./subscription.model.js";
import { subscriptionPlans } from "../../config/subscriptionPlans.js";

export class SubscriptionService {
  static async createSubscription(adminId, planName, razorpayOrderId) {
    const plan = subscriptionPlans[planName];
    if (!plan) throw new Error("Invalid plan");

    const endDate = new Date();
    endDate.setFullYear(endDate.getFullYear() + 1); // 1 year subscription

    const subscription = new Subscription({
      adminId,
      planName,
      price: plan.price,
      maxStaff: plan.maxStaff,
      multiBranch: plan.multiBranch,
      razorpayOrderId,
      endDate,
    });

    await subscription.save();
    return subscription;
  }

  static async activateSubscription(razorpayOrderId, razorpayPaymentId) {
    const subscription = await Subscription.findOneAndUpdate(
      { razorpayOrderId },
      { status: "active", razorpayPaymentId },
      { new: true },
    );
    if (!subscription) throw new Error("Subscription not found");
    return subscription;
  }

  static async getActiveSubscription(adminId) {
    return await Subscription.findOne({
      adminId,
      status: "active",
      endDate: { $gt: new Date() },
    });
  }

  static async getCurrentStaffCount(adminId) {
    const { User } = await import("../users/user.model.js");
    const { Staff } = await import("../staff/staff.model.js");

    const user = await User.findById(adminId);
    if (!user || !user.restaurantId) return 0;

    return await Staff.countDocuments({
      restaurantId: user.restaurantId,
      isActive: true,
    });
  }

  static async canCreateStaff(adminId) {
    const subscription = await this.getActiveSubscription(adminId);
    if (!subscription) return false;

    const currentStaff = await this.getCurrentStaffCount(adminId);
    return currentStaff < subscription.maxStaff;
  }
}

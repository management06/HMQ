import { Subscription } from "./subscription.model.js";
import { getPlanByKey } from "../../config/subscriptionPlans.js";
import { Restaurant } from "../restaurant/restaurant.model.js";
import { Staff } from "../staff/staff.model.js";

export class SubscriptionService {
  /* -------------------------------------------------- */
  /* CREATE (AFTER PAYMENT VERIFIED)                    */
  /* -------------------------------------------------- */

  static async createSubscription({
    ownerId,
    planKey,
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
    durationInMonths = 1,
  }) {
    const plan = getPlanByKey(planKey);
    if (!plan) throw new Error("INVALID_PLAN");

    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + durationInMonths);

    return Subscription.create({
      ownerId,
      planKey: plan.key,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      startDate,
      endDate,
      status: "active",
    });
  }

  /* -------------------------------------------------- */
  /* READ                                               */
  /* -------------------------------------------------- */

  static async getActiveSubscription(ownerId) {
    return Subscription.findOne({
      ownerId,
      status: "active",
      endDate: { $gt: new Date() },
    });
  }

  static async getMyPlan(ownerId) {
    const sub = await this.getActiveSubscription(ownerId);
    if (!sub) return null;
    return getPlanByKey(sub.planKey);
  }

  /* -------------------------------------------------- */
  /* STAFF LIMIT CHECK                                  */
  /* -------------------------------------------------- */

  static async canCreateStaff(ownerId) {
    const subscription = await this.getActiveSubscription(ownerId);
    if (!subscription) return false;

    const plan = getPlanByKey(subscription.planKey);
    if (!plan) return false;

    const restaurant = await Restaurant.findOne({ ownerId });
    if (!restaurant) return false;

    const staffCount = await Staff.countDocuments({
      restaurantId: restaurant._id,
      isActive: true,
    });

    return staffCount < plan.maxStaff;
  }

  /* -------------------------------------------------- */
  /* BRANCH LIMIT CHECK                                 */
  /* -------------------------------------------------- */

  static async canCreateBranch(ownerId) {
    const subscription = await this.getActiveSubscription(ownerId);
    if (!subscription) return false;

    const plan = getPlanByKey(subscription.planKey);
    if (!plan || !plan.multiBranch) return false;

    return true;
  }
}

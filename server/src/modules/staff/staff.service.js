import bcrypt from "bcrypt";
import { Staff } from "./staff.model.js";
import { Subscription } from "../subscriptions/subscription.model.js";
import { Restaurant } from "../restaurant/restaurant.model.js";
import { getPlanByKey } from "../../config/subscriptionPlans.js";

export class StaffService {
  /* -------------------------------------------------- */
  /* CREATE STAFF                                      */
  /* -------------------------------------------------- */

  static async createStaff(ownerId, staffData) {
    const { name, email, staffId, password, branchId } = staffData;

    // 1. Active subscription
    const subscription = await Subscription.findOne({
      ownerId,
      status: "active",
    });
    if (!subscription) throw new Error("SUBSCRIPTION_REQUIRED");

    // 2. Resolve plan
    const plan = getPlanByKey(subscription.plan);
    if (!plan) throw new Error("INVALID_SUBSCRIPTION_PLAN");

    // 3. Get restaurant
    const restaurant = await Restaurant.findOne({ ownerId });
    if (!restaurant) throw new Error("RESTAURANT_NOT_FOUND");

    // 4. Staff count (scoped)
    const staffCount = await Staff.countDocuments({
      restaurantId: restaurant._id,
      isActive: true,
    });

    if (staffCount >= plan.maxStaff) {
      throw new Error("STAFF_LIMIT_REACHED");
    }

    // 5. Uniqueness checks
    if (await Staff.findOne({ staffId })) {
      throw new Error("STAFF_ID_ALREADY_EXISTS");
    }

    if (await Staff.findOne({ email })) {
      throw new Error("EMAIL_ALREADY_EXISTS");
    }

    // 6. Create staff
    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = await Staff.create({
      staffId,
      name,
      email,
      password: hashedPassword,
      restaurantId: restaurant._id,
      branchId,
      isActive: true,
    });

    return staff;
  }

  /* -------------------------------------------------- */
  /* READ                                               */
  /* -------------------------------------------------- */

  static async getStaffById(ownerId, staffId) {
    const restaurant = await Restaurant.findOne({ ownerId });
    if (!restaurant) return null;

    return Staff.findOne({
      staffId,
      restaurantId: restaurant._id,
    }).select("-password");
  }

  static async getAllStaff(ownerId) {
    const restaurant = await Restaurant.findOne({ ownerId });
    if (!restaurant) return [];

    return Staff.find({
      restaurantId: restaurant._id,
    }).select("-password");
  }

  /* -------------------------------------------------- */
  /* UPDATE                                             */
  /* -------------------------------------------------- */

  static async updateStaff(ownerId, staffId, updates) {
    const restaurant = await Restaurant.findOne({ ownerId });
    if (!restaurant) return null;

    return Staff.findOneAndUpdate(
      { staffId, restaurantId: restaurant._id },
      updates,
      { new: true },
    ).select("-password");
  }

  static async toggleStaffStatus(ownerId, staffId, isActive) {
    const restaurant = await Restaurant.findOne({ ownerId });
    if (!restaurant) return null;

    return Staff.findOneAndUpdate(
      { staffId, restaurantId: restaurant._id },
      { isActive },
      { new: true },
    ).select("-password");
  }

  static async deleteStaff(ownerId, staffId) {
    const restaurant = await Restaurant.findOne({ ownerId });
    if (!restaurant) return null;

    return Staff.findOneAndDelete({
      staffId,
      restaurantId: restaurant._id,
    });
  }
}

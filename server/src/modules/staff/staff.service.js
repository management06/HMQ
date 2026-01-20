import bcrypt from "bcrypt";
import { Staff } from "./staff.model.js";
import { SubscriptionService } from "../subscriptions/subscription.service.js";

export class StaffService {
  static async createStaff(adminId, staffData) {
    const { name, email, staffId, password } = staffData;

    // Check if admin can create staff
    const canCreate = await SubscriptionService.canCreateStaff(adminId);
    if (!canCreate) throw new Error("Subscription limit reached");

    // Check if staffId is unique
    const existing = await Staff.findOne({ staffId });
    if (existing) throw new Error("StaffId already exists");

    // Check if email is unique
    const existingEmail = await Staff.findOne({ email });
    if (existingEmail) throw new Error("Email already exists");

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = new Staff({
      name,
      email,
      staffId,
      password: hashedPassword,
      role: "staff",
      isActive: true,
    });

    await staff.save();
    return staff;
  }

  static async getStaffById(staffId) {
    return await Staff.findOne({ staffId });
  }

  static async getAllStaff(adminId) {
    // For now, return all staff (in a real app, filter by admin's restaurant)
    return await Staff.find({}).select("-password");
  }

  static async updateStaff(staffId, updates) {
    return await Staff.findOneAndUpdate({ staffId }, updates, {
      new: true,
    }).select("-password");
  }

  static async toggleStaffStatus(staffId, isActive) {
    return await Staff.findOneAndUpdate(
      { staffId },
      { isActive },
      { new: true },
    ).select("-password");
  }

  static async deleteStaff(staffId) {
    return await Staff.findOneAndDelete({ staffId });
  }

  static async deactivateStaff(staffId) {
    return await Staff.findOneAndUpdate(
      { staffId },
      { isActive: false },
      { new: true },
    ).select("-password");
  }
}

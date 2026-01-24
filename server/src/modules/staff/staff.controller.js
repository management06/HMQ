import { StaffService } from "./staff.service.js";

export class StaffController {
  static async createStaff(req, res) {
    try {
      const ownerId = req.user.id;
      const staff = await StaffService.createStaff(
        ownerId,
        req.body,
      );

      res.status(201).json({
        staff: {
          id: staff._id,
          staffId: staff.staffId,
          name: staff.name,
          email: staff.email,
          role: staff.role,
          isActive: staff.isActive,
        },
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getStaff(req, res) {
    const staff = await StaffService.getStaffById(
      req.user.id,
      req.params.staffId,
    );
    if (!staff) {
      return res.status(404).json({ error: "Staff not found" });
    }
    res.json({ staff });
  }

  static async getAllStaff(req, res) {
    const staff = await StaffService.getAllStaff(req.user.id);
    res.json({ staff });
  }

  static async updateStaff(req, res) {
    const staff = await StaffService.updateStaff(
      req.user.id,
      req.params.staffId,
      req.body,
    );
    if (!staff) {
      return res.status(404).json({ error: "Staff not found" });
    }
    res.json({ staff });
  }

  static async toggleStaffStatus(req, res) {
    const staff = await StaffService.toggleStaffStatus(
      req.user.id,
      req.params.staffId,
      req.body.isActive,
    );
    if (!staff) {
      return res.status(404).json({ error: "Staff not found" });
    }
    res.json({ staff });
  }

  static async deleteStaff(req, res) {
    const staff = await StaffService.deleteStaff(
      req.user.id,
      req.params.staffId,
    );
    if (!staff) {
      return res.status(404).json({ error: "Staff not found" });
    }
    res.json({ message: "Staff deleted successfully" });
  }
}

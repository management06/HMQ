import { StaffService } from "./staff.service.js";

export class StaffController {
  static async createStaff(req, res) {
    try {
      const adminId = req.user.id; // From auth
      const staffData = req.body;

      const staff = await StaffService.createStaff(adminId, staffData);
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
    try {
      const { staffId } = req.params;
      const staff = await StaffService.getStaffById(staffId);
      if (!staff) return res.status(404).json({ error: "Staff not found" });
      res.json({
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
      res.status(500).json({ error: error.message });
    }
  }

  static async getAllStaff(req, res) {
    try {
      const adminId = req.user.id;
      const staff = await StaffService.getAllStaff(adminId);
      res.json({ staff });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async updateStaff(req, res) {
    try {
      const { staffId } = req.params;
      const updates = req.body;
      const staff = await StaffService.updateStaff(staffId, updates);
      if (!staff) return res.status(404).json({ error: "Staff not found" });
      res.json({ staff });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async toggleStaffStatus(req, res) {
    try {
      const { staffId } = req.params;
      const { isActive } = req.body;
      const staff = await StaffService.toggleStaffStatus(staffId, isActive);
      if (!staff) return res.status(404).json({ error: "Staff not found" });
      res.json({ staff });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async deleteStaff(req, res) {
    try {
      const { staffId } = req.params;
      const staff = await StaffService.deleteStaff(staffId);
      if (!staff) return res.status(404).json({ error: "Staff not found" });
      res.json({ message: "Staff deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async deactivateStaff(req, res) {
    try {
      const { staffId } = req.params;
      const staff = await StaffService.deactivateStaff(staffId);
      if (!staff) return res.status(404).json({ error: "Staff not found" });
      res.json({ message: "Staff deactivated successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

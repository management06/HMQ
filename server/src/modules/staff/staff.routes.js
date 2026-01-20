import express from "express";
import { StaffController } from "./staff.controller.js";
import { auth } from "../../config/betterauth.js";

const router = express.Router();

// Middleware to check if admin
const requireAdmin = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session || session.user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    req.user = session.user;
    next();
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
};

router.post("/", requireAdmin, StaffController.createStaff);
router.get("/", requireAdmin, StaffController.getAllStaff);
router.get("/:staffId", requireAdmin, StaffController.getStaff);
router.put("/:staffId", requireAdmin, StaffController.updateStaff);
router.patch(
  "/:staffId/toggle-status",
  requireAdmin,
  StaffController.toggleStaffStatus,
);
router.delete("/:staffId", requireAdmin, StaffController.deleteStaff);
router.put(
  "/:staffId/deactivate",
  requireAdmin,
  StaffController.deactivateStaff,
);

export default router;

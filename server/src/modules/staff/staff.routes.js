import express from "express";
import { StaffController } from "./staff.controller.js";
import { auth } from "../../config/betterauth.js";

const router = express.Router();

const requireOwner = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session || session.user.role !== "restaurant_owner") {
      return res.status(403).json({
        error: "Restaurant owner access required",
      });
    }

    req.user = session.user;
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
};

router.post("/", requireOwner, StaffController.createStaff);
router.get("/", requireOwner, StaffController.getAllStaff);
router.get("/:staffId", requireOwner, StaffController.getStaff);
router.put("/:staffId", requireOwner, StaffController.updateStaff);
router.patch(
  "/:staffId/toggle-status",
  requireOwner,
  StaffController.toggleStaffStatus,
);
router.delete("/:staffId", requireOwner, StaffController.deleteStaff);

export default router;

import express from "express";
import { RestaurantController } from "./restaurant.controller.js";
import { auth } from "../../config/betterauth.js";

const router = express.Router();

/* ------------------------------------------------------------ */
/* AUTH MIDDLEWARE                                              */
/* ------------------------------------------------------------ */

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

/* ------------------------------------------------------------ */
/* ROUTES                                                       */
/* ------------------------------------------------------------ */

router.post("/", requireOwner, RestaurantController.create);
router.get("/my", requireOwner, RestaurantController.getMy);
router.put("/", requireOwner, RestaurantController.update);
router.put("/deactivate", requireOwner, RestaurantController.deactivate);

export default router;

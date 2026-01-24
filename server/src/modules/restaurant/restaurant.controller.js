import { RestaurantService } from "./restaurant.service.js";

export class RestaurantController {
  static async create(req, res) {
    try {
      const ownerId = req.user.id;
      const restaurant = await RestaurantService.createRestaurant(
        ownerId,
        req.body,
      );

      res.status(201).json({ restaurant });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getMy(req, res) {
    try {
      const restaurant =
        await RestaurantService.getMyRestaurant(req.user.id);

      if (!restaurant) {
        return res.status(404).json({
          error: "Restaurant not found",
        });
      }

      res.json({ restaurant });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const restaurant =
        await RestaurantService.updateRestaurant(
          req.user.id,
          req.body,
        );

      if (!restaurant) {
        return res.status(404).json({
          error: "Restaurant not found",
        });
      }

      res.json({ restaurant });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async deactivate(req, res) {
    try {
      const restaurant =
        await RestaurantService.deactivateRestaurant(req.user.id);

      if (!restaurant) {
        return res.status(404).json({
          error: "Restaurant not found",
        });
      }

      res.json({
        message: "Restaurant deactivated",
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

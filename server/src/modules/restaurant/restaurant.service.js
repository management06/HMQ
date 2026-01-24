import { Restaurant } from "./restaurant.model.js";
import { SubscriptionService } from "../subscriptions/subscription.service.js";

export class RestaurantService {
  /* ------------------------------------------------------------ */
  /* CREATE RESTAURANT                                            */
  /* ------------------------------------------------------------ */

  static async createRestaurant(ownerId, data) {
    const existing = await Restaurant.findOne({ ownerId });

    // 🔒 One restaurant per owner (unless plan upgraded later)
    if (existing) {
      throw new Error("RESTAURANT_ALREADY_EXISTS");
    }

    const restaurant = new Restaurant({
      ownerId,
      name: data.name,
      phone: data.phone,
      address: data.address,
    });

    await restaurant.save();
    return restaurant;
  }

  /* ------------------------------------------------------------ */
  /* GET MY RESTAURANT                                            */
  /* ------------------------------------------------------------ */

  static async getMyRestaurant(ownerId) {
    return await Restaurant.findOne({
      ownerId,
      isActive: true,
    });
  }

  /* ------------------------------------------------------------ */
  /* UPDATE RESTAURANT                                            */
  /* ------------------------------------------------------------ */

  static async updateRestaurant(ownerId, updates) {
    return await Restaurant.findOneAndUpdate(
      { ownerId },
      updates,
      { new: true },
    );
  }

  /* ------------------------------------------------------------ */
  /* DEACTIVATE RESTAURANT                                        */
  /* ------------------------------------------------------------ */

  static async deactivateRestaurant(ownerId) {
    return await Restaurant.findOneAndUpdate(
      { ownerId },
      { isActive: false },
      { new: true },
    );
  }
}

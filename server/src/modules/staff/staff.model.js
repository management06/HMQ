import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    staffId: { type: String, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },

    password: String,
    role: { type: String, default: "staff" },

    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
    },

    branchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
    },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Staff = mongoose.model("Staff", staffSchema);

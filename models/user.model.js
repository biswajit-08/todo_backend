import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Username is required"],
      minlength: [3, "Username must be at least 3 characters long"],
      maxlength: [30, "Username cannot exceed 30 characters"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/.+\@.+\..+/, "Please fill a valid email address"],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters long"],
      select: false, // password won't be returned by default in queries
    },

    role: {
      type: String,
      enum: ["free", "premium", "admin"], // User roles
      default: "free",
    },

    // Reference to subscription document
    subscription: {
      type: mongoose.Schema.Types.ObjectId,//
      ref: "Subscription",
    },

    isVerified: { type: Boolean, default: false }, // for email verification
    lastLogin: { type: Date },
  },
  { timestamps: true } // ✅ correct way to enable createdAt, updatedAt
);

const User = mongoose.model("User", userSchema);

export default User;

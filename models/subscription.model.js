import mongoose from "mongoose";

const userSubscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Plan",
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "canceled", "expired", "trial"],
      default: "trial",
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
    },
    autoRenew: {
      type: Boolean,
      default: true,
    },
    trialPeriod: {
      isTrial: { type: Boolean, default: false },
      days: { type: Number, default: 0 },
    },
    features: {
      type: [String],
      default: [], // Will copy from the Plan when subscription is created
    },
    paymentMethod: {
      provider: { type: String, enum: ["stripe", "paypal", "razorpay", "test"], default: "test" },
      transactionId: { type: String },
    },
  },
  { timestamps: true }
);

const UserSubscription = mongoose.model("UserSubscription", userSubscriptionSchema);

export default UserSubscription;

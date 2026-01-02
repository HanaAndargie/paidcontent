import mongoose from "mongoose"

const subscriptionSchema = new mongoose.Schema({
    subscriber: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    plan: {
      type: String,
      enum: ["free", "premium"],
      required: true,
    },
    price: {
      type: Number,
    },
    status: {
      type: String,
      enum: ["active", "cancelled", "expired"],
      default: "active",
    },
    stripeSubscriptionId: {
      type: String,
    },
    stripeCustomerId: {
      type: String,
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
      default: false,
    },
  },
  {
    timestamps: true,
  })

const PLAN_PRICES = {
    free: 0,
    premium: 9.99,
};

subscriptionSchema.pre("save", function (next) {
    if (this.isModified("plan")) {
      this.price = PLAN_PRICES[this.plan];
    }
    next();
});
  
const Subscription = mongoose.model("Subscription", subscriptionSchema)

export default Subscription;

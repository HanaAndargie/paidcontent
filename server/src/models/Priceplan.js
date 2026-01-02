import mongoose from "mongoose";

const PricePlanSchema = new mongoose.Schema({
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    plan : {
        type:String,
        enum: ["basic", "pro","premium"],
        required:true,
    },
    price: {
        type: Number,
    },
})

const PLAN_PRICES = {
    basic: 0,
    pro: 18.99,
    premium : 48.99,
};

PricePlanSchema.pre("save", function (next) {
    if (this.isModified("plan")) {
      this.price = PLAN_PRICES[this.plan];
    }
    next();
});

const PricePlanModel = mongoose.model("PricePlan", PricePlanSchema)

export default PricePlanModel;
import mongoose from "mongoose";

const ContentSchema = new mongoose.Schema(
  {
    creator: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    title: String,
    description: String,
    contentType: { type: String, enum: ["video", "image", "raw"] },
    requiredPlan: { type: String, enum: ["free","premium"], default: "premium" },
    fileUrl: String,
    thumbnailUrl: String,
    publicId:String
  },
  { timestamps: true }
);

const Content = mongoose.model("Content", ContentSchema);

export default Content;

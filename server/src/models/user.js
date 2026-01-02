import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name :{
      type: String,
      required: false, 
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      required: true,
      lowercase: true,
      enum: ['creator', 'subscriber'],
    },
    username :{
      type: String,
      required: true, 
      unique: true
    },
    bio :{
      type: String,
      required: false, 
    },
    profile_pic:{
      type: String,
      required: false,
    },
      
  },
  { timestamps: true }
);

const User = mongoose.model("User", UserSchema);

export default User;

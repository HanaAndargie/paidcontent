import jwt from  "jsonwebtoken"
import bcrypt from "bcrypt"
import User from "../models/user.js"
import dotenv from 'dotenv'
import cloudinary from "../config/cloudinary.js"
import streamifier from "streamifier";

dotenv.config()

const generateAccessToken = (user) => {
    return jwt.sign(
      {username:user.username, email: user.email, id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );
  };
  
  const generateRefreshToken = (user) => {
    return jwt.sign(
      {username:user.username, email: user.email, id: user._id, role: user.role },
      process.env.JWT_REFRESH_SECRET, 
      { expiresIn: "7d" }
    );
  };

const register = async (req,res)=>{
    const {username, email, password, role} = req.body  
    try { 
        if(!username || !email || !password || !role){
            return res.json({"message":"please fill all the necessary fields !!"})
        }
        const user = await User.findOne({email:email})
        if(user){
            return res.status(400).json({"message": "user with that email already exists"})
        }  
        const hashedPassword = await bcrypt.hash(password , 10)
        const userobj = new User({username, email, password:hashedPassword ,role})
        await userobj.save()

        return res.status(201).json("Registration sucessfull !!")

    } catch (error) {
        return res.status(500).json({"message":"something went wrong" , error})
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;
  
    try {
      if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and password are required." });
      }
  
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ success: false, message: "User not found." });
      }
  
      const isCorrect = await bcrypt.compare(password, user.password);
      if (!isCorrect) {
        return res.status(401).json({ success: false, message: "Invalid password." });
      }
  
      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);
  
      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "Strict",
        maxAge: 12 * 60 * 60 * 1000,
      });
  
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "Strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
  
      return res.status(200).json({
        success: true,
        message: "Login successful! Redirecting...",
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
        },
      });
    } catch (error) {
      console.error("Login error:", error.message || error);
      return res.status(500).json({
        success: false,
        message: "An internal server error occurred. Please try again later.",
      });
    }
  };
  
const refreshtoken = async (req,res)=>{
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ message: "No refresh token provided" });
    try {
        const decoded = jwt.verify(token,process.env.JWT_REFRESH_SECRET)
        const user = await User.findById(decoded.id);
        if(!user){
            return res.status(404).json({ message: "User not found" });
        }
        const newAccessToken = generateAccessToken(user);

        res.cookie("accessToken", newAccessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "Strict",
            maxAge: 12 * 60 * 60 * 1000, // 12 hours
          });

        return res.json({ message: "Access token refreshed" });
    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired refresh token" , error:`${error}`});
    }
}

const getCurrentUser = async (req, res) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json({ message: "Not logged in" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

const logout = (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
    });
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
    });

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Logout failed", error });
  }
};

const editEmail = async (req, res) => {
  try {
    const { email } = req.body;
    const token = req.cookies.accessToken;

    if (!token) return res.status(401).json({ message: "Not logged in" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.email = email;
    await user.save(); 

    return res.status(200).json({ message: "Email updated successfully", email: user.email });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

const editUsername = async (req, res) => {
  try {
    const { username } = req.body;
    const token = req.cookies.accessToken;

    if (!token) return res.status(401).json({ message: "Not logged in" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.username = username;
    await user.save(); 

    return res.status(200).json({ message: "Username updated successfully", username:user.username });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};


const editPassword = async (req, res) => {
  try {
    const { password } = req.body;
    const token = req.cookies.accessToken;

    if (!token) return res.status(401).json({ message: "Not logged in" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    const hashedPassword = await bcrypt.hash(password , 10)
    user.password = hashedPassword;
    await user.save(); 

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};


const editPic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json({ message: "Not logged in" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "profile_pics" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });
    
    user.profile_pic = result.secure_url;
    await user.save();

    return res.status(200).json({ message: "Profile picture updated", profile_pic: user.profile_pic });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

const deleteUser = async (req, res) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) return res.status(401).json({ message: "Not logged in" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await User.deleteOne({_id:user._id})

    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};


export {register ,login ,refreshtoken, getCurrentUser ,logout , editEmail ,editUsername ,editPassword ,editPic , deleteUser};
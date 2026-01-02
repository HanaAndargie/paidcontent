import express from "express";
import ratelimit from "express-rate-limit"
import { register ,login , refreshtoken ,getCurrentUser, logout, editEmail ,editPassword , editUsername, editPic ,deleteUser} from "../controllers/AuthController.js";
import upload from "../middlewares/Multer.js";

const router = express.Router()

const authLimiter = ratelimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many login attempts. Please try again later."
})

router.post("/register" , register)
router.post("/login" ,authLimiter, login)
router.post("/logout", logout);
router.get("/refresh",refreshtoken)
router.get("/user", getCurrentUser);
router.put("/editEmail",editEmail);
router.put("/editUsername",editUsername);
router.put("/editPassword",editPassword);
router.post("/deleteUser",deleteUser);
router.post("/editPic",upload.single("profile_pic") , editPic);


export default router;
import express from "express"
import authMiddleware from "../middlewares/AuthMiddleware.js";
import {Payforplan , PaymentSuccessfull} from "../controllers/PricePlanController.js";

const router = express.Router()


router.post("/pay", authMiddleware , Payforplan)
router.post("/success", authMiddleware ,PaymentSuccessfull)

export default router;
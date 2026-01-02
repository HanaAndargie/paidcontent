import express from "express"
import authMiddleware from "../middlewares/AuthMiddleware.js"
import roleAuth from "../middlewares/UserMiddleware.js"
import { subscribe , 
    mySubscription , 
    cancelSubscription ,
    subscriptionSuccess , cancelCheckout , mymembers } from "../controllers/SubscriptionController.js"

const router = express.Router()

router.post("/new",authMiddleware , roleAuth("subscriber") ,subscribe)
router.get("/success",subscriptionSuccess)
router.get("/cancelcheckout",cancelCheckout)
router.get("/mysubs", authMiddleware ,roleAuth("subscriber"),mySubscription)
router.get("/mymembers", authMiddleware ,roleAuth("creator"),mymembers)
router.put("/cancel/:id",authMiddleware ,roleAuth("subscriber"),cancelSubscription)

export default router;
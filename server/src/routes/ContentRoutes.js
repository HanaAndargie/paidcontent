import express from "express"
import authMiddleware from "../middlewares/AuthMiddleware.js"
import roleAuth from "../middlewares/UserMiddleware.js"
import SubscriptionMiddleware from "../middlewares/SubscriptionMiddleware.js"
import upload from "../middlewares/Multer.js"
import { getAllcontents , getAcontent , createContent ,editContent ,deleteContent} from "../controllers/ContentController.js"

const router = express.Router()

router.get("/:username/all" , authMiddleware, roleAuth("creator","subscriber"), getAllcontents)
router.get("/:username/:id" , authMiddleware, roleAuth("creator","subscriber"),SubscriptionMiddleware, getAcontent)
router.post("/add" , authMiddleware, roleAuth("creator"),upload.single("file"),createContent)
router.put("/edit/:id" , authMiddleware, roleAuth("creator"),editContent)
router.delete("/delete/:id" , authMiddleware, roleAuth("creator"),deleteContent)

export default router;
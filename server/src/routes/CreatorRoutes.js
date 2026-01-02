import express from "express";
import { AllCreators , EachCreator} from "../controllers/CreatorController.js";

const router = express.Router();

router.get("/all", AllCreators );
router.get("/:username", EachCreator)

export default router;

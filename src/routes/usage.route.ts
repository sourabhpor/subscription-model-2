import express from "express";
import usageController from "../controllers/usage.controller";

const router = express.Router();

router.get("/usage/:id", usageController.getCurrentUsage);
router.post("/usage", usageController.addUsage);

export default router;

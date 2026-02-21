import express from "express";
import planController from "../controllers/plan.controller";

const router = express.Router();
router.post("/plan", planController.createPlan);

export default router;

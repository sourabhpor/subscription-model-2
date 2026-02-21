import express from "express";
import subscriptionController from "../controllers/subscription.controller";

const router = express.Router();

router.post("/subscription", subscriptionController.createSubscription);

export default router;

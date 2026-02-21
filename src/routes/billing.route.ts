import express from "express";
import billingController from "../controllers/billing.controller";

const router = express.Router();

router.get("/billing-summary/:id", billingController.getBillingSummary);

export default router;

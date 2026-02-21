import { Op } from "sequelize";
import UsageRecords from "../models/UsageRecordsModels";
import { getMonthRange } from "../utils/date.util";
import Subscription from "../models/SubscriptionModel";
import Plan from "../models/PlanModel";

const addUsage = async (req: any, res: any) => {
  try {
    const { userId, action, usedUnits } = req.body;
    if (!userId || !usedUnits) {
      return res.status(400).json({ error: "userId and usage are required" });
    }
    const usageRecord = await UsageRecords.create({
      userId,
      action,
      usedUnits,
    });
    return res.status(201).json(usageRecord);
  } catch (error) {
    console.error("Error adding usage record:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getCurrentUsage = async (req: any, res: any) => {
  try {
    const userId = req.params.id;
    console.log(userId);
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }
    const firstDay = getMonthRange();

    const totalUsed = await UsageRecords.sum("usedUnits", {
      where: {
        userId,
        createdAt: {
          [Op.gte]: firstDay,
        },
      },
    });

    const subscription: any = await Subscription.findOne({
      where: {
        userId,
        isActive: true,
      },
      include: [
        {
          model: Plan,
          as: "plan",
        },
      ],
    });
    if (!subscription) {
      return res.status(404).json({ error: "Active subscription not found" });
    }

    const quota = subscription.plan.monthlyQuota;
    const remaining = quota - totalUsed;

    return res.json({
      totalUsed,
      remainingUnits: remaining,
      activePlan: subscription.plan,
    });
  } catch (error) {
    console.error("Error fetching usage record:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export default { addUsage, getCurrentUsage };

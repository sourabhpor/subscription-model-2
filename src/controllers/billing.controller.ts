import { Op } from "sequelize";
import Plan from "../models/PlanModel";
import Subscription from "../models/SubscriptionModel";
import UsageRecords from "../models/UsageRecordsModels";
import { getMonthRange } from "../utils/date.util";

const getBillingSummary = async (req: any, res: any) => {
  try {
    const userId = req.params.id;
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

    const quota = subscription ? subscription.plan.monthlyQuota : 0;
    const extraCharges = subscription.plan.extraUnitCost;

    let extraUnits = 0;
    let extaCharges = 0;
    if (totalUsed > quota) {
      extraUnits = totalUsed - quota;
      extaCharges = extraUnits * extraCharges;
    }
    res.json({
      totalUsage: totalUsed,
      planQuota: quota,
      extraUnits,
      extraCharges: Number(extaCharges).toFixed(2),
      activePlan: subscription.plan.name,
    });
  } catch (error) {
    console.error("Error fetching billing summary:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export default { getBillingSummary };

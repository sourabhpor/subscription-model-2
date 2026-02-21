import Subscription from "../models/SubscriptionModel";

const createSubscription = async (req: any, res: any) => {
  try {
    const { userId, planId, startDate } = req.body;
    if (!userId || !planId || !startDate) {
      return res
        .status(400)
        .json({ error: "userId, planId and startDate are required" });
    }
    const subscription = await Subscription.create({
      userId,
      planId,
      startDate,
    });
    res.status(201).json(subscription);
  } catch (error) {
    console.error("Error creating subscription:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
export default { createSubscription };

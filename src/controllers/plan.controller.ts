import Plan from "../models/PlanModel";

const createPlan = async (req: any, res: any) => {
  try {
    const { name, monthlyQuota, extraChargePerUnit } = req.body;
    if (!name || !monthlyQuota || !extraChargePerUnit) {
      return res.status(400).json({
        error: "Name, monthlyQuota and extraChargePerUnit are required",
      });
    }
    const plan = await Plan.create({ name, monthlyQuota, extraChargePerUnit });
    res.status(201).json(plan);
  } catch (error) {
    console.error("Error creating plan:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export default { createPlan };

import Plan from "./PlanModel";
import Subscription from "./SubscriptionModel";
import UsageRecords from "./UsageRecordsModels";
import User from "./UserModel";

User.hasMany(Subscription, { foreignKey: "userId", as: "subscriptions" });
Subscription.belongsTo(User, { foreignKey: "userId", as: "user" });

Plan.hasMany(Subscription, { foreignKey: "planId", as: "subscriptions" });
Subscription.belongsTo(Plan, { foreignKey: "planId", as: "plan" });

User.hasMany(UsageRecords, { foreignKey: "userId", as: "usageRecords" });
UsageRecords.belongsTo(User, { foreignKey: "userId", as: "user" });

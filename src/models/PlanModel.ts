import { DataTypes } from "sequelize";
import sequelize from "../config/database";

const Plan = sequelize.define("Plan", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  monthlyQuota: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  extraChargePerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
});

export default Plan;

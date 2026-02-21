import { DataTypes } from "sequelize";
import sequelize from "../config/database";

const UsageRecords = sequelize.define("UsageRecords", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  usedUnits: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

export default UsageRecords;

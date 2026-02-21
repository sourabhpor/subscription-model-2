import { DataTypes } from "sequelize";
import sequelize from "../config/database";

const Subscription = sequelize.define("Subscription", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  planId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  startDate: {
    type: DataTypes.DATE,
    // allowNull: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    // allowNull: false,
  },
});

export default Subscription;

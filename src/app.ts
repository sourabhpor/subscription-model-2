import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/database";
import { errorHandler } from "./middlewares/error.middleware";
import usageRoutes from "./routes/usage.route";
import billingRoutes from "./routes/billing.route";
import userRoutes from "./routes/user.route";
import planRoutes from "./routes/plan.route";
import subscriptionRoutes from "./routes/subscription.route";
import "./models";

const app = express();
dotenv.config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(errorHandler);

app.use("/", usageRoutes);
app.use("/", billingRoutes);
app.use("/", userRoutes);
app.use("/", planRoutes);
app.use("/", subscriptionRoutes);

const PORT = process.env.PORT || 3000;

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

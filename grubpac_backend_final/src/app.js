import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/content", contentRoutes);

app.get("/", (req, res) => res.send("Server running 🚀"));

app.use(errorHandler);

sequelize.sync().then(() => {
  app.listen(process.env.PORT || 3000, () => console.log("Server running"));
});

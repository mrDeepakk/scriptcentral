import express from "express";
import scriptRoutes from "./routes/scriptRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import sceneRoutes from "./routes/sceneRoutes.js";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
dotenv.config(); // add this at the top

const app = express();
app.use(cors());
app.use(express.json());
connectDB()

app.use("/api", scriptRoutes);
app.use("/api", projectRoutes);
app.use("/api", sceneRoutes);


export default app;

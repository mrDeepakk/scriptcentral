import express from "express";
import { saveProject } from "../controllers/projectController.js";
import { validateProject } from "../middlewares/validateProject.js";

const router = express.Router();

// Save project (user-edited + AI sequences)
router.post("/save-project",validateProject, saveProject);

export default router;

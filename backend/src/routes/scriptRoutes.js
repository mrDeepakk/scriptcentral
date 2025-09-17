import express from "express";
import { generateScript } from "../controllers/scriptController.js";
import { validateScriptInput } from "../middlewares/validateInput.js";

const router = express.Router();

router.post("/generate-script", validateScriptInput, generateScript);

export default router;

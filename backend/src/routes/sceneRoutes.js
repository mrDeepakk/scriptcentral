import { Router } from "express";
import { createScene } from "../controllers/sceneController.js";

const router = Router();

router.post("/create-scene", createScene);

export default router;

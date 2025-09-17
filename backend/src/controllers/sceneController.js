import { generateScene } from "../services/sceneService.js";

export const createScene = async (req, res, next) => {
  try {
    const { project, sequence } = req.body;

    if (!project || !sequence) {
      return res.status(400).json({ error: "Missing project or sequence data" });
    }

    const result = await generateScene(project, sequence);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

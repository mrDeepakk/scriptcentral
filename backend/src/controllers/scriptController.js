import { generateScriptService } from "../services/scriptService.js";

export const generateScript = async (req, res) => {
  try {
    const result = await generateScriptService(req.body);
    // console.log("Generated Script:", result);
    res.json({ result });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Failed to generate script" });
  }
};

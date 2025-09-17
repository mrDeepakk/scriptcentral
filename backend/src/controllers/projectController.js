import { saveProjectService } from "../services/projectService.js";

export const saveProject = async (req, res) => {
  try {
    const projectData = req.body; // expects title, genre, format, logline, template, sequences
    const savedProject = await saveProjectService(projectData);
    res.status(201).json({ message: "Project saved successfully", project: savedProject });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save project" });
  }
};

import Project from "../models/Project.js";

export const saveProjectService = async (projectData) => {
  const project = new Project(projectData);
  return await project.save();
};

import axios from "axios";

export const getSequenceData = async (projectData) => {
  try {
    

    const response = await axios.post(
      "http://localhost:3000/api/generate-script",
      {
        title: projectData.projectTitle,
        genre: projectData.genre,
        format: projectData.format,
        logline: projectData.logline,
        template: projectData.template,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response;
  } catch (error) {
    console.error("Error fetching sequence data:", error.message);
    return null;
  }
};

import axios from "axios";

const mapFormDataToProjectData = (formData) => {
  return {
    title: formData.projectTitle,
    genre: formData.genre,
    format: formData.format,
    logline: formData.logline,
    template: formData.template,
    sequences: [
      {
        sequence_title: formData.sequence.sequenceTitle,
        purpose: formData.sequence.purpose,
        order: Number(formData.sequence.orderOrPosition),
        estimated_duration: Number(formData.sequence.estimatedDuration),
        theme: formData.sequence.theme,
        resolution: formData.sequence.resolution,
        primary_location: formData.sequence.primaryLocation,
        timeframe: formData.sequence.timeframe,
        main_character: formData.sequence.mainCharacters,
        visual_style_notes: formData.sequence.visualStyle,
        notes: formData.sequence.notes,
        tag: formData.sequence.tags,
      },
    ],
  };
};

const saveProjectAPI = async (projectData) => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/save-project",
      projectData
    );
    return response.data;
  } catch (err) {
    console.error("Failed to save project:", err);
    throw err;
  }
};

export const handleSaveProject = async (formData) => {
  const projectData = mapFormDataToProjectData(formData); // mapping as per schema
  try {
    const result = await saveProjectAPI(projectData);
    console.log(result);
    handleClose();
  } catch (error) {
    console.log("Error: ",error)
  }
};



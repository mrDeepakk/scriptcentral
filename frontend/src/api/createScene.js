import axios from "axios";

export const scenes = async (formData) => {
  try {
    const response = await axios.post("http://localhost:3000/api/create-scene", {
      project: {
        title: formData.projectTitle,
        genre: formData.genre,
        format: formData.format,
        logline: formData.logline,
        template: formData.template,
      },
      sequence: {
        sequence_title: formData.sequence.sequenceTitle,
        purpose: formData.sequence.purpose,
        order: formData.sequence.orderOrPosition,
        estimated_duration: formData.sequence.estimatedDuration,
        theme: formData.sequence.theme,
        resolution: formData.sequence.resolution,
        primary_location: formData.sequence.primaryLocation,
        timeframe: formData.sequence.timeframe,
        main_character: formData.sequence.mainCharacters,
        visual_style_notes: formData.sequence.visualStyle,
        notes: formData.sequence.notes,
        tag: formData.sequence.tags,
      }
    });

    return response.data; // return AI response to frontend
  } catch (error) {
    console.error("Error calling create-scene API:", error);
    throw error.response?.data || { error: "Something went wrong" };
  }
};

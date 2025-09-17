import { callGemini } from "../utils/geminiClient.js";

export const generateScene = async (project, sequence) => {
  const prompt = `
You are a scriptwriter. Use the following project and sequence details to write a cinematic scene.

Project Info:
- Title: ${project.title}
- Genre: ${project.genre}
- Format: ${project.format}
- Logline: ${project.logline}
- Template: ${project.template}

Sequence Metadata:
- Sequence Title: ${sequence.sequence_title}
- Estimated Duration: ${sequence.estimated_duration} minutes
- Purpose: ${sequence.purpose}
- Order: ${sequence.order}
- Location: ${sequence.primary_location}
- Timeframe: ${sequence.timeframe}
- Main Character(s): ${sequence.main_character}
- Visual Style Notes: ${sequence.visual_style_notes}
- Tag: ${sequence.tag}
- Theme: ${sequence.theme}
- Resolution: ${sequence.resolution}
- Notes: ${sequence.notes}
Now write a vivid, engaging scene narrative that follows the above metadata.
`;

  const data = await callGemini(prompt, 2); // get 2 variations
//   console.log("Gemini Response Data:", data);

//   console.log("Generated Scenes:", results); 
  return { project, sequence, generated_scenes: data };
};

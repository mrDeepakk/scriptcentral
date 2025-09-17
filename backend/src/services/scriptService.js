import { callGemini } from "../utils/geminiClient.js";

export const generateScriptService = async ({ title, genre, format, logline, template }) => {
  const prompt = `
Generate a structured JSON with the following fields for a movie/series script sequence:
- sequence_title: Title of the scene/sequence
- estimated_duration: Duration of the sequence in minutes
- purpose: Main purpose of the sequence in the story
-theme: Central theme or message of the sequence
-resolution: How the sequence resolves or ends
- order: Sequence number in the story
- primary_location: Where the scene takes place
- timeframe: Time of day or story time
- main_character: Key character(s) in this sequence
- visual_style: Cinematic/visual style or mood
- tag: Any relevant tag or genre element
-notes: Additional notes or considerations

Use the following project details to create the JSON:
Project Title: ${title}
Genre: ${genre}
Format: ${format}
Logline: ${logline}
Template: ${template}

Return only valid JSON, without extra text.
`;

  const response = await callGemini(prompt);

  const aiText = response.candidates[0].content.parts[0].text;
  // console.log("AI Response:", aiText);

  try {
    return JSON.parse(aiText);
  } catch {
    return aiText; // fallback if AI output is not valid JSON
  }
};

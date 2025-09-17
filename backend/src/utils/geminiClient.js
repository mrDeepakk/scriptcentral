import axios from "axios";

export const callGemini = async (prompt, candidateCount = 1) => {
  const response = await axios.post(
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
  {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      candidateCount: candidateCount, // <-- ask for 2 responses
    },
  },
  {
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
  }
);

  const data = response.data;

  if (data.error) {
    throw new Error(data.error.message || "Gemini API error");
  }

  return data;
};

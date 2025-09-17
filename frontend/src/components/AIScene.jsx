import { RefreshCcw, Sparkles, X, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../components";
import { useLocation } from "react-router-dom";
import { scenes } from "../api/createScene";

const AIScene = ({ onCancel, onUseSelected }) => {
  const location = useLocation();
  const { formData } = location.state || {};

  const [selectedApproach, setSelectedApproach] = useState(0);
  const [creativeApproaches, setCreativeApproaches] = useState([]);

  useEffect(() => {
    getSceneDataFromAi();
  }, []);

  const getSceneDataFromAi = async () => {
    try {
      console.log("api called ");
      const response = await scenes(formData); // API call

      // Gemini response ko creativeApproaches template ke hisab se map karo
      const mappedData = response.generated_scenes.candidates.map(
        (candidate, index) => {
          const text = candidate.content.parts[0].text;

          return {
            title: response.project.title, // ya text parsing se nikal sakte ho
            code: `INT-CODE-${index + 1}`,
            rating: Math.floor(Math.random() * 3) + 7, // abhi random rakha, baad me AI se aa sakta hai
            location: response.sequence.primary_location,
            timeframe: response.sequence.timeframe,
            description: text,
            purpose: response.sequence.purpose,
            characters: [response.sequence.main_character],
            visualStyle: response.sequence.visual_style_notes,
            notes: response.sequence.notes,
            tags: response.sequence.tag,
          };
        }
      );

      setCreativeApproaches(mappedData);
    } catch (error) {
      console.error("Error generating creative approaches:", error);
    }
  };

  const handleSelectApproach = (index) => {
    setSelectedApproach(selectedApproach === index ? null : index);
  };

  const handleUseSelected = () => {
    if (selectedApproach !== null) {
      onUseSelected(creativeApproaches[selectedApproach]);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl overflow-hidden border border-slate-200">
      <div className="flex items-center justify-between p-6 bg-gradient-to-br from-slate-800 to-slate-700 text-white">
        <div>
          <h2 className="text-xl font-bold">AI Next Scene Suggestions</h2>
          <p className="text-sm text-slate-200 mt-1">
            Based on your story's progression, characters, and primary storyline
          </p>
        </div>
        <button
          onClick={onCancel}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-900 hover:bg-slate-950 transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>
      </div>

      <div className="p-6">
        <div className="mb-8 rounded-lg border border-slate-300 bg-slate-100 p-5">
          <h3 className="text-lg font-semibold text-slate-800 mb-3 border-b pb-2">
            Story Direction Analysis
          </h3>
          <p className="text-sm text-slate-600 mb-4">
            Story appears to be setting up a high-value action with elements of
            conspiracy. Next scenes should focus on escalating the conflict
            while revealing more about the central mystery.
          </p>

          <div className="flex items-center">
            <span className="text-sm font-medium text-slate-700 mr-3">
              AI Confidence:
            </span>
            <div className="w-[800px] h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-green-600 rounded-full"
                style={{ width: "70%" }}
              ></div>
            </div>
            <span className="text-sm font-medium text-green-600 ml-3">70%</span>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">
            Two Creative Approaches
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {creativeApproaches.map((approach, index) => (
              <div
                key={index}
                className={`border rounded-lg p-5 bg-white shadow-sm transition-all duration-200 ${
                  selectedApproach === index
                    ? "border-green-500 ring-2 ring-green-100"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-md font-medium text-slate-800 uppercase">
                    {approach.title}
                  </h4>
                  <Button
                    className={`py-1 px-3 ${
                      selectedApproach === index
                        ? "bg-green-700 hover:bg-green-800"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                    onClick={() => handleSelectApproach(index)}
                  >
                    <Check size={16} className="mr-2" />
                    {selectedApproach === index ? "Selected" : "Select"}
                  </Button>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="w-3/4 bg-slate-100 text-sm text-slate-600 rounded px-3 py-2 uppercase font-mono">
                    {approach.code}
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-orange-400 rounded-full mb-1"></div>
                    <p className="text-sm text-slate-500">
                      {approach.rating}/10
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-slate-600 bg-slate-100 rounded px-2 py-1 uppercase">
                    {approach.location}
                  </span>
                  <span className="text-xs text-slate-600 bg-slate-100 rounded px-2 py-1 uppercase">
                    {approach.timeframe}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-slate-600">
                    {approach.description.substring(0, 300)}...
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 max-h-40 overflow-y-auto">
                  <h6 className="text-sm font-medium text-slate-800 mb-2">
                    PURPOSE
                  </h6>
                  <p className="text-xs text-slate-600 mb-4">
                    {approach.purpose}
                  </p>

                  <h6 className="text-sm font-medium text-slate-800 mb-2">
                    CHARACTERS
                  </h6>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {approach.characters.map((char, i) => (
                      <span
                        key={i}
                        className="text-xs text-slate-600 bg-slate-200 rounded px-2 py-1"
                      >
                        {char}
                      </span>
                    ))}
                  </div>

                  <h6 className="text-sm font-medium text-slate-800 mb-2">
                    VISUAL STYLE
                  </h6>
                  <p className="text-xs text-slate-600">
                    {approach.visualStyle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
          <Button
            className="bg-slate-600 hover:bg-slate-700 cursor-pointer"
            onClick={getSceneDataFromAi}
          >
            <RefreshCcw size={16} className="mr-2" /> Generate New Ideas
          </Button>
          <Button
            className="cursor-pointer"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            className={`cursor-pointer ${
              selectedApproach !== null
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-slate-400 cursor-not-allowed"
            }`}
            onClick={handleUseSelected}
            disabled={selectedApproach === null}
          >
            <Sparkles size={16} className="mr-2" /> Use Selected Ideas
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AIScene;

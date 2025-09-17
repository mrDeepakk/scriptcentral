import { ChevronDown, Gauge, Heart, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "../components";

const SceneMetadata = ({ selectedApproach, onContinue, onBack }) => {
  const [metadata, setMetadata] = useState({
    location: selectedApproach?.location || "",
    timeOfDay: selectedApproach?.timeframe?.toLowerCase() || "",
    characters: selectedApproach?.characters?.join(", ") || "",
    visualStyle: selectedApproach?.visualStyle || "",
    emotionalTone: 5,
    tensionLevel: 5,
  });

  const handleInputChange = (field, value) => {
    setMetadata((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg px-6 py-6 border border-slate-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-4 mb-6">
        <div className="flex items-center mb-3 sm:mb-0">
          <div className="bg-orange-100 p-2 rounded-lg mr-3">
            <Settings size={18} className="text-orange-500" />
          </div>
          <h2 className="text-xl font-semibold text-slate-800">
            Scene Metadata
          </h2>
        </div>

        <div className="relative">
          <select className="appearance-none bg-slate-50 text-slate-700 py-2 pl-4 pr-10 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium">
            <option value="">Select level...</option>
            <option value="scene1">Basic</option>
            <option value="scene2">Intermediate</option>
            <option value="scene3">Advanced</option>
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none"
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              LOCATION
            </label>
            <input
              type="text"
              value={metadata.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              placeholder="e.g. City Park"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              TIME OF DAY
            </label>
            <select
              value={metadata.timeOfDay}
              onChange={(e) => handleInputChange("timeOfDay", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select time...</option>
              <option value="dawn">Dawn</option>
              <option value="day">Day</option>
              <option value="dusk">Dusk</option>
              <option value="night">Night</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              CHARACTERS
            </label>
            <input
              type="text"
              value={metadata.characters}
              onChange={(e) => handleInputChange("characters", e.target.value)}
              placeholder="e.g. Joshua, Maria"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              VISUAL STYLE
            </label>
            <input
              type="text"
              value={metadata.visualStyle}
              onChange={(e) => handleInputChange("visualStyle", e.target.value)}
              placeholder="e.g. Cinematic, Noir"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <div className="flex items-center mb-3">
              <Heart size={16} className="text-blue-600 mr-2" />
              <h5 className="text-sm font-semibold text-slate-800">
                EMOTIONAL TONE:{" "}
                <span className="text-blue-600">
                  {metadata.emotionalTone}/10
                </span>
              </h5>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Negative</span>
                <span>Neutral</span>
                <span>Positive</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={metadata.emotionalTone}
                onChange={(e) =>
                  handleInputChange("emotionalTone", parseInt(e.target.value))
                }
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-rose-50 p-4 rounded-xl border border-rose-100">
            <div className="flex items-center mb-3">
              <Gauge size={16} className="text-rose-600 mr-2" />
              <h5 className="text-sm font-semibold text-slate-800">
                TENSION LEVEL:{" "}
                <span className="text-rose-600">
                  {metadata.tensionLevel}/10
                </span>
              </h5>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={metadata.tensionLevel}
                onChange={(e) =>
                  handleInputChange("tensionLevel", parseInt(e.target.value))
                }
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* <div className="flex justify-between pt-4 border-t border-slate-200">
          <Button variant="outline" onClick={onBack}>
            Back to AI Selection
          </Button>
          <Button 
            className="bg-blue-600 hover:bg-blue-700"
            onClick={() => onContinue(metadata)}
          >
            Continue to Editor
          </Button>
        </div> */}
      </div>
    </div>
  );
};

export default SceneMetadata;

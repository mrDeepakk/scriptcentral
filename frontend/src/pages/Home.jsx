import { useState } from "react";
import { AIScene } from "../components";
import ScenePlay from "./ScenePlay";
import SceneMetadata from "../components/SceneMetadata";
import ScriptEditor from "../components/ScriptEditor";
import AiAssistant from "../components/AiAssistant";
import { useLocation } from "react-router-dom";

const Home = () => {
  // const location = useLocation();
  // const { formData, sequenceData } = location.state || {};
  const [currentStep, setCurrentStep] = useState("scene-choice"); // 'scene-choice', 'ai-selection', 'metadata', 'editor'
  const [selectedApproach, setSelectedApproach] = useState(null);
  const [metadata, setMetadata] = useState(null);

  const handleAIClick = () => {
    // Move to AI selection step
    setCurrentStep("ai-selection");
  };

  const handleCustomClick = () => {
    setCurrentStep("editor");
    setSelectedApproach(null); // For custom scenes, no AI approach is selected
  };

  const handleCancel = () => {
    setCurrentStep("scene-choice");
    setSelectedApproach(null);
    setMetadata(null);
  };

  const handleUseSelected = (approach) => {
    setSelectedApproach(approach);
    setCurrentStep("editor");
  };

  // const handleMetadataContinue = (metadataData) => {
  //   setMetadata(metadataData);
  //   setCurrentStep("editor");
  // };

  const handleBackToAI = () => {
    setCurrentStep("ai-selection");
  };

  // const handleBackToMetadata = () => {
  //   setCurrentStep("ai-selection");
  // };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "scene-choice":
        return (
          <ScenePlay
            onAIClick={handleAIClick}
            onCustomClick={handleCustomClick}
            onCancel={handleCancel}
          />
        );

      case "ai-selection":
        return (
          <AIScene onCancel={handleCancel} onUseSelected={handleUseSelected} />
        );

      // case "metadata":
      //   return (
      //     <SceneMetadata
      //       selectedApproach={selectedApproach}
      //       onContinue={handleMetadataContinue}
      //       onBack={selectedApproach ? handleBackToAI : handleCancel}
      //     />
      //   );

      case "editor":
        return (
          <div className="flex gap-6">
            {/* left side - SceneMetadata + ScriptEditor */}
            <div className="flex-2">
              <SceneMetadata
                selectedApproach={selectedApproach}
                // onContinue={handleMetadataContinue}
                // onBack={selectedApproach ? handleBackToAI : handleCancel}
              />
              <br />
              <ScriptEditor
                metadata={metadata}
                selectedApproach={selectedApproach}
                onBack={handleBackToAI}
              />
            </div>

            {/* Left side - AiAssistant */}
            <div className="flex-1">
              <AiAssistant />
            </div>
          </div>
        );

      default:
        return <div>Unknown step</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-7xl mt-10 mx-auto">
        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { key: "scene-choice", label: "Choose Method" },
              {
                key: "ai-selection",
                label: "AI Selection",
                show:
                  selectedApproach !== null || currentStep === "ai-selection",
              },
              // { key: "metadata", label: "Scene Details" },
              { key: "editor", label: "Script Editor" },
            ].map((step, index) => {
              if (step.show === false) return null;

              const isActive = currentStep === step.key;
              const isCompleted =
                (step.key === "scene-choice" &&
                  currentStep !== "scene-choice") ||
                (step.key === "ai-selection" &&
                  selectedApproach &&
                  currentStep !== "ai-selection" &&
                  currentStep !== "scene-choice") ||
                (step.key === "metadata" &&
                  metadata &&
                  currentStep === "editor");

              return (
                <div key={step.key} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : isCompleted
                        ? "bg-green-600 text-white"
                        : "bg-slate-300 text-slate-600"
                    }`}
                  >
                    {isCompleted ? "✓" : index + 1}
                  </div>
                  <span
                    className={`ml-2 text-sm font-medium ${
                      isActive
                        ? "text-blue-600"
                        : isCompleted
                        ? "text-green-600"
                        : "text-slate-500"
                    }`}
                  >
                    {step.label}
                  </span>
                  {index < 2 && step.show !== false && (
                    <div
                      className={`w-8 h-0.5 ml-4 ${
                        isCompleted ? "bg-green-600" : "bg-slate-300"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Current step content */}
        <div className="flex justify-center">{renderCurrentStep()}</div>
      </div>
    </div>
  );
};

export default Home;

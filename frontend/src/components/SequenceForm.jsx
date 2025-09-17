import { useState } from "react";
import Steps from "./Steps";
import {
  Info,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  Layers,
  Settings,
  Save,
} from "lucide-react";
import Button from "./ui/Button";
import Input from "./ui/Input";
import TextArea from "./ui/TextArea";
import { getSequenceData } from "../api/generateSequence";

const SequenceForm = ({ handleClose, onSequenceComplete, projectData }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    sequenceTitle: "",
    purpose: "",
    orderOrPosition: "",
    estimatedDuration: "",
    theme: "",
    resolution: "",
    primaryLocation: "",
    timeframe: "",
    mainCharacters: "",
    visualStyle: "",
    notes: "",
    tags: "",
  });

  const stepsItems = [
    {
      stepNumber: 1,
      name: "Basic Info",
    },
    {
      stepNumber: 2,
      name: "Structure",
    },
    {
      stepNumber: 3,
      name: "Details",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Validation functions
  const isStep1Valid = () => {
    return formData.sequenceTitle && formData.purpose;
  };

  const handleSubmit = () => {
    // console.log("Form submitted:", formData);
    if (onSequenceComplete) {
      onSequenceComplete(formData); // Pass the sequence data back to parent
    } else {
      handleClose();
    }
  };

  // Placeholder for AI integration logic
  const getDataFromAi = async () => {
    // console.log("Project Data Available:", projectData);
    const response = await getSequenceData(projectData);
    const cleaned = response.data.result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleaned);

    // pick one (e.g., the first sequence)
    const sequence = parsed[0];
    // console.log("Parsed Sequence from AI:", sequence);
    setFormData((prev) => ({
      ...prev,
      sequenceTitle: sequence.sequence_title || "",
      purpose: sequence.purpose || "",
      orderOrPosition: sequence.order || "",
      estimatedDuration: sequence.estimated_duration || "",
      theme: sequence.theme || "",
      resolution: sequence.resolution || "",
      primaryLocation: sequence.primary_location || "",
      timeframe: sequence.timeframe || "",
      mainCharacters: sequence.main_character || "",
      visualStyle: sequence.visual_style || "",
      notes: sequence.notes || "",
      tags: sequence.tag || "",
    }));
    setCurrentStep(3);
  };

  return (
    <section className="min-h-screen bg-transparent flex flex-col items-center py-6 px-4">
      <Steps
        title="Create your First Sequence"
        subTitle="Create a sequence to organize your scenes"
        stepsItems={stepsItems}
        onClose={handleClose}
        currentStep={currentStep}
      />

      <div className="mt-6 bg-white rounded-2xl shadow-2xl overflow-hidden w-full md:w-[700px] max-h-[75vh] overflow-y-auto border border-slate-200">
        <div className="p-8">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mr-4">
                    <Info size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      Basic Information
                    </h3>
                    <p className="text-slate-500">
                      Tell us about your sequence
                    </p>
                  </div>
                </div>

                <div>
                  <Button
                    className="bg-orange-500 hover:bg-orange-600 cursor-pointer"
                    onClick={getDataFromAi}
                  >
                    <Sparkles size={20} className="mr-3" /> Use AI
                  </Button>
                </div>
              </div>

              <Input
                name="sequenceTitle"
                label="Sequence Title"
                placeholder="Enter sequence title..."
                value={formData.sequenceTitle}
                onChange={handleInputChange}
                required
              />

              <TextArea
                name="purpose"
                label="Purpose"
                placeholder="What is the main purpose of this sequence? What should it accomplish in your story?"
                value={formData.purpose}
                onChange={handleInputChange}
                rows={3}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    name="orderOrPosition"
                    label="Order/Position"
                    placeholder="1, 2, 3..."
                    value={formData.orderOrPosition}
                    onChange={handleInputChange}
                  />
                  <p className="text-xs text-slate-700 ml-1 mt-1">
                    Position in the overall story structure
                  </p>
                </div>

                <Input
                  name="estimatedDuration"
                  label="Estimated Duration (minutes)"
                  placeholder="10, 15, 20..."
                  value={formData.estimatedDuration}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          )}

          {/* Step 2: Structure */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center mr-4">
                  <Layers className="text-green-600" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    Structure
                  </h3>
                </div>
              </div>

              <Input
                name="theme"
                label="Theme"
                placeholder="Theme..."
                value={formData.theme}
                onChange={handleInputChange}
              />
              <Input
                name="resolution"
                label="Resolution"
                placeholder="Resolution"
                value={formData.resolution}
                onChange={handleInputChange}
              />
            </div>
          )}

          {/* Step 3: Details */}
          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mr-4">
                  <Settings className="text-purple-600" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    Additional Details
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  name="primaryLocation"
                  label="Primary Location"
                  placeholder="Downtown"
                  value={formData.primaryLocation}
                  onChange={handleInputChange}
                />
                <Input
                  name="timeframe"
                  label="Timeframe"
                  placeholder="Morning"
                  value={formData.timeframe}
                  onChange={handleInputChange}
                />
              </div>

              <Input
                name="mainCharacters"
                label="Main Characters"
                subLabel="New characters will be added automatically in the project"
                placeholder="Emma, Dan, Jackson"
                value={formData.mainCharacters}
                onChange={handleInputChange}
              />

              <Input
                name="visualStyle"
                label="Visual Style"
                placeholder="Wide shots"
                value={formData.visualStyle}
                onChange={handleInputChange}
              />

              <TextArea
                name="notes"
                label="Notes"
                placeholder="Emma is shouting at Dan"
                rows={3}
                value={formData.notes}
                onChange={handleInputChange}
              />

              <Input
                name="tags"
                label="Tags"
                placeholder="Action & Emotion"
                value={formData.tags}
                onChange={handleInputChange}
              />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-10 pt-6 border-t border-slate-200">
            <div>
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  className="flex items-center"
                >
                  <ChevronLeft size={16} className="mr-2" />
                  Previous
                </Button>
              )}
            </div>

            <div className="flex flex-col items-center">
              <div className="flex space-x-2 mb-2">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      step === currentStep
                        ? "bg-orange-500 w-8"
                        : step < currentStep
                        ? "bg-green-500"
                        : "bg-slate-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500">Step {currentStep} of 3</p>
            </div>

            <div>
              {currentStep < 3 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl"
                  disabled={currentStep === 1 && !isStep1Valid()}
                >
                  Next
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="success"
                  className="flex items-center cursor-pointer shadow-lg hover:shadow-xl"
                  onClick={handleSubmit}
                >
                  <Save size={16} className="mr-2" />
                  Save Sequence
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SequenceForm;

import { useState } from "react";
import {
  FileText,
  ChevronLeft,
  Check,
  BookOpen,
  Info,
  Layers,
  LineSquiggle,
  Monitor,
  Video,
  ArrowRight,
} from "lucide-react";
import { Steps, Input, TextArea, Button } from ".";
import SequenceForm from "./SequenceForm";
import { useNavigate } from "react-router-dom";
import { handleSaveProject } from "../api/saveProject";

const ProjectForm = ({ handleClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectTitle: "",
    genre: "",
    format: "",
    logline: "",
    template: "",
    sequence: {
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
    },
    additionalNotes: "",
  });
  const navigate = useNavigate();

  const [showSequenceForm, setShowSequenceForm] = useState(false);
  const [sequenceData, setSequenceData] = useState(null); // Store sequence data

  const stepsItems = [
    {
      stepNumber: 1,
      name: "Basic Info",
    },
    {
      stepNumber: 2,
      name: "Template",
    },
    {
      stepNumber: 3,
      name: "Details",
    },
  ];

  const genres = [
    "Action",
    "Comedy",
    "Drama",
    "Horror",
    "Sci-Fi",
    "Romance",
    "Thriller",
    "Fantasy",
    "Documentary",
    "Animation",
  ];

  const formats = [
    {
      value: "feature",
      label: "Feature Film",
      description: "90-120 pages, theatrical release",
    },
    {
      value: "short",
      label: "Short Film",
      description: "5-30 pages, festival circuit",
    },
    {
      value: "tv-pilot",
      label: "TV Pilot",
      description: "22-60 pages, episode format",
    },
    {
      value: "web-series",
      label: "Web Series",
      description: "5-15 pages per episode",
    },
  ];

  const templates = [
    {
      id: "blank",
      name: "Blank Project",
      description: "Start from scratch with empty scenes",
      icon: <FileText size={24} className="text-blue-600" />,
      color: "blue",
    },
    {
      id: "three-act",
      name: "Three-Act Structure",
      description: "Pre-built with classic story structure",
      icon: <Layers size={24} className="text-green-600" />,
      color: "green",
    },
    {
      id: "heros-journey",
      name: "Hero's Journey",
      description: "Based on Joseph Campbell's monomyth",
      icon: <LineSquiggle size={24} className="text-purple-600" />,
      color: "purple",
    },
    {
      id: "tv-template",
      name: "TV Episode Template",
      description: "Standard TV episode structure with acts",
      icon: <Monitor size={24} className="text-orange-600" />,
      color: "orange",
    },
    {
      id: "short-film",
      name: "Short Film Template",
      description: "Optimized for short-form storytelling",
      icon: <Video size={24} className="text-red-600" />,
      color: "red",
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

  const handleTemplateSelect = (templateId) => {
    setFormData((prev) => ({
      ...prev,
      template: templateId,
    }));
  };

  const handleSubmit = async () => {
    // console.log("Project Form Data:", formData);
    // console.log("Sequence Data:", sequenceData);
    // alert("Project created successfully!");
    // Save project to backend

    try {
      await handleSaveProject(formData);
      navigate("/create-scene", {
        state: { formData },
      });
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Failed to save project. Please try again.");
    }

    handleClose();
  };

  const handleCreateSequence = () => {
    setShowSequenceForm(true);
  };

  const handleSequenceComplete = (sequenceFormData) => {
    // Update the sequence data in formData and store separately
    setFormData((prev) => ({
      ...prev,
      sequence: sequenceFormData,
    }));
    setSequenceData(sequenceFormData);
    setShowSequenceForm(false);
    handleNext(); // Move to next step after sequence creation
  };

  const isStep1Valid = () => {
    return (
      formData.projectTitle &&
      formData.genre &&
      formData.format &&
      formData.logline
    );
  };

  const isStep2Valid = () => {
    return formData.template;
  };

  if (showSequenceForm) {
    return (
      <SequenceForm
        handleClose={handleClose}
        onSequenceComplete={handleSequenceComplete}
        projectData={formData} // Pass project data to sequence form
      />
    );
  }

  return (
    <div className=" flex flex-col items-center justify-center p-4">
      <Steps
        title="Create New Project"
        subTitle="Complete the steps to bring your story to life"
        stepsItems={stepsItems}
        onClose={handleClose}
        currentStep={currentStep}
      />

      <div className="mt-6 bg-white rounded-2xl shadow-2xl overflow-hidden w-full md:w-[700px] max-h-[75vh] overflow-y-auto border border-slate-200">
        <div className="p-8">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mr-4">
                  <Info size={20} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    Basic Information
                  </h3>
                  <p className="text-slate-500">Tell us about your project</p>
                </div>
              </div>

              <Input
                label="Project Title"
                name="projectTitle"
                value={formData.projectTitle}
                onChange={handleInputChange}
                placeholder="Enter your project title..."
                required
                icon={<FileText size={18} className="text-slate-400" />}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Genre <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 rounded-xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 cursor-pointer hover:shadow-md bg-white"
                  >
                    <option value="">Select genre...</option>
                    {genres.map((genre) => (
                      <option key={genre} value={genre}>
                        {genre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Format <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    name="format"
                    value={formData.format}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 rounded-xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 cursor-pointer hover:shadow-md bg-white"
                  >
                    <option value="">Select format...</option>
                    {formats.map((format) => (
                      <option key={format.value} value={format.value}>
                        {format.label}
                      </option>
                    ))}
                  </select>
                  {formData.format && (
                    <p className="mt-2 text-sm text-slate-600">
                      {
                        formats.find((f) => f.value === formData.format)
                          ?.description
                      }
                    </p>
                  )}
                </div>
              </div>

              <TextArea
                label="Logline"
                name="logline"
                value={formData.logline}
                onChange={handleInputChange}
                placeholder="Write a concise, one or two-sentence summary of your story..."
                rows={4}
                required
              />
            </div>
          )}

          {/* Step 2: Choose Template */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center mr-4">
                  <Layers className="text-green-600" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    Choose Template
                  </h3>
                  <p className="text-slate-500">
                    Select a structure for your screenplay
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => handleTemplateSelect(template.id)}
                    className={`p-6 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                      formData.template === template.id
                        ? `border-blue-500 bg-blue-50 shadow-lg ring-4 ring-blue-100`
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm hover:shadow-md"
                    }`}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
                          formData.template === template.id
                            ? `bg-blue-100`
                            : "bg-slate-100"
                        }`}
                      >
                        {template.icon}
                      </div>
                      <h4 className="font-bold text-slate-800 text-lg mb-2">
                        {template.name}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {template.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Additional Details */}
          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mr-4">
                  <BookOpen className="text-purple-600" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    Additional Details
                  </h3>
                  <p className="text-slate-500">
                    Final touches for your project
                  </p>
                </div>
              </div>

              <TextArea
                label="Additional Notes"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleInputChange}
                placeholder="Any additional information about your project, character notes, themes, or inspiration..."
                rows={5}
              />

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                  <Check size={18} className="mr-2 text-green-600" />
                  Project Summary
                </h4>
                <div className="text-sm text-slate-700 space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Title:</span>
                    <span className="text-right">
                      {formData.projectTitle || "Not specified"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Genre:</span>
                    <span className="text-right">
                      {formData.genre || "Not specified"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Format:</span>
                    <span className="text-right">
                      {formats.find((f) => f.value === formData.format)
                        ?.label || "Not specified"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Template:</span>
                    <span className="text-right">
                      {templates.find((t) => t.id === formData.template)
                        ?.name || "Not selected"}
                    </span>
                  </div>
                  {sequenceData && (
                    <>
                      <div className="flex justify-between">
                        <span className="font-medium">Sequence:</span>
                        <span className="text-right">
                          {sequenceData.sequenceTitle || "Not specified"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Sequence Purpose:</span>
                        <span className="text-right">
                          {sequenceData.purpose || "Not specified"}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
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
                currentStep === 2 && sequenceData ? ( // Show Next if sequence is created
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl"
                  >
                    Next
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                ) : currentStep === 2 && formData.template ? ( // Show Create Sequence if template selected but no sequence
                  <Button
                    type="button"
                    variant="primary"
                    className="flex items-center cursor-pointer shadow-lg hover:shadow-xl"
                    onClick={handleCreateSequence}
                  >
                    Create Sequence
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl"
                    disabled={
                      (currentStep === 1 && !isStep1Valid()) ||
                      (currentStep === 2 && !isStep2Valid())
                    }
                  >
                    Next
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                )
              ) : (
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="success"
                    className="flex items-center cursor-pointer shadow-lg hover:shadow-xl"
                    onClick={handleSubmit}
                  >
                    <Check size={16} className="mr-2" />
                    Create Project
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectForm;

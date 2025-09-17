import { X } from "lucide-react";

const Steps = ({ title, subTitle, stepsItems, onClose, currentStep = 1 }) => {
  return (
    <div className="bg-white shadow-lg w-full md:w-[700px] rounded-xl p-6 relative">
      <div className="flex items-start justify-between mb-8">
        <div className="pr-6">
          <h2 className="text-xl text-slate-800 font-bold">{title}</h2>
          <p className="text-sm text-slate-500 mt-1">{subTitle}</p>
        </div>
        <button
          onClick={onClose}
          className="flex items-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-lg transition-all duration-200 ml-2 flex-shrink-0 cursor-pointer"
        >
          <X size={18} className="mr-1" /> Cancel
        </button>
      </div>

      <div className="relative">
        <div className="flex items-center justify-between relative px-4 py-4">
          {stepsItems.map((step, index) => (
            <div
              key={step.stepNumber}
              className="flex flex-col items-center relative z-10"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 ${
                  step.stepNumber === currentStep
                    ? "bg-orange-500 text-white ring-4 ring-orange-100 scale-110"
                    : step.stepNumber < currentStep
                    ? "bg-green-500 text-white shadow-lg"
                    : "bg-slate-300 text-slate-600"
                }`}
              >
                {step.stepNumber < currentStep ? (
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  step.stepNumber
                )}
              </div>
              <span
                className={`text-xs mt-3 font-medium transition-all duration-200 ${
                  step.stepNumber === currentStep
                    ? "text-orange-600 font-semibold"
                    : step.stepNumber < currentStep
                    ? "text-green-600"
                    : "text-slate-500"
                }`}
              >
                {step.name}
              </span>

              {/* Connecting lines between steps */}
              {index < stepsItems.length - 1 && (
                <div
                  className={`absolute ml-20 top-6 h-0.5 transition-all duration-300 ${
                    step.stepNumber < currentStep
                      ? "bg-green-400"
                      : "bg-slate-300"
                  }`}
                  style={{
                    left: "3rem",
                    width: "calc(100% - 1.5rem)",
                    maxWidth: "180px",
                    minWidth: "120px",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Steps;
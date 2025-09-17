import { Bug, FileText, Maximize, MessageCircle } from "lucide-react";
import Editor from "./Editor";

// Assuming Button component exists - if not, you can replace with regular button
const Button = ({ variant, onClick, children, className = "" }) => {
  const baseClasses = "px-4 py-2 rounded-md transition-colors font-medium";
  const variantClasses =
    variant === "outline"
      ? "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
      : "bg-blue-600 text-white hover:bg-blue-700";

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const ScriptEditor = ({ metadata, selectedApproach, onBack }) => {
  // Generate initial content based on selected approach and metadata
  const generateInitialContent = () => {
    if (!selectedApproach && !metadata) {
      return `
        <div style="font-family: 'Courier New', monospace; font-size: 14px; line-height: 1.6;">
          <h2 style="text-align: center; font-weight: bold; margin: 20px 0; text-transform: uppercase; font-size: 16px; letter-spacing: 1px;"></h2>
          
          <h3 style="text-align: left; font-weight: bold; margin: 20px 0 10px 0; text-transform: uppercase;">INT. [LOCATION] - [TIME]</h3>
          
          <p style="margin: 15px 0; text-align: left;">[Scene description goes here...]</p>
          
          <p style="margin: 20px 0 5px 60px; text-align: left; font-weight: bold;">[CHARACTER NAME]</p>
          <p style="margin: 5px 0 15px 60px; text-align: left;">[Dialogue goes here...]</p>
        </div>
      `;
    }

    const location =
      metadata?.location || selectedApproach?.location || "[LOCATION]";
    const timeOfDay =
      metadata?.timeOfDay || selectedApproach?.timeframe || "[TIME]";
    const characters =
      metadata?.characters ||
      selectedApproach?.characters?.join(", ") ||
      "[CHARACTERS]";
    const visualStyle =
      metadata?.visualStyle || selectedApproach?.visualStyle || "";

    const sceneHeading = selectedApproach
      ? selectedApproach.title.toUpperCase()
      : `INT. ${location.toUpperCase()} - ${timeOfDay.toUpperCase()}`;

    return `
      <div style="font-family: 'Courier New', monospace; font-size: 14px; line-height: 1.6;">
        <h2 style="text-align: center; font-weight: bold; margin: 20px 0; text-transform: uppercase; font-size: 16px; letter-spacing: 1px;">FADE IN:</h2>
        
        <h3 style="text-align: left; font-weight: bold; margin: 20px 0 10px 0; text-transform: uppercase;">${sceneHeading}</h3>
        
        <p style="margin: 15px 0; text-align: left;">${
          selectedApproach?.description ||
          "The scene opens in " +
            location +
            " during " +
            timeOfDay +
            ". " +
            (visualStyle ? "Visual style: " + visualStyle + "." : "")
        }</p>
        
        ${
          characters !== "[CHARACTERS]"
            ? `<p style="margin: 15px 0; text-align: left;"><strong>Characters present:</strong> ${characters}</p>`
            : ""
        }
      
      </div>
    `;
  };

  const initialContent = generateInitialContent();

  return (
    <div className="bg-white rounded-xl shadow-lg px-6 py-6 border border-slate-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-4 mb-6">
        <div className="flex items-center mb-3 sm:mb-0">
          <div className="bg-orange-100 p-2 rounded-lg mr-3">
            <FileText size={18} className="text-orange-500" />
          </div>
          <h2 className="text-xl font-semibold text-slate-800">
            Script Editor
          </h2>
        </div>

        <div className="flex items-center space-x-2">
          <button
            className="p-1.5 rounded-md hover:bg-slate-100 transition-colors"
            title="Comments"
          >
            <MessageCircle size={18} className="text-slate-600" />
          </button>
          <button
            className="p-1.5 rounded-md hover:bg-slate-100 transition-colors"
            title="Debug"
          >
            <Bug size={18} className="text-slate-600" />
          </button>
          <button
            className="p-1.5 rounded-md hover:bg-slate-100 transition-colors"
            title="Fullscreen"
          >
            <Maximize size={18} className="text-slate-600" />
          </button>
        </div>
      </div>

      <div className="mt-3 mb-4">
        <Editor initialContent={initialContent} />
      </div>

      {/* Only show back button if onBack function is provided */}
      {onBack && (
        <div className="flex justify-start pt-4 border-t border-slate-200">
          <Button variant="outline" onClick={onBack}>
            Back to Metadata
          </Button>
        </div>
      )}
    </div>
  );
};

export default ScriptEditor;

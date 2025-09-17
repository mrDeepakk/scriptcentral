import {
  Copy,
  Download,
  Save,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useRef, useEffect, useState, useCallback } from "react";
import JoditEditor from "jodit-react";

const Editor = ({ initialContent }) => {
  const editor = useRef(null);
  const [content, setContent] = useState(initialContent || "");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [saveStatus, setSaveStatus] = useState("saved");
  const [lastSaved, setLastSaved] = useState(null);
  const [useJoditEditor, setUseJoditEditor] = useState(true);

  const config = {
    readonly: false,
    placeholder:
      "Start writing your script... Use proper screenplay formatting with scene headings, character names, and dialogue.",
    toolbarButtonSize: "medium",
    theme: "default",
    height: isFullscreen ? "calc(100vh - 180px)" : 450,
    minHeight: 300,
    maxHeight: isFullscreen ? "calc(100vh - 180px)" : 600,
    buttons: [
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "|",
      "superscript",
      "subscript",
      "|",
      "left",
      "center",
      "right",
      "justify",
      "|",
      "ul",
      "ol",
      "outdent",
      "indent",
      "|",
      "font",
      "fontsize",
      "lineHeight",
      "paragraph",
      "brush",
      "|",
      "cut",
      "copy",
      "paste",
      "selectall",
      "|",
      "undo",
      "redo",
      "|",
      "find",
      "replace",
      "|",
      "hr",
      "link",
      "unlink",
      "symbol",
      "table",
      "|",
      "fullsize",
    ],
    buttonsXS: [
      "bold",
      "italic",
      "underline",
      "|",
      "left",
      "center",
      "|",
      "ul",
      "ol",
      "|",
      "undo",
      "redo",
      "|",
      "fullsize",
    ],
    showXPathInStatusbar: false,
    showCharsCounter: false,
    showWordsCounter: false,
    toolbarAdaptive: true,
    sizeLG: 900,
    sizeMD: 700,
    sizeSM: 400,
    disablePlugins: ["paste", "stat"],
    enter: "P",
    defaultActionOnPaste: "insert_clear_html",
    askBeforePasteHTML: false,
    askBeforePasteFromWord: false,
    defaultMode: 1,
    toolbarSticky: false,
    toolbarStickyOffset: 100,
    style: {
      fontFamily: '"Courier New", "Courier", monospace',
      fontSize: "14px",
      lineHeight: "1.6",
      color: "#1e293b",
      backgroundColor: "#ffffff",
    },
    editorCssClass: "screenplay-editor",
    containerStyle: {
      border: "1px solid #e2e8f0",
      borderRadius: "8px",
    },
  };

  const updateContent = useCallback((newContent) => {
    setContent(newContent);
    setSaveStatus("saving");

    const timeoutId = setTimeout(() => {
      try {
        setSaveStatus("saved");
        setLastSaved(new Date());
      } catch (error) {
        setSaveStatus("error");
        console.error("Auto-save failed:", error);
      }
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, []);

  // Update content when initialContent prop changes
  useEffect(() => {
    if (initialContent && initialContent !== content) {
      setContent(initialContent);
    }
  }, [initialContent]);

  const handleSave = useCallback(() => {
    setSaveStatus("saving");
    try {
      setSaveStatus("saved");
      setLastSaved(new Date());
      setTimeout(() => {
        if (setSaveStatus) setSaveStatus("saved");
      }, 1000);
    } catch (error) {
      setSaveStatus("error");
      console.error("Save failed:", error);
      alert("Failed to save script. Please try again.");
    }
  }, [content]);

  const handleExport = useCallback(() => {
    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Screenplay Export</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            font-size: 12pt;
            line-height: 1.6;
            max-width: 8.5in;
            margin: 0 auto;
            padding: 1in;
            color: #000;
            background: #fff;
          }
          @media print {
            body { margin: 0; padding: 0.5in; }
          }
        </style>
      </head>
      <body>
        ${content}
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    a.href = url;
    a.download = `screenplay-${timestamp}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [content]);

  const handleCopy = useCallback(() => {
    const text = content
      .replace(/<[^>]*>/g, "\n")
      .replace(/&nbsp;/g, " ")
      .replace(/&[^;]+;/g, " ")
      .replace(/\n+/g, "\n")
      .trim();

    navigator.clipboard
      .writeText(text)
      .then(() => {
        alert("Script copied to clipboard!");
      })
      .catch((err) => {
        console.error("Copy failed:", err);
        alert("Failed to copy to clipboard. Please try again.");
      });
  }, [content]);

  const StatusIcon = () => {
    switch (saveStatus) {
      case "saving":
        return <Clock size={12} className="text-yellow-500 animate-spin" />;
      case "saved":
        return <CheckCircle2 size={12} className="text-green-500" />;
      case "error":
        return <AlertCircle size={12} className="text-red-500" />;
      default:
        return <div className="w-3 h-3 bg-gray-400 rounded-full" />;
    }
  };

  return (
    <div
      className={`border border-slate-200 rounded-lg overflow-hidden transition-all duration-300 ${
        isFullscreen ? "fixed inset-4 z-50 bg-white shadow-2xl" : ""
      }`}
    >
      {/* Editor Toggle */}
      <div className="flex justify-end p-2 bg-slate-50 border-b border-slate-200">
        <button
          onClick={() => setUseJoditEditor(!useJoditEditor)}
          className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
        >
          {useJoditEditor ? "Use Simple Editor" : "Use Rich Editor"}
        </button>
      </div>

      {/* Conditional Editor Rendering */}
      {useJoditEditor ? (
        <div className="">
          {/* Note: JoditEditor would be imported and used here in real implementation */}
          <JoditEditor
            ref={editor}
            value={content}
            config={config}
            onBlur={(newContent) => {
              if (newContent !== content) {
                updateContent(newContent);
              }
            }}
            onChange={() => {}}
          />
        </div>
      ) : (
        <div className="min-h-[450px] p-4 bg-white">
          <div
            contentEditable
            className="min-h-[400px] p-4 border border-slate-200 rounded font-mono text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
            dangerouslySetInnerHTML={{ __html: content }}
            onInput={(e) => updateContent(e.target.innerHTML)}
            style={{
              fontFamily: '"Courier New", monospace',
              fontSize: "14px",
              lineHeight: "1.6",
            }}
          />
        </div>
      )}

      {/* Status Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-6 py-3 bg-gradient-to-r from-slate-50 to-slate-100 border-t border-slate-200">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <StatusIcon />
            <span>
              {saveStatus === "saving" && "Saving..."}
              {saveStatus === "saved" && "Auto-saved"}
              {saveStatus === "error" && "Save failed"}
              {lastSaved && saveStatus === "saved" && (
                <span className="text-xs text-slate-500 ml-1">
                  ({lastSaved.toLocaleTimeString()})
                </span>
              )}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 text-slate-700 rounded-md hover:from-slate-100 hover:to-slate-200 transition-all duration-200 font-medium shadow-xs hover:shadow-sm"
          >
            <Save size={14} className="text-slate-600" />
            Save
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 text-slate-700 rounded-md hover:from-slate-100 hover:to-slate-200 transition-all duration-200 font-medium shadow-xs hover:shadow-sm"
          >
            <Copy size={14} className="text-slate-600" />
            Copy
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="px-3 py-1.5 text-xs bg-white border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition-colors font-medium"
          >
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          </button>

          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium shadow-xs hover:shadow-sm"
          >
            <Download size={14} />
            Export HTML
          </button>
        </div>
      </div>
    </div>
  );
};

export default Editor;

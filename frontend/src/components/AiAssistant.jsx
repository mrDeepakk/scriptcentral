import { useState } from "react";
import { ChevronDown, Send, Smile } from "lucide-react";
import React from "react";

function AiAssistant() {
  const [input, setInput] = useState("");
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-6 px-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-4">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h1 className="text-lg font-semibold">AI ASSISTANT</h1>
          <span className="text-sm text-gray-500">⚙️ Debug 1</span>
        </div>

        {/* Top Buttons */}
        <div className="flex gap-3 mb-4">
          {[
            { label: "Ask AI", color: "bg-orange-500" },
            { label: "Enhance", color: "bg-gray-100" },
            { label: "Analyze", color: "bg-gray-100" },
            { label: "Generate", color: "bg-gray-100" },
          ].map((btn, idx) => (
            <button
              key={idx}
              className={`${
                btn.color
              } px-4 py-2 rounded-md text-sm font-medium${
                btn.color === "bg-orange-500" ? "text-white" : "text-gray-700"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Ask Anything */}
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">
            💡 Use <span className="font-mono">/character</span>,
            <span className="font-mono">/scene</span>,
            <span className="font-mono">/emotion</span>,
            <span className="font-mono">/tone</span> for quick references
          </p>
          <div className="flex items-center border rounded-lg overflow-hidden">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your scene... (Ctrl+Enter to send)"
              className="w-full px-3 py-2 text-sm outline-none"
            />
            <button className="p-2 bg-gray-100 hover:bg-gray-200">
              <Send size={16} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* AI Response */}
        <div className="border rounded-lg bg-gray-50 p-4 mb-4">
          <p className="text-sm text-gray-600 mb-2">
            <strong>Write a scene where joshua is fighting his fiance</strong>
          </p>
          <div className="text-gray-600 p-3 rounded-md text-sm font-mono overflow-x-auto">
            <p>Here's a dramatic scene written in proper screenplay format:</p>
            <br />
            <p>INT. APARTMENT - NIGHT</p>
            <p>
              The living room is a mess of overturned furniture and scattered
              photos. Rain pelts against the windows, matching the storm brewing
              inside.
            </p>
            <p>...</p>
          </div>
          <span className="inline-block mt-2 px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
            Applied
          </span>
        </div>

        {/* Scene Metrics */}
        <div className="border-t pt-3 flex justify-between text-center text-sm text-gray-600">
          <div>
            <p className="font-bold text-lg">260</p>
            <p>Words</p>
          </div>
          <div>
            <p className="font-bold text-lg">2m</p>
            <p>Runtime</p>
          </div>
          <div>
            <p className="font-bold text-lg">2m</p>
            <p>Read Time</p>
          </div>
        </div>

        {/* Bottom Button */}
        <div className="flex justify-end mt-6">
          <button className="p-3 bg-purple-100 rounded-full hover:bg-purple-200">
            <Smile className="text-purple-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AiAssistant;

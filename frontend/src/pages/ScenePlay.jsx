import { Sparkles, X } from "lucide-react"
import {Button} from "../components"

const ScenePlay = ({ onAIClick, onCustomClick, onCancel }) => {
  console.log("",)
  return (
    <section className="bg-white rounded-xl shadow-lg mt-2 px-6 py-6 w-full md:w-[700px]">
      <div className="flex items-center justify-between">
        <div className="mb-3">
          <h2 className="text-xl text-slate-900 font-bold">
            Create your First Scene
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Create a new scene for your screenplay
          </p>
        </div>

        <button 
          className="flex items-center text-slate-500 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-lg transition-all duration-200 ml-2 flex-shrink-0 cursor-pointer"
          onClick={onCancel}
        >
          <X size={18} className="mr-1" /> Cancel
        </button>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl mt-8 px-8 py-8 border border-orange-100">
        <div className="flex items-center justify-between">
          <div className="flex flex-col max-w-[60%]">
            <div className="flex items-center mb-2">
              <Sparkles size={18} className="text-orange-500 mr-2" />
              <h3 className="text-md text-slate-800 font-semibold">
                Create Scene with AI
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              Based on your previous data given to AI. It will create the next scene
            </p>
          </div>
          <div className="ml-20 w-[40%]">
            <Button 
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 cursor-pointer shadow-sm hover:shadow-md transition-all"
              onClick={onAIClick}
            >
              <Sparkles size={16} className="mr-2" /> AI Generate
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl mt-6 px-8 py-8 border border-orange-200 hover:border-orange-400 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex flex-col max-w-[60%]">
            <h3 className="text-md text-slate-800 font-semibold mb-2">
              Create Custom Scene
            </h3>
            <p className="text-xs text-slate-600">
              Write information about your own scene details, later can take help of AI
            </p>
          </div>
          <div className="ml-20 w-[40%]">
            <Button 
              className="bg-orange-500 hover:bg-orange-600 cursor-pointer"
              onClick={onCustomClick}
            >
              Write Custom
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScenePlay;
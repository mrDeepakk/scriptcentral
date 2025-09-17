import React, { useState } from "react";
import SequenceForm from "./SequenceForm";
import Button from "./ui/Button";
import { Sparkle } from "lucide-react";

const CreateSequence = () => {
  const [isFormCompleted, setIsFormCompleted] = useState(true);

  return (
    <div>
      {!isFormCompleted ? (
        <div>
          <SequenceForm />
        </div>
      ) : (
        <div className="bg-white rounded-md shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h2>Create your First Scene</h2>
              <p>Create a new scene for your screenplay</p>
            </div>
            <button className="flex items-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-lg transition-all duration-200 ml-2 flex-shrink-0 cursor-pointer">
              <X size={18} className="mr-1" /> Cancel
            </button>
          </div>

          <div className="bg-red-50 rounded-md shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3>Create Scene with AI</h3>
                <p>
                  Based on your prevoius data given to AI. It will create the
                  next screne
                </p>
              </div>

              <Button className="bg-orange-500 hover:bg-orange-600">
                {" "}
                <Sparkle size={18} className="mr-3" /> AI Generate
              </Button>
            </div>
          </div>

          <div className="bg-red-50 rounded-md shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3>Create Custom Scene</h3>
                <p>
                  Write information about your own scene details, later can take
                  help of AI
                </p>
              </div>

              <Button className="bg-orange-500 hover:bg-orange-600">
                Write Custome
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateSequence;

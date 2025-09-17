import {
  Zap,
  Plus,
  Home,
  ChevronDown,
  LogOut,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const activeProjects = [
    { name: "The Writers", stage: "Draft" },
    { name: "The Writers", stage: "Draft" },
    { name: "The Writers", stage: "Draft" },
    { name: "The Writers", stage: "In Development" },
    { name: "The Writers", stage: "Draft" },
    { name: "The Writers", stage: "Draft" },
    { name: "The Writers", stage: "Draft" },
  ];

  const getStatusColor = (stage) => {
    switch (stage) {
      case "Draft":
        return "text-amber-600 bg-amber-100";
      case "In Development":
        return "text-blue-600 bg-blue-100";
      case "Completed":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div
      className={`fixed h-full ${
        collapsed ? "w-20" : "w-64"
      } bg-slate-50 shadow-md text-slate-800 p-4 flex flex-col border-r border-slate-200 transition-all duration-300`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 bg-white border border-slate-200 rounded-full p-1 shadow-sm hover:bg-slate-100 transition-colors"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {/* Logo Section */}
      <div className="flex items-center pb-5 space-x-3">
        <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg shadow-sm">
          <Zap className="text-white" size={24} />
        </div>
        {!collapsed && (
          <div>
            <h1 className="text-lg font-bold text-slate-800">Script Central</h1>
            <p className="text-sm font-medium text-slate-500">
              Your Creative Hub
            </p>
          </div>
        )}
      </div>

      {/* Main Actions */}
      <div className="mt-6 space-y-3">
        <button
          className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-md py-3 px-4 text-sm font-semibold text-white flex items-center justify-center transition-all duration-200 shadow-md shadow-blue-500/30 hover:shadow-blue-500/40 cursor-pointer"
          onClick={() => navigate("/project")}
        >
          <Plus size={18} className="mr-2" />
          {!collapsed && "New Project"}
        </button>

        <button
          className="w-full bg-white hover:bg-slate-100 rounded-md py-3 px-4 text-sm font-semibold text-slate-700 flex items-center justify-center transition-colors duration-200 border border-slate-200 shadow-sm cursor-pointer"
          onClick={() => navigate("/home")}
        >
          <Home size={18} className="mr-2 text-slate-600" />
          {!collapsed && "Projects Home"}
        </button>
      </div>

      {/* Active Projects Section */}
      {!collapsed && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="uppercase font-semibold text-slate-500 text-xs tracking-wider">
              Active Projects
            </h2>
            <ChevronDown size={16} className="text-slate-400" />
          </div>

          <div className="space-y-2 overflow-y-auto pr-2">
            {activeProjects.map((project, idx) => (
              <div
                key={idx}
                className="flex items-center p-2 rounded-md hover:bg-slate-100 transition-colors duration-150 cursor-pointer group"
              >
                <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-slate-800 truncate">
                    {project.name}
                  </h3>
                  <div className="flex items-center mt-1">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(
                        project.stage
                      )}`}
                    >
                      {project.stage.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Profile */}
      <div className="mt-auto pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white font-semibold shadow-sm">
              DK
            </div>
            {!collapsed && (
              <div className="ml-3">
                <h5 className="text-sm font-medium text-slate-800">
                  Deepak Kumar
                </h5>
                <p className="text-xs text-slate-500">example@gmail.com</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <div className="flex space-x-2">
              <button className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded hover:bg-slate-200">
                <Settings size={16} />
              </button>
              <button className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded hover:bg-slate-200">
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Help Section */}
      {!collapsed && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <button className="flex items-center text-slate-500 hover:text-slate-700 transition-colors text-sm w-full p-2 rounded-md hover:bg-slate-100">
            <HelpCircle size={16} className="mr-2" />
            Help & Support
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;

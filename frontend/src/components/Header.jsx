import { 
  ArrowDown, 
  Lightbulb, 
  Layout, 
  Users, 
  Map, 
  Eye, 
  FileText, 
  Heart 
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  
  const navigations = [
    {
      path: "#premise",
      icon: <Lightbulb size={18} />,
      name: "Premise",
    },
    {
      path: "#structure",
      icon: <Layout size={18} />,
      name: "Story Structure",
    },
    {
      path: "#characters",
      icon: <Users size={18} />,
      name: "Characters",
    },
    {
      path: "#scenes",
      icon: <Map size={18} />,
      name: "Scene Overview",
    },
    {
      path: "#master",
      icon: <Eye size={18} />,
      name: "Master View",
    },
    {
      path: "#script",
      icon: <FileText size={18} />,
      name: "Full Script",
    },
    {
      path: "#arc",
      icon: <Heart size={18} />,
      name: "Emotional Arc",
    },
  ];

  // Function to check if a nav item is active
  // Since paths are not implemented, we'll simulate the first item as active
  const isActive = (path) => {
    return location.hash === path || 
           (location.hash === "" && path === "#premise"); // Default to first item
  };

  return (
    <header className="bg-white h-20 shadow-sm border-b border-slate-200">
      <nav className="flex items-center justify-between px-6 h-full">
        <div className="flex items-center space-x-1">
          {navigations.map((nav, idx) => (
            <Link 
              key={idx} 
              to={nav.path}
              className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isActive(nav.path) 
                  ? "bg-orange-500 text-white shadow-sm" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <span className="mr-2">{nav.icon}</span> 
              {nav.name}
            </Link>
          ))}
        </div>

        <button className="flex items-center bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 shadow-sm cursor-pointer">
          <ArrowDown size={16} className="mr-2" />
          Click to show project header
        </button>
      </nav>
    </header>
  );
};

export default Header;
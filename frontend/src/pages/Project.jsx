import { ChevronDown, FileText, Filter, Grid, List, Plus, Search } from "lucide-react";
import {useState} from "react"
import ProjectForm from "../components/ProjectForm";

const Projects = () => {
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Enhanced sample projects data
  const projects = [
    {
      id: 1,
      title: 'The Midnight Heist',
      genre: 'Thriller',
      format: 'Feature Film',
      lastModified: '2 days ago',
      progress: 65,
      pages: 98,
      color: 'blue'
    },
    {
      id: 2,
      title: 'Summer of Love',
      genre: 'Romance',
      format: 'Short Film',
      lastModified: '1 week ago',
      progress: 30,
      pages: 15,
      color: 'pink'
    },
    {
      id: 3,
      title: 'Space Frontier',
      genre: 'Sci-Fi',
      format: 'TV Pilot',
      lastModified: '3 days ago',
      progress: 80,
      pages: 45,
      color: 'purple'
    },
    {
      id: 4,
      title: 'Whispers in the Dark',
      genre: 'Horror',
      format: 'Feature Film',
      lastModified: 'Just now',
      progress: 15,
      pages: 23,
      color: 'red'
    },
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.genre.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'feature' && project.format === 'Feature Film') ||
                         (filter === 'short' && project.format === 'Short Film') ||
                         (filter === 'tv' && project.format.includes('TV'));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="p-6">
        {/* Enhanced Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">My Projects</h1>
          <p className="text-slate-600 text-lg">Manage and organize your screenwriting projects</p>
        </div>

        {/* Enhanced Controls Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowProjectForm(true)}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-xl flex items-center transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus size={18} className="mr-2" />
                New Project
              </button>
              
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-all duration-200 w-64"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex bg-slate-100 rounded-xl p-1 shadow-sm">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-lg transition-all duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-white shadow-md text-blue-600 scale-105' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-lg transition-all duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-white shadow-md text-blue-600 scale-105' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <List size={18} />
                </button>
              </div>
              
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-slate-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <option value="recent">Recently updated</option>
                  <option value="az">A to Z</option>
                  <option value="za">Z to A</option>
                  <option value="progress">Progress</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400" />
              </div>
              
              <div className="relative">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="appearance-none bg-white border border-slate-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <option value="all">All projects</option>
                  <option value="feature">Feature Films</option>
                  <option value="short">Short Films</option>
                  <option value="tv">TV Series</option>
                </select>
                <Filter size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Projects Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100 transform hover:scale-105 group">
                <div className="p-6 border-b border-slate-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-${project.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                      <FileText className={`text-${project.color}-600`} size={26} />
                    </div>
                    <span className="text-xs font-semibold px-3 py-2 bg-slate-100 text-slate-600 rounded-full">
                      {project.format}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2 text-lg group-hover:text-blue-600 transition-colors duration-200">{project.title}</h3>
                  <p className="text-sm text-slate-500 font-medium">{project.genre}</p>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between text-sm text-slate-600 mb-3">
                    <span className="font-medium">Progress</span>
                    <span className="font-bold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3 mb-4">
                    <div 
                      className={`bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-700 shadow-sm`}
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-slate-400 font-medium">{project.lastModified}</p>
                    <p className="text-xs text-slate-500 font-semibold">{project.pages} pages</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
                <tr>
                  <th className="text-left py-6 px-8 text-slate-600 font-bold text-sm">Project</th>
                  <th className="text-left py-6 px-8 text-slate-600 font-bold text-sm">Genre</th>
                  <th className="text-left py-6 px-8 text-slate-600 font-bold text-sm">Format</th>
                  <th className="text-left py-6 px-8 text-slate-600 font-bold text-sm">Progress</th>
                  <th className="text-left py-6 px-8 text-slate-600 font-bold text-sm">Pages</th>
                  <th className="text-left py-6 px-8 text-slate-600 font-bold text-sm">Last Modified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-gradient-to-r hover:from-slate-50 hover:to-slate-100 cursor-pointer transition-all duration-200 group">
                    <td className="py-6 px-8">
                      <div className="flex items-center">
                        <div className={`w-12 h-12 rounded-2xl bg-${project.color}-100 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200`}>
                          <FileText className={`text-${project.color}-600`} size={20} />
                        </div>
                        <span className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-200">{project.title}</span>
                      </div>
                    </td>
                    <td className="py-6 px-8 text-slate-600 font-medium">{project.genre}</td>
                    <td className="py-6 px-8">
                      <span className="text-xs font-semibold px-3 py-2 bg-slate-100 text-slate-600 rounded-full">
                        {project.format}
                      </span>
                    </td>
                    <td className="py-6 px-8">
                      <div className="flex items-center">
                        <div className="w-32 bg-slate-200 rounded-full h-3 mr-3">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500 shadow-sm"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-slate-700 font-bold">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="py-6 px-8 text-sm text-slate-600 font-semibold">{project.pages}</td>
                    <td className="py-6 px-8 text-sm text-slate-500 font-medium">{project.lastModified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Enhanced Empty State */}
        {filteredProjects.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center border border-slate-100">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-6">
              <FileText className="text-slate-400" size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-700 mb-3">
              {searchQuery || filter !== 'all' ? 'No matching projects' : 'No projects yet'}
            </h3>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              {searchQuery || filter !== 'all' 
                ? 'Try adjusting your search or filter criteria' 
                : 'Get started by creating your first screenwriting project and bring your stories to life'}
            </p>
            <button
              onClick={() => setShowProjectForm(true)}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl inline-flex items-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <Plus size={20} className="mr-3" />
              Create Your First Project
            </button>
          </div>
        )}
      </div>

      {/* Enhanced Project Form Modal */}
      {showProjectForm && (
        <div className="fixed inset-0 bg-black/10 bg-opacity-10 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative h-[80vh] overflow-y-auto w-full max-w-4xl animate-slideIn">
            <ProjectForm handleClose={() => setShowProjectForm(false)}/>
          </div>
        </div>
      )}
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { 
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideIn {
          animation: slideIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Projects;
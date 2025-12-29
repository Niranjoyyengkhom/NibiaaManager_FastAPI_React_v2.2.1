import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Folder, Calendar, AlertCircle, CheckCircle, X } from 'lucide-react';

const ProjectManagement = () => {
  const { api, user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects/');
      setProjects(res.data);
    } catch (err) {
      console.error("Failed to fetch projects", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Project Management</h2>
      </div>

      {message.text && (
        <div className={`mb-6 p-4 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'} flex justify-between items-center`}>
          <div className="flex items-center">
            {message.type === 'success' ? <CheckCircle className="h-5 w-5 mr-2" /> : <AlertCircle className="h-5 w-5 mr-2" />}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage({ type: '', text: '' })} className="text-current hover:opacity-75">
            <X size={18} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-white overflow-hidden shadow rounded-lg border border-slate-200 hover:shadow-md transition-shadow flex flex-col h-full">
            <div className="px-4 py-5 sm:p-6 flex-1">
              <div className="flex items-center mb-2">
                <Folder className="h-5 w-5 text-primary mr-2" />
                <h3 className="text-lg font-medium leading-6 text-slate-900 truncate">{project.name}</h3>
              </div>
              <div className="mt-2 text-sm text-slate-500 space-y-2">
                <p><span className="font-medium text-slate-700">Status:</span> {project.status}</p>
                {project.customer_email && (
                    <p className="text-xs text-slate-400">Email: {project.customer_email}</p>
                )}
                <p className="line-clamp-3">{project.description}</p>
              </div>
              <div className="mt-5">
                <Link 
                  to={`/projects/${project.id}`} 
                  className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-inset ring-primary/40 hover:bg-primary/5"
                >
                  View Details
                </Link>
              </div>
            </div>
            <div className="bg-slate-50 px-4 py-4 sm:px-6 border-t border-slate-200">
              <div className="text-xs text-slate-500 flex items-center">
                <Calendar className="h-3 w-3 mr-1" />
                Created: {new Date(project.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
            <Folder className="mx-auto h-12 w-12 text-slate-400" />
            <h3 className="mt-2 text-sm font-semibold text-slate-900">No projects found</h3>
            <p className="mt-1 text-sm text-slate-500">Get started by creating a new project.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectManagement;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProjects, addProject, deleteProject, updateProject, getSkills, updateSkills, getExperience, updateExperience } from '../services/projectService';
import { Project, SkillCategory, Experience } from '../types';
import { ArrowLeftIcon, XIcon } from './Icons';

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<SkillCategory[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [activeTab, setActiveTab] = useState<'projects' | 'skills' | 'experience'>('projects');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingExpIndex, setEditingExpIndex] = useState<number | null>(null);
  
  // Form State
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: '',
    description: '',
    category: 'AI Automation',
    role: '',
    focus: '',
    technologies: [],
    imageUrl: 'https://picsum.photos/800/600',
  });
  const [techInput, setTechInput] = useState('');

  // Experience Form State
  const [newExperience, setNewExperience] = useState<Experience>({
    company: '',
    role: '',
    employmentType: 'Full-Time',
    duration: '',
    summary: '',
    description: [],
  });
  const [expDescInput, setExpDescInput] = useState('');

  // Skills State
  const [newSkillCategory, setNewSkillCategory] = useState('');
  const [newSkillName, setNewSkillName] = useState('');
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number>(0);

  // Simulate Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded for demo purposes
    if (password === 'admin123') {
      setIsAuthenticated(true);
      fetchData();
    } else {
      alert('Invalid password (Hint: admin123)');
    }
  };

  const fetchData = async () => {
    const projectsData = await getProjects();
    const skillsData = await getSkills();
    const experienceData = await getExperience();
    setProjects(projectsData);
    setSkills(skillsData);
    setExperience(experienceData);
  };

  const fetchProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      await deleteProject(id);
      fetchProjects();
    }
  };

  const handleEdit = (project: Project) => {
    setNewProject(project);
    setTechInput(project.technologies.join(', '));
    setEditingId(project.id);
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProject({ ...newProject, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setNewProject({ title: '', description: '', category: 'AI Automation', role: '', focus: '', imageUrl: 'https://picsum.photos/800/600', technologies: [] });
    setTechInput('');
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) return;

    const projectData = {
      ...newProject,
      technologies: techInput.split(',').map(t => t.trim()),
    };

    if (editingId) {
      await updateProject({ ...projectData, id: editingId } as Project);
    } else {
      await addProject(projectData as Omit<Project, 'id'>);
    }

    setIsModalOpen(false);
    fetchProjects();
    resetForm();
  };

  // Skills Management
  const handleAddCategory = async () => {
    if (!newSkillCategory) return;
    const updatedSkills = [...skills, { category: newSkillCategory, skills: [] }];
    setSkills(updatedSkills);
    await updateSkills(updatedSkills);
    setNewSkillCategory('');
  };

  const handleDeleteCategory = async (index: number) => {
    if (window.confirm('Delete this category and all its skills?')) {
      const updatedSkills = skills.filter((_, i) => i !== index);
      setSkills(updatedSkills);
      await updateSkills(updatedSkills);
    }
  };

  const handleAddSkill = async () => {
    if (!newSkillName) return;
    const updatedSkills = [...skills];
    updatedSkills[selectedCategoryIndex].skills.push({ name: newSkillName, proficiency: 0 });
    setSkills(updatedSkills);
    await updateSkills(updatedSkills);
    setNewSkillName('');
  };

  const handleDeleteSkill = async (catIndex: number, skillIndex: number) => {
    const updatedSkills = [...skills];
    updatedSkills[catIndex].skills = updatedSkills[catIndex].skills.filter((_, i) => i !== skillIndex);
    setSkills(updatedSkills);
    await updateSkills(updatedSkills);
  };

  // Experience Management
  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExperience.company || !newExperience.role) return;

    const experienceToSave = {
      ...newExperience,
      description: expDescInput.split('\n').filter(line => line.trim() !== ''),
    };

    let updatedExperience = [...experience];
    if (editingExpIndex !== null) {
      updatedExperience[editingExpIndex] = experienceToSave;
    } else {
      updatedExperience = [experienceToSave, ...experience];
    }

    setExperience(updatedExperience);
    await updateExperience(updatedExperience);
    setIsExpModalOpen(false);
    resetExpForm();
  };

  const handleDeleteExperience = async (index: number) => {
    if (window.confirm('Delete this experience entry?')) {
      const updatedExperience = experience.filter((_, i) => i !== index);
      setExperience(updatedExperience);
      await updateExperience(updatedExperience);
    }
  };

  const handleEditExperience = (exp: Experience, index: number) => {
    setNewExperience(exp);
    setExpDescInput(exp.description.join('\n'));
    setEditingExpIndex(index);
    setIsExpModalOpen(true);
  };

  const resetExpForm = () => {
    setNewExperience({ company: '', role: '', employmentType: 'Internship', duration: '', summary: '', description: [] });
    setExpDescInput('');
    setEditingExpIndex(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg px-5">
        <div className="app-card p-8 rounded-2xl w-full max-w-sm">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-mono text-primary-400 hover:text-white mb-6 transition-colors">
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
          <h2 className="text-2xl font-serif text-white mb-2">Admin Access</h2>
          <p className="text-xs text-dark-muted mb-6">Sign in to manage projects, skills, and experience.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white text-sm placeholder-gray-500 focus:border-primary-400/50 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full bg-white text-black font-semibold text-sm py-3 rounded-full hover:bg-primary-400 transition-colors">
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg p-6 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-300 hover:text-white hover:border-white/25 transition-colors" aria-label="Back to portfolio">
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
            <h1 className="text-2xl sm:text-3xl font-serif text-white">Dashboard</h1>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1">
            <button 
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${activeTab === 'projects' ? 'bg-primary-500 text-black font-medium' : 'text-gray-400 hover:text-white'}`}
            >
              Projects
            </button>
            <button 
              onClick={() => setActiveTab('skills')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${activeTab === 'skills' ? 'bg-primary-500 text-black font-medium' : 'text-gray-400 hover:text-white'}`}
            >
              Skills
            </button>
            <button 
              onClick={() => setActiveTab('experience')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${activeTab === 'experience' ? 'bg-primary-500 text-black font-medium' : 'text-gray-400 hover:text-white'}`}
            >
              Experience
            </button>
          </div>
        </div>

        {activeTab === 'projects' ? (
          <>
            <div className="flex justify-end mb-4">
              <button 
                onClick={() => {
                  resetForm();
                  setIsModalOpen(true);
                }}
                className="bg-primary-600 text-white px-6 py-2 rounded hover:bg-primary-700"
              >
                Add New Project
              </button>
            </div>
            <div className="bg-dark-card rounded-xl border border-gray-800 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-800 text-gray-400">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-800/50 text-gray-300">
                      <td className="p-4 font-medium text-white">{p.title}</td>
                      <td className="p-4">
                        <span className="px-2 py-1 text-xs rounded bg-gray-700 text-primary-300 border border-gray-600">
                          {p.category}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button 
                          onClick={() => handleEdit(p)}
                          className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(p.id)}
                          className="text-red-400 hover:text-red-300 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : activeTab === 'skills' ? (
          <div className="space-y-8">
            {/* Add Category */}
            <div className="bg-dark-card p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Add Skill Category</h3>
              <div className="flex gap-4">
                <input 
                  className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded text-white"
                  placeholder="New Category Name"
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                />
                <button 
                  onClick={handleAddCategory}
                  className="bg-primary-600 text-white px-6 py-2 rounded hover:bg-primary-700"
                >
                  Add Category
                </button>
              </div>
            </div>

            {/* Manage Skills */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skills.map((category, idx) => (
                <div key={idx} className="bg-dark-card p-6 rounded-xl border border-gray-800">
                  <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-700">
                    <h3 className="text-lg font-bold text-white">{category.category}</h3>
                    <button 
                      onClick={() => handleDeleteCategory(idx)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Delete Category
                    </button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {category.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="bg-gray-800 px-3 py-1 rounded-full flex items-center gap-2 border border-gray-700">
                        <span className="text-gray-300 text-sm">{skill.name}</span>
                        <button 
                          onClick={() => handleDeleteSkill(idx, sIdx)}
                          className="text-gray-500 hover:text-red-400"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-4">
                    <input 
                      className="flex-1 p-2 bg-gray-800 border border-gray-700 rounded text-white text-sm"
                      placeholder="Add skill..."
                      value={selectedCategoryIndex === idx ? newSkillName : ''}
                      onChange={(e) => {
                        setSelectedCategoryIndex(idx);
                        setNewSkillName(e.target.value);
                      }}
                    />
                    <button 
                      onClick={() => {
                        setSelectedCategoryIndex(idx);
                        handleAddSkill();
                      }}
                      className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600 text-sm"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-4">
              <button 
                onClick={() => {
                  resetExpForm();
                  setIsExpModalOpen(true);
                }}
                className="bg-primary-600 text-white px-6 py-2 rounded hover:bg-primary-700"
              >
                Add Experience
              </button>
            </div>
            <div className="bg-dark-card rounded-xl border border-gray-800 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-800 text-gray-400">
                  <tr>
                    <th className="p-4">Role</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Duration</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {experience.map((exp, idx) => (
                    <tr key={idx} className="hover:bg-gray-800/50 text-gray-300">
                      <td className="p-4 font-medium text-white">{exp.role}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 text-xs rounded border ${exp.employmentType === 'Full-Time' ? 'bg-primary-900/30 text-primary-300 border-primary-500/40' : 'bg-gray-700 text-gray-300 border-gray-600'}`}>
                          {exp.employmentType}
                        </span>
                      </td>
                      <td className="p-4">{exp.company}</td>
                      <td className="p-4 text-sm text-gray-400">{exp.duration}</td>
                      <td className="p-4 text-right space-x-2">
                        <button 
                          onClick={() => handleEditExperience(exp, idx)}
                          className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteExperience(idx)}
                          className="text-red-400 hover:text-red-300 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Add/Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-card p-8 rounded-xl w-full max-w-lg border border-gray-700 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <XIcon />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">{editingId ? 'Edit Project' : 'Add Project'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Project Title"
                required
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              />
              <select
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                value={newProject.category}
                onChange={(e) => setNewProject({ ...newProject, category: e.target.value as any })}
              >
                <option value="AI Automation">AI Automation</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Web Dev">Web Dev</option>
                <option value="Mobile">Mobile</option>
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                  placeholder="Role (e.g. Lead Developer)"
                  value={newProject.role || ''}
                  onChange={(e) => setNewProject({ ...newProject, role: e.target.value })}
                />
                <input
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                  placeholder="Focus (e.g. Backend, UI/UX)"
                  value={newProject.focus || ''}
                  onChange={(e) => setNewProject({ ...newProject, focus: e.target.value })}
                />
              </div>
              <textarea
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Description"
                rows={3}
                required
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              />
              <input
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Technologies (comma separated)"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
              />
              
              <div className="space-y-2">
                <label className="text-gray-400 text-sm">Project Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white text-sm"
                />
                <div className="text-center text-gray-500 text-xs">- OR -</div>
                <input
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                  placeholder="Image URL"
                  value={newProject.imageUrl}
                  onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })}
                />
                {newProject.imageUrl && (
                  <img src={newProject.imageUrl} alt="Preview" className="w-full h-32 object-cover rounded mt-2" />
                )}
              </div>

              <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded font-bold hover:bg-primary-700">
                {editingId ? 'Save Changes' : 'Save Project'}
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Add/Edit Experience Modal */}
      {isExpModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-card p-8 rounded-xl w-full max-w-lg border border-gray-700 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsExpModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <XIcon />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">{editingExpIndex !== null ? 'Edit Experience' : 'Add Experience'}</h2>
            <form onSubmit={handleSaveExperience} className="space-y-4">
              <input
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Role / Job Title"
                required
                value={newExperience.role}
                onChange={(e) => setNewExperience({ ...newExperience, role: e.target.value })}
              />
              <select
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                value={newExperience.employmentType}
                onChange={(e) => setNewExperience({ ...newExperience, employmentType: e.target.value as 'Full-Time' | 'Internship' })}
              >
                <option value="Full-Time">Full-Time Position</option>
                <option value="Internship">Internship</option>
              </select>
              <input
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Company Name"
                required
                value={newExperience.company}
                onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
              />
              <input
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Duration (e.g. April 2026 – December 2026)"
                required
                value={newExperience.duration}
                onChange={(e) => setNewExperience({ ...newExperience, duration: e.target.value })}
              />
              <textarea
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Short Summary (optional)"
                rows={2}
                value={newExperience.summary || ''}
                onChange={(e) => setNewExperience({ ...newExperience, summary: e.target.value })}
              />
              <textarea
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Description (One bullet point per line)"
                rows={5}
                required
                value={expDescInput}
                onChange={(e) => setExpDescInput(e.target.value)}
              />
              <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded font-bold hover:bg-primary-700">
                {editingExpIndex !== null ? 'Save Changes' : 'Add Experience'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
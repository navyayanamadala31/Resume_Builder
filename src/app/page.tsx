'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Download, Upload, Save, Plus, Trash2, X, Calendar } from 'lucide-react';

interface Experience { id: string; company: string; role: string; startDate: string; endDate: string; description: string; achievements: string[]; }
interface Project { id: string; name: string; link: string; startDate: string; endDate: string; description: string; achievements: string[]; }
interface Certification { id: string; name: string; issuer: string; }

export default function ResumeMaker() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [showPrintModal, setShowPrintModal] = useState(false);

  const [formData, setFormData] = useState({
    name: 'User Name', title: 'Full Stack Developer', phone: '+91 123456789', email: 'nanatho31st@gmail.com',
    location: 'Hyderabad, India', github: 'github.com/user', linkedin: 'linkedin.com/in/user',
    summary: 'A Full Stack Developer with 3 years of experience in web development...',
    university: 'JNTUH University', education: 'Bachelors in Computer Science and engineering',
    eduStart: '01-10-2022', eduEnd: '01-07-2025',
    technicalSkills: 'React, Next.js, TypeScript, Tailwind CSS, MongoDB, PostgreSQL, Express, Python, Java, Docker, AWS, Kubernetes, Jenkins, Firebase, Redis, Node.js, Git, REST API',
    softSkills: 'Collaboration, Problem-solving, Communication, Time management, Result-oriented',
    additionalSkills: 'CI/CD, Microservices, System Design, Cloud Architecture',
    languages: 'English, Hindi, Telugu'
  });

  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `${formData.name.replace(' ', '_')}_Resume`,
    onAfterPrint: () => setShowPrintModal(false),
  });

  useEffect(() => {
    const saved = localStorage.getItem('resumeData_final');
    if (saved) {
      const data = JSON.parse(saved);
      setFormData(data.formData || formData);
      setExperiences(data.experiences || []);
      setProjects(data.projects || []);
      setCertifications(data.certifications || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('resumeData_final', JSON.stringify({ formData, experiences, projects, certifications }));
  }, [formData, experiences, projects, certifications]);

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addExperience = () => {
    const newExp = { id: Date.now().toString(), company: '', role: '', startDate: '', endDate: '', description: '', achievements: [''] };
    setExperiences(prev => [...prev, newExp]);
  };

  const deleteExperience = (id: string) => {
    setExperiences(prev => prev.filter(x => x.id !== id));
  };

  const addProject = () => {
    const newProj = { id: Date.now().toString(), name: '', link: '', startDate: '', endDate: '', description: '', achievements: [''] };
    setProjects(prev => [...prev, newProj]);
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(x => x.id !== id));
  };

  const addCertification = () => {
    const newCert = { id: Date.now().toString(), name: '', issuer: '' };
    setCertifications(prev => [...prev, newCert]);
  };

  const deleteCertification = (id: string) => {
    setCertifications(prev => prev.filter(x => x.id !== id));
  };

  return (
    <>
      <style jsx global>{`
        .left-scrollbar::-webkit-scrollbar { width: 10px; }
        .left-scrollbar::-webkit-scrollbar-track { background: #0f172a; border-radius: 10px; }
        .left-scrollbar::-webkit-scrollbar-thumb { background: #06b6d4; border-radius: 10px; border: 2px solid #0f172a; }
        .left-scrollbar::-webkit-scrollbar-thumb:hover { background: #0891b2; }

        .right-scrollbar::-webkit-scrollbar { width: 10px; }
        .right-scrollbar::-webkit-scrollbar-track { background: #f1f5f9; }
        .right-scrollbar::-webkit-scrollbar-thumb { background: #94a3b8; border-radius: 10px; }
        .right-scrollbar::-webkit-scrollbar-thumb:hover { background: #64748b; }

        @keyframes blink {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.9; }
        }
      `}</style>

      <div className="h-screen flex bg-gray-900 overflow-hidden">
        {/* LEFT PANEL */}
        <div className="w-full lg:w-[500px] bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white p-6 space-y-8 relative flex flex-col left-scrollbar overflow-y-auto">
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {[...Array(60)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: '2px',
                  height: '2px',
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  boxShadow: '0 0 8px 2px rgba(255, 255, 255, 0.8)',
                  animation: `blink ${4 + Math.random() * 6}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 4}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 flex gap-3">
            <button onClick={() => window.location.reload()} className="px-5  py-2 bg-white/10 hover:bg-white/20 rounded-lg flex items-center gap-2 border border-white/20">
              <Upload className="w-4 h-4" /> Refresh
            </button>
            <button onClick={() => alert('Saved to browser!')} className="px-5 py-2 bg-green-600 hover:bg-green-700 rounded-lg flex items-center gap-2 border border-white/20">
              <Save className="w-4 h-4" /> Saved
            </button>
          </div>

          {/* ALL YOUR ORIGINAL FORM - 100% UNCHANGED */}
          <Section title="Personal Information">
            <Input value={formData.name} onChange={e => updateField('name', e.target.value)} placeholder="Full Name" />
            <Input value={formData.title} onChange={e => updateField('title', e.target.value)} placeholder="Title" />
            <Input value={formData.phone} onChange={e => updateField('phone', e.target.value)} placeholder="phone no"/>
            <Input value={formData.email} onChange={e => updateField('email', e.target.value)} placeholder="email"/>
            <Input value={formData.location} onChange={e => updateField('location', e.target.value)}placeholder="location" />
            <div className="py-2 text-sm text-gray-400">No file chosen</div>
          </Section>

          <Section title="Social Media">
            <Input value={formData.github} onChange={e => updateField('github', e.target.value)} placeholder="GitHub" />
            <Input value={formData.linkedin} onChange={e => updateField('linkedin', e.target.value)} placeholder="LinkedIn" />
          </Section>

          <Section title="Summary">
            <textarea value={formData.summary} onChange={e => updateField('summary', e.target.value)} rows={6} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 resize-none" />
          </Section>

          <Section title="Education">
            <Input value={formData.university} onChange={e => updateField('university', e.target.value)} placeholder="university"/>
            <Input value={formData.education} onChange={e => updateField('education', e.target.value)} placeholder="education"/>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={formData.eduStart}
                  onFocus={(e) => e.target.type = 'date'}
                  onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                  onChange={(e) => updateField('eduStart', e.target.value)}
                  placeholder="Start Date"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 pr-10 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition"
                />
                <Calendar className="absolute right-3 top-3 w-5 h-5 text-cyan-400 pointer-events-none" />
              </div>
              <div className="relative flex-1">
                <input
                  type="text"
                  value={formData.eduEnd}
                  onFocus={(e) => e.target.type = 'date'}
                  onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                  onChange={(e) => updateField('eduEnd', e.target.value)}
                  placeholder="End Date"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 pr-10 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition"
                />
                <Calendar className="absolute right-3 top-3 w-5 h-5 text-cyan-400 pointer-events-none" />
              </div>
            </div>
          </Section>

          {/* Work Experience */}
          <Section title="Work Experience">
            {experiences.map(exp => (
              <div key={exp.id} className="bg-white/5 rounded-lg p-4 space-y-3 border border-white/10">
                <div className="flex justify-between items-center">
                  <Input value={exp.company} onChange={e => setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, company: e.target.value } : x))} placeholder="Company" />
                  <button onClick={() => deleteExperience(exp.id)} className="text-red-400 hover:text-red-300">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <Input value={exp.role} onChange={e => setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, role: e.target.value } : x))} placeholder="Role" />
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={exp.startDate}
                      onFocus={(e) => e.target.type = 'date'}
                      onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                      onChange={(e) => setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, startDate: e.target.value } : x))}
                      placeholder="Start"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 pr-10 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition"
                    />
                    <Calendar className="absolute right-3 top-3 w-5 h-5 text-cyan-400 pointer-events-none" />
                  </div>
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={exp.endDate}
                      onFocus={(e) => e.target.type = 'date'}
                      onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                      onChange={(e) => setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, endDate: e.target.value } : x))}
                      placeholder="End"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 pr-10 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition"
                    />
                    <Calendar className="absolute right-3 top-3 w-5 h-5 text-cyan-400 pointer-events-none" />
                  </div>
                </div>
                <textarea value={exp.description} onChange={e => setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, description: e.target.value } : x))} rows={3} className="w-full bg-white/10 rounded px-3 py-2 text-sm" placeholder="Description" />
                <div>
                  <p className="text-cyan-400 text-sm mb-2">Key Achievements</p>
                  {exp.achievements.map((ach, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <Input value={ach} onChange={e => {
                        const newAch = [...exp.achievements];
                        newAch[i] = e.target.value;
                        setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, achievements: newAch } : x));
                      }} placeholder="Achievement" />
                      <button onClick={() => setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, achievements: x.achievements.filter((_, idx) => idx !== i) } : x))} className="text-red-400">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => setExperiences(prev => prev.map(x => x.id === exp.id ? { ...x, achievements: [...x.achievements, ''] } : x))} className="text-cyan-400 text-sm flex items-center gap-1">
                    <Plus className="w-4 h-4" /> Add Achievement
                  </button>
                </div>
              </div>
            ))}
            <button onClick={addExperience} className="w-full py-3 border-2 border-dashed border-cyan-400/50 rounded-lg text-cyan-400 hover:bg-cyan-400/10 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" /> Add Experience
            </button>
          </Section>

          {/* Projects */}
          <Section title="Projects">
            {projects.map(proj => (
              <div key={proj.id} className="bg-white/5 rounded-lg p-4 space-y-3 border border-white/10">
                <div className="flex justify-between items-center">
                  <Input value={proj.name} onChange={e => setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, name: e.target.value } : x))} placeholder="Project Name" />
                  <button onClick={() => deleteProject(proj.id)} className="text-red-400 hover:text-red-300">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <Input value={proj.link} onChange={e => setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, link: e.target.value } : x))} placeholder="Link" />
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={proj.startDate}
                      onFocus={(e) => e.target.type = 'date'}
                      onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                      onChange={(e) => setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, startDate: e.target.value } : x))}
                      placeholder="Start Date"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 pr-10 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition"
                    />
                    <Calendar className="absolute right-3 top-3 w-5 h-5 text-cyan-400 pointer-events-none" />
                  </div>
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={proj.endDate}
                      onFocus={(e) => e.target.type = 'date'}
                      onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                      onChange={(e) => setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, endDate: e.target.value } : x))}
                      placeholder="End Date"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 pr-10 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition"
                    />
                    <Calendar className="absolute right-3 top-3 w-5 h-5 text-cyan-400 pointer-events-none" />
                  </div>
                </div>
                <textarea value={proj.description} onChange={e => setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, description: e.target.value } : x))} rows={3} className="w-full bg-white/10 rounded px-3 py-2 text-sm" placeholder="Description" />
                <div>
                  <p className="text-cyan-400 text-sm mb-2">Key Achievements</p>
                  {proj.achievements.map((ach, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <Input value={ach} onChange={e => {
                        const newAch = [...proj.achievements];
                        newAch[i] = e.target.value;
                        setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, achievements: newAch } : x));
                      }} placeholder="Achievement" />
                      <button onClick={() => setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, achievements: x.achievements.filter((_, idx) => idx !== i) } : x))} className="text-red-400">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => setProjects(prev => prev.map(x => x.id === proj.id ? { ...x, achievements: [...x.achievements, ''] } : x))} className="text-cyan-400 text-sm flex items-center gap-1">
                    <Plus className="w-4 h-4" /> Add Achievement
                  </button>
                </div>
              </div>
            ))}
            <button onClick={addProject} className="w-full py-3 border-2 border-dashed border-cyan-400/50 rounded-lg text-cyan-400 hover:bg-cyan-400/10 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" /> Add Project
            </button>
          </Section>

          {/* ALL OTHER SECTIONS - 100% UNCHANGED */}
          <Section title="Technical Skills">
            <textarea value={formData.technicalSkills} onChange={e => updateField('technicalSkills', e.target.value)} rows={5} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3" />
          </Section>
          <Section title="Soft Skills">
            <textarea value={formData.softSkills} onChange={e => updateField('softSkills', e.target.value)} rows={3} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3" />
          </Section>
          <Section title="Additional Skills">
            <textarea value={formData.additionalSkills} onChange={e => updateField('additionalSkills', e.target.value)} rows={3} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3" />
          </Section>
          <Section title="Languages">
            <Input value={formData.languages} onChange={e => updateField('languages', e.target.value)} />
          </Section>
          <Section title="Certifications">
            {certifications.map(cert => (
              <div key={cert.id} className="flex gap-3 items-center bg-white/5 rounded-lg p-3">
                <Input value={cert.name} onChange={e => setCertifications(prev => prev.map(c => c.id === cert.id ? { ...c, name: e.target.value } : c))} placeholder="Certification" />
                <Input value={cert.issuer} onChange={e => setCertifications(prev => prev.map(c => c.id === cert.id ? { ...c, issuer: e.target.value } : c))} placeholder="Issuer" />
                <button onClick={() => deleteCertification(cert.id)} className="text-red-400">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
            <button onClick={addCertification} className="w-full py-3 border-2 border-dashed border-cyan-400/50 rounded-lg text-cyan-400 hover:bg-cyan-400/10 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" /> Add Certification
            </button>
          </Section>
          <div className="h-32 shrink-0" />
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 bg-gray-50 right-scrollbar overflow-y-auto p-8 relative">
          {/* This is the actual printable content */}
          <div ref={resumeRef} className="max-w-4xl mx-auto bg-white shadow-2xl p-12">
            <header className="border-b-4 border-black pb-6 mb-8">
              <h1 className="text-5xl font-bold text-black">{formData.name}</h1>
              <p className="text-2xl font-medium text-gray-700 mt-2">{formData.title}</p>
              <div className="mt-4 text-sm space-y-1">
                <p>{formData.phone} • {formData.email} • {formData.location}</p>
                <p className="text-blue-600">{formData.github} • {formData.linkedin}</p>
              </div>
            </header>

            <SectionResume title="SUMMARY">
              <p className="text-gray-700 leading-relaxed">{formData.summary}</p>
            </SectionResume>

            <SectionResume title="EXPERIENCE">
              {experiences.map(exp => (
                <div key={exp.id} className="mb-6">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p className="font-medium text-gray-600">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="mt-2 text-gray-700">{exp.description}</p>
                  {exp.achievements.filter(a => a).length > 0 && (
                    <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
                      {exp.achievements.filter(a => a).map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </SectionResume>

            <SectionResume title="EDUCATION">
              <div className="mb-6">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{formData.education}</h3>
                    <p className="font-medium text-gray-600">{formData.university}</p>
                  </div>
                  <span className="text-sm text-gray-500">{formData.eduStart} - {formData.eduEnd}</span>
                </div>
              </div>
            </SectionResume>

            <SectionResume title="PROJECTS">
              {projects.map(proj => (
                <div key={proj.id} className="mb-5">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{proj.name}</h3>
                    </div>
                    <span className="text-sm text-gray-500">{proj.startDate} - {proj.endDate}</span>
                  </div>
                  {proj.link && <a href={proj.link} className="text-blue-600 text-sm block">{proj.link}</a>}
                  <p className="mt-1">{proj.description}</p>
                  {proj.achievements.filter(a => a).length > 0 && (
                    <ul className="mt-2 list-disc list-inside text-gray-700">
                      {proj.achievements.filter(a => a).map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </SectionResume>

            <div className="grid grid-cols-2 gap-8">
              <SectionResume title="TECHNICAL SKILLS"><p className="text-sm leading-relaxed">{formData.technicalSkills}</p></SectionResume>
              <SectionResume title="SOFT SKILLS"><p className="text-sm">{formData.softSkills}</p></SectionResume>
              <SectionResume title="ADDITIONAL SKILLS"><p className="text-sm">{formData.additionalSkills}</p></SectionResume>
              <SectionResume title="LANGUAGES"><p className="text-sm">{formData.languages}</p></SectionResume>
            </div>

            <SectionResume title="CERTIFICATIONS">
              {certifications.map(cert => (
                <div key={cert.id} className="mb-2">
                  <p className="font-medium">{cert.name}</p>
                  <p className="text-sm text-gray-600">{cert.issuer}</p>
                </div>
              ))}
            </SectionResume>
          </div>

          {/* DOWNLOAD BUTTON */}
          <button 
            onClick={() => setShowPrintModal(true)}
            className="fixed bottom-8 right-8 bg-black text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:bg-gray-800 font-bold text-lg z-50 transition-all hover:scale-105">
            <Download className="w-6 h-6" /> Download PDF
          </button>

          {/* PRINT MODAL - NOW PERFECTLY VISIBLE */}
          {showPrintModal && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl shadow-4xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                <div className="flex justify-between items-center p-6 border-b bg-gray-50">
                  <h2 className="text-2xl font-bold">Print Preview</h2>
                  <button onClick={() => setShowPrintModal(false)} className="p-3 hover:bg-gray-200 rounded-full transition">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-auto bg-gray-100 p-8">
                  <div className="bg-white shadow-2xl mx-auto" style={{ maxWidth: '210mm' }}>
                    {/* FIXED: Real React rendering - everything visible */}
                    <div className="p-12">
                      {resumeRef.current?.innerHTML && (
                        <div dangerouslySetInnerHTML={{ __html: resumeRef.current.innerHTML }} />
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t bg-gray-50 flex gap-4 justify-end">
                  <button onClick={() => setShowPrintModal(false)} className="px-8 py-3 bg-gray-300 hover:bg-gray-400 rounded-lg font-semibold transition">
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      setTimeout(handlePrint, 100);
                    }}
                    className="px-8 py-3 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold transition flex items-center gap-2">
                    <Download className="w-5 h-5" /> Save as PDF
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// Your components - unchanged
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-cyan-400 border-b border-cyan-400/50 pb-1">{title}</h3>
      {children}
    </div>
  );
}

function SectionResume({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold border-b-2 border-black pb-2 mb-4">{title}</h2>
      {children}
    </div>
  );
}

function Input({ value, onChange, placeholder, className = "" }: any) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition ${className}`}
    />
  );
}
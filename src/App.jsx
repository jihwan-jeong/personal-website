import React, { useState } from 'react';
    import { 
      Github, 
      Mail, 
      ExternalLink, 
      GraduationCap, 
      MapPin, 
      Code, 
      User, 
      ChevronRight,
      FileText,
      Linkedin,
      Briefcase,
      Award
    } from 'lucide-react';
    
    // --- PLACEHOLDER IMAGES (Replace these imports with your local files later) ---
    // Example: import profilePic from './assets/avatar.jpg';
    
    const App = () => {
      const [activeTab, setActiveTab] = useState('research');
    
      const profile = {
        name: "Jihwan Jeong",
        title: "Research Scientist @ Google Research",
        bio: "I am a Research Scientist at Google Research specializing in Reinforcement Learning for Large Language Models. My current work focuses on LLM fine-tuning for personalization, multi-turn optimization, and enhancing reasoning capabilities through RL. I recently completed my PhD at the University of Toronto, where my research explored robust decision optimization and offline RL.",
        location: "Mountain View, CA / Seoul, Korea",
        email: "jihwanj@google.com",
        github: "https://github.com/jihwan-jeong",
        scholar: "https://scholar.google.com/citations?user=X6X7_2IAAAAJ",
        linkedin: "https://www.linkedin.com/in/jihwan-jeong/",
      };
    
      const careerPath = [
        { year: "2025 - Present", role: "Research Scientist", institution: "Google Research", icon: <Briefcase size={14}/> },
        { year: "2023 - 2024", role: "Student Researcher", institution: "Google Research", icon: <Code size={14}/> },
        { year: "2020 - 2024", role: "PhD in Industrial Engineering", institution: "University of Toronto", icon: <GraduationCap size={14}/> },
        { year: "2022 (Summer)", role: "Research Intern", institution: "LG AI Research", icon: <Briefcase size={14}/> },
        { year: "2013 - 2020", role: "BS & MS in Industrial Engineering", institution: "Yonsei University", icon: <GraduationCap size={14}/> },
      ];
    
      const publications = [
        {
          title: "CBOP: Constrained Bayesian Optimization with Post-processing",
          authors: "Jihwan Jeong, et al.",
          venue: "ICLR 2023",
          link: "https://openreview.net/forum?id=Yp_7_6Y-f5",
          tags: ["Bayesian Opt", "Constraints"],
          selected: true
        },
        {
          title: "ASER: Adaptive Sequential Experimentation with Rewards",
          authors: "Jihwan Jeong, et al.",
          venue: "ICML 2022",
          link: "https://proceedings.mlr.press/v162/jeong22a.html",
          tags: ["Sequential Design", "RL"],
          selected: true
        },
        {
          title: "Decentralized Learning in Partially Observable Environments",
          authors: "Jihwan Jeong, et al.",
          venue: "AAAI 2022",
          link: "https://ojs.aaai.org/index.php/AAAI/article/view/20658",
          tags: ["Multi-Agent", "POMDP"],
          selected: true
        },
        {
          title: "Robust Policy Optimization via Adversarial Training",
          authors: "Jihwan Jeong, et al.",
          venue: "IJCAI 2021",
          link: "#",
          tags: ["Robust RL", "Safety"],
          selected: false
        },
        {
          title: "Self-Supervised Representation Learning for Decision Making",
          authors: "Jihwan Jeong, et al.",
          venue: "CVPR Workshop 2021",
          link: "#",
          tags: ["Representation", "Vision"],
          selected: false
        }
      ];
    
      const highlights = [
        {
          title: "RL for LLM Reasoning",
          description: "Developing reinforcement learning algorithms that enable LLMs to perform multi-step reasoning and self-correction during inference.",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400&h=250",
          tag: "Current Focus"
        },
        {
          title: "Constrained Decision Optimization",
          description: "Proposed CBOP, a framework for handling complex safety constraints in Bayesian Optimization and RL environments.",
          image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=400&h=250",
          tag: "PhD Thesis"
        }
      ];
    
      return (
        <div className="min-h-screen bg-[#fafafa] text-[#2d3436] font-sans selection:bg-blue-100">
          {/* Navigation */}
          <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
              <span className="text-lg font-bold tracking-tight text-gray-900">{profile.name}</span>
              <div className="flex gap-8 text-sm font-medium text-gray-500">
                {['research', 'publications', 'personal'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`capitalize transition-all hover:text-blue-600 relative py-5 ${
                      activeTab === tab ? 'text-blue-600' : ''
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </nav>
    
          <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* SIDEBAR */}
            <aside className="lg:col-span-4 space-y-10">
              <div className="space-y-6">
                <div className="w-40 h-40 bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 p-1">
                  <div className="w-full h-full bg-blue-50 rounded-2xl flex items-center justify-center text-blue-300">
                    <User size={80} strokeWidth={1.5} />
                  </div>
                </div>
                <div className="space-y-2">
                  <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-tight">
                    {profile.name}
                  </h1>
                  <p className="text-blue-600 font-semibold text-lg flex items-center gap-2">
                    <Briefcase size={18} /> Research Scientist
                  </p>
                  <p className="text-gray-500 text-sm font-medium">Google Research</p>
                </div>
                <p className="text-gray-600 leading-relaxed text-[15px] bg-white p-4 rounded-xl border border-gray-50 shadow-sm">
                  {profile.bio}
                </p>
              </div>
    
              <div className="space-y-3 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <MapPin size={16} className="text-blue-500" /> {profile.location}
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-sm group cursor-pointer">
                  <Mail size={16} className="text-blue-500" /> 
                  <span className="group-hover:text-blue-600 transition-colors">{profile.email}</span>
                </div>
                <div className="flex gap-3 pt-4">
                  <a href={profile.github} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white rounded-xl border border-gray-100 hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm text-sm font-medium">
                    <Github size={16} /> GitHub
                  </a>
                  <a href={profile.scholar} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white rounded-xl border border-gray-100 hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm text-sm font-medium">
                    <GraduationCap size={16} /> Scholar
                  </a>
                </div>
                <a href={profile.linkedin} className="w-full flex items-center justify-center gap-2 py-2.5 bg-white rounded-xl border border-gray-100 hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm text-sm font-medium">
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
    
              <section className="pt-8">
                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-2">
                  <Award size={14} /> Career Journey
                </h2>
                <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-gray-200">
                  {careerPath.map((item, i) => (
                    <div key={i} className="pl-8 relative group">
                      <div className="absolute left-0 top-1.5 w-[24px] h-[24px] bg-white border border-gray-200 rounded-lg shadow-sm z-10 group-hover:border-blue-500 group-hover:text-blue-600 transition-all flex items-center justify-center text-gray-400">
                        {item.icon}
                      </div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-0.5 tracking-wider">{item.year}</p>
                      <p className="font-bold text-sm text-gray-800 leading-tight">{item.role}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.institution}</p>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
    
            {/* CONTENT AREA */}
            <section className="lg:col-span-8">
              {activeTab === 'research' && (
                <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <section>
                    <div className="flex items-center justify-between mb-8">
                       <h2 className="text-2xl font-bold flex items-center gap-3">
                        <div className="w-1.5 h-8 bg-blue-600 rounded-full" />
                        Research Highlights
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {highlights.map((h, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                          <div className="h-48 bg-gray-100 overflow-hidden relative">
                            <img src={h.image} alt={h.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            <span className="absolute top-4 left-4 text-[10px] font-bold bg-white/90 backdrop-blur-sm text-blue-600 px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                              {h.tag}
                            </span>
                          </div>
                          <div className="p-6">
                            <h3 className="font-bold text-lg mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">{h.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed font-medium">{h.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
    
                  <section>
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <div className="w-1.5 h-8 bg-blue-600 rounded-full" />
                      Interests
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        "Reinforcement Learning for LLMs",
                        "Personalized AI Agents",
                        "Robust Decision Optimization",
                        "Multi-turn Dialogue Optimization",
                        "Offline RL & Sim-to-Real",
                        "LLM Reasoning Capabilities"
                      ].map((interest, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-blue-100 hover:bg-blue-50/30 transition-all cursor-default group">
                          <div className="w-2 h-2 rounded-full bg-blue-400 group-hover:scale-125 transition-transform" />
                          <span className="text-sm font-semibold text-gray-700">{interest}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
    
              {activeTab === 'publications' && (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <section>
                    <h2 className="text-2xl font-bold mb-8 text-gray-900 flex items-center gap-3">
                      <div className="w-1.5 h-8 bg-blue-600 rounded-full" />
                      Selected Work
                    </h2>
                    <div className="space-y-6">
                      {publications.filter(p => p.selected).map((pub, i) => (
                        <div key={i} className="group bg-white p-8 rounded-3xl border border-gray-100 hover:border-blue-100 hover:shadow-xl transition-all flex flex-col md:flex-row gap-8 items-start relative">
                          <div className="hidden md:flex flex-col items-center gap-2 opacity-10 group-hover:opacity-30 transition-opacity">
                             <FileText size={48} />
                             <span className="text-xs font-bold uppercase tracking-tighter">PAPER</span>
                          </div>
                          <div className="flex-1 space-y-4">
                            <div className="flex flex-wrap gap-2">
                              {pub.tags.map(tag => (
                                <span key={tag} className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-tight">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <h3 className="font-extrabold text-xl leading-snug text-gray-900 group-hover:text-blue-600 transition-colors">
                              {pub.title}
                            </h3>
                            <p className="text-[15px] text-gray-500 font-medium">{pub.authors}</p>
                            <div className="flex items-center gap-4 pt-2">
                              <span className="text-sm font-bold text-gray-900 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                                {pub.venue}
                              </span>
                              <a href={pub.link} className="flex items-center gap-1.5 text-blue-600 font-bold text-sm hover:underline decoration-2 underline-offset-4">
                                 View Publication <ExternalLink size={14} />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
    
                  <section>
                    <h2 className="text-xl font-bold mb-6 text-gray-400 flex items-center gap-3 mt-12">
                      <div className="w-1 h-6 bg-gray-200 rounded-full" />
                      Full Archive
                    </h2>
                    <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50 overflow-hidden shadow-sm">
                      {publications.filter(p => !p.selected).map((pub, i) => (
                        <div key={i} className="flex justify-between items-center p-6 hover:bg-gray-50/50 group transition-colors">
                          <div className="space-y-1">
                            <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{pub.title}</h4>
                            <p className="text-xs font-semibold text-gray-400 flex items-center gap-2">
                              {pub.venue} <span className="opacity-30">•</span> {pub.tags[0]}
                            </p>
                          </div>
                          <a href={pub.link} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                            <ChevronRight size={20} />
                          </a>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
    
              {activeTab === 'personal' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <div className="w-1.5 h-8 bg-blue-600 rounded-full" />
                    Beyond the Lab
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                        <MapPin size={24} />
                      </div>
                      <h3 className="font-bold text-lg">Travel & Perspective</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        I believe that experiencing different cultures and environments is essential for creative research. 
                        I've particularly enjoyed my time in Toronto and the Bay Area, and I love exploring local food scenes and landscapes.
                      </p>
                    </div>
                    <div className="bg-gray-900 p-8 rounded-3xl border border-gray-100 shadow-xl space-y-4 text-white">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400">
                        <Award size={24} />
                      </div>
                      <h3 className="font-bold text-lg">Continuous Growth</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Outside of AI, I am passionate about photography and learning about the history of technology. 
                        Finding patterns in different fields often helps me think differently about RL problems.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </main>
    
          <footer className="max-w-6xl mx-auto px-6 py-20 border-t border-gray-100 mt-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-400 text-sm font-medium">
                &copy; {new Date().getFullYear()} {profile.name}. 
                <span className="ml-2 px-2 py-1 bg-gray-100 rounded text-[10px] uppercase font-bold tracking-tighter">Research Scientist @ Google</span>
              </p>
              <div className="flex gap-6 text-gray-400 text-sm font-medium">
                <a href="#" className="hover:text-blue-600 transition-colors">Twitter</a>
                <a href="#" className="hover:text-blue-600 transition-colors">GitHub</a>
                <a href="#" className="hover:text-blue-600 transition-colors">CV (PDF)</a>
              </div>
            </div>
          </footer>
        </div>
      );
    };
    
    export default App;

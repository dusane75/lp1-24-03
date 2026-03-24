
import React, { useState, useEffect } from 'react';
import { ViewState, Solution, User, UserRole } from './types';
import { MOCK_USERS, MOCK_GIGS, MOCK_SOLUTIONS } from './constants';
import { Navbar } from './components/Navbar';
import { GigCard } from './components/GigCard';
import { SolutionCard } from './components/SolutionCard';
import { Home } from './pages/Home';
import { Leaderboard } from './pages/Leaderboard';
import { Learn } from './pages/Learn';
import { Discuss } from './pages/Discuss';
import { ChatBot } from './components/ChatBot';
import { Auth } from './components/Auth';
import { auth } from './services/firebase';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { Search, Filter, BookOpen, Video, Code, PlusCircle, IndianRupee, ShoppingCart, Trash2, ArrowLeft, CheckCircle, PackagePlus, Briefcase, Zap, Target, Users, Layout, FileText, CheckSquare, Sparkles, Cpu, Database, Server, Link, Wrench, Bold, Italic, List, X, AlignLeft } from 'lucide-react';

// Predefined AI Skills List
const COMMON_AI_SKILLS = [
  "Python", "TensorFlow", "PyTorch", "OpenAI API", "LangChain", 
  "Computer Vision", "NLP", "RAG (Retrieval-Augmented Generation)", 
  "React", "Node.js", "Prompt Engineering", "Fine-tuning", 
  "AWS Bedrock", "Azure OpenAI", "Google Gemini API", "Docker", 
  "Hugging Face", "Stable Diffusion", "Midjourney", "Voice AI"
];

// Main Application
export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  
  // User & Auth State
  const [allUsers, setAllUsers] = useState<User[]>(MOCK_USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Marketplace State
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'POPULAR' | 'RATING' | 'PRICE_ASC' | 'PRICE_DESC'>('POPULAR');
  
  // Cart State
  const [cart, setCart] = useState<Solution[]>([]);

  // Post Gig State
  const [postDescription, setPostDescription] = useState('');
  const [postSkills, setPostSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [showSkillDropdown, setShowSkillDropdown] = useState(false);

  // Profile Viewing State
  const [viewingProfile, setViewingProfile] = useState<User | null>(null);

  // Sync theme with HTML element
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Map Firebase user to App User
        const mappedUser: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          handle: `@${(firebaseUser.email?.split('@')[0] || 'user').toLowerCase()}`,
          role: UserRole.FREELANCER, // Default role
          avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firebaseUser.displayName || 'User')}&background=random&color=fff`,
          skills: ['General AI'], // Default placeholder
          niche: 'General AI', // Default placeholder
          rating: 5.0, // New users start fresh
          completedJobs: 0,
          bio: 'I am an AI enthusiast ready to build solutions.',
          connectedClients: 0,
          badge: 'Rising Star'
        };
        setCurrentUser(mappedUser);
      } else {
        setCurrentUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Auth Handlers
  const handleLogin = (user: User) => {
    // Current user is updated via onAuthStateChanged
    // We just handle the view transition here
    setCurrentView('PROFILE');
  };

  const handleSignup = (newUser: User) => {
     // Current user is updated via onAuthStateChanged
     // We handle view transition and local list update (for leaderboard mock)
    setAllUsers([...allUsers, newUser]);
    setCurrentView('PROFILE');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCart([]); // Clear cart on logout
      setCurrentView('HOME');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  // Cart Functions
  const addToCart = (solution: Solution) => {
    if (!cart.find(item => item.id === solution.id)) {
      setCart([...cart, solution]);
    }
  };

  const removeFromCart = (solutionId: string) => {
    setCart(cart.filter(item => item.id !== solutionId));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Post Gig Helper Functions
  const handleAddSkill = (skill: string) => {
    if (!postSkills.includes(skill)) {
      setPostSkills([...postSkills, skill]);
    }
    setSkillInput('');
    setShowSkillDropdown(false);
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setPostSkills(postSkills.filter(skill => skill !== skillToRemove));
  };

  const insertMarkdown = (syntax: string) => {
    setPostDescription(prev => prev + syntax);
  };

  // Profile Navigation
  const handleViewProfile = (user: User) => {
    setViewingProfile(user);
    setCurrentView('PROFILE');
  };

  // Helper to render content based on current view
  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return <Home onChangeView={setCurrentView} />;
      
      case 'AUTH':
        return <Auth onLogin={handleLogin} onSignup={handleSignup} existingUsers={allUsers} />;

      case 'GIGS':
        return (
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            
            {/* Top Guidance Section - Find vs Post */}
            <div className="mb-10 grid gap-6 lg:grid-cols-12">
              
              {/* Find a Gig Guidance (Main Focus) */}
              <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#191919]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg dark:bg-indigo-900/20 dark:text-indigo-400">
                    <Target size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Find a Gig</h2>
                    <p className="text-xs text-slate-500">Tailor your feed to your expertise.</p>
                  </div>
                </div>

                <div className="mt-4">
                   <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">Your Niche / Interests</label>
                   <div className="relative">
                     <input 
                       type="text" 
                       placeholder="e.g. Chatbots, Computer Vision, Fintech AI..." 
                       className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white"
                     />
                     <Zap size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                   </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between">
                   <p className="text-xs text-slate-400">We'll show you gigs matching these interests first.</p>
                   <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
                     Update Feed
                   </button>
                </div>
              </div>

              {/* Post a Gig CTA */}
              <div className="lg:col-span-4 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm dark:border-slate-700 dark:bg-[#202020]">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase size={20} className="text-indigo-400" />
                    <h2 className="text-lg font-bold">Hiring?</h2>
                  </div>
                  <p className="text-sm text-slate-300 mb-4">Post a project to reach 300+ verified AI experts instantly.</p>
                </div>
                <button 
                  onClick={() => setCurrentView('POST')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  Post a Gig <ArrowLeft className="rotate-180" size={16} />
                </button>
              </div>

            </div>

            <div className="flex items-center justify-between mb-6">
               <h3 className="text-xl font-bold text-slate-900 dark:text-white">Active Gigs</h3>
               <div className="flex gap-2">
                 <select className="h-9 rounded border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#202020] dark:text-white focus:outline-none">
                    <option>Most Relevant</option>
                    <option>Newest</option>
                    <option>Budget: High to Low</option>
                 </select>
               </div>
            </div>

            <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-1">
              {MOCK_GIGS.map(gig => (
                <GigCard key={gig.id} gig={gig} currentUser={currentUser} />
              ))}
            </div>
          </div>
        );

      case 'POST':
        const filteredSkills = COMMON_AI_SKILLS.filter(skill => 
          skill.toLowerCase().includes(skillInput.toLowerCase()) && !postSkills.includes(skill)
        );

        return (
          <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
            <button 
              onClick={() => setCurrentView('GIGS')}
              className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeft size={16} /> Back to Gigs
            </button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Post an AI Challenge</h1>
              <p className="mt-2 text-slate-500 dark:text-slate-400">Define your problem, set a budget, and let experts engineer the solution.</p>
            </div>
            
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#191919]">
              {/* Progress Bar (Mock) */}
              <div className="flex border-b border-slate-200 dark:border-slate-800">
                <div className="flex-1 border-b-2 border-indigo-600 py-3 text-center text-xs font-semibold text-indigo-600 dark:text-indigo-400">1. Scope</div>
                <div className="flex-1 py-3 text-center text-xs font-medium text-slate-500">2. Technical Specs</div>
                <div className="flex-1 py-3 text-center text-xs font-medium text-slate-500">3. Offer</div>
              </div>

              <div className="p-8 space-y-8">
                <div>
                   <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white mb-4">
                     <Layout size={18} className="text-slate-400" /> Project Scope
                   </h3>
                   <div className="grid gap-6">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Project Title</label>
                        <input type="text" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white" placeholder="e.g. Fine-tune Llama 3 for Legal Document Analysis" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Solution Category</label>
                           <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white">
                             <option>Generative AI & LLMs</option>
                             <option>Computer Vision</option>
                             <option>Voice AI & Audio</option>
                             <option>Predictive Analytics</option>
                             <option>Data Engineering / RAG</option>
                             <option>Consultation & Strategy</option>
                           </select>
                        </div>
                         <div>
                           <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Work Arrangement</label>
                           <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white">
                             <option>Freelance Contract</option>
                             <option>Agency Hire</option>
                             <option>Consultation</option>
                           </select>
                        </div>
                      </div>
                   </div>
                </div>

                <hr className="border-slate-100 dark:border-slate-800" />

                <div>
                   <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white mb-4">
                     <Cpu size={18} className="text-slate-400" /> Technical Requirements
                   </h3>
                   <div className="space-y-6">
                      <div>
                         <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Problem Statement & Deliverables</label>
                         <div className="overflow-hidden rounded-lg border border-slate-300 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 dark:border-slate-700 dark:bg-[#202020]">
                            <div className="flex items-center gap-1 border-b border-slate-200 bg-slate-50 p-2 dark:border-slate-700 dark:bg-[#252525]">
                              <button onClick={() => insertMarkdown('**bold** ')} className="rounded p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-[#303030]" title="Bold"><Bold size={16}/></button>
                              <button onClick={() => insertMarkdown('_italic_ ')} className="rounded p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-[#303030]" title="Italic"><Italic size={16}/></button>
                              <button onClick={() => insertMarkdown('\n- ')} className="rounded p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-[#303030]" title="List"><List size={16}/></button>
                              <div className="mx-1 h-4 w-px bg-slate-300 dark:bg-slate-600"></div>
                              <button onClick={() => insertMarkdown('`code` ')} className="rounded p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-[#303030]" title="Code"><Code size={16}/></button>
                            </div>
                            <textarea 
                              value={postDescription}
                              onChange={(e) => setPostDescription(e.target.value)}
                              rows={8} 
                              className="w-full resize-y bg-white p-3 text-sm focus:outline-none dark:bg-[#202020] dark:text-white" 
                              placeholder="Describe requirements..."
                            ></textarea>
                         </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                           <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Data Readiness</label>
                           <div className="relative">
                             <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white appearance-none">
                               <option>We have clean, labeled data</option>
                               <option>We have raw data (needs cleaning)</option>
                               <option>We need synthetic data generation</option>
                               <option>No data / Not applicable</option>
                             </select>
                             <Database size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                           </div>
                        </div>
                        
                        <div>
                           <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Skills Required</label>
                           <div className="relative">
                             <div className="flex flex-wrap gap-2 rounded-lg border border-slate-300 bg-white p-2 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 dark:border-slate-700 dark:bg-[#202020]">
                                {postSkills.map(skill => (
                                  <span key={skill} className="flex items-center gap-1 rounded bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                                    {skill}
                                    <button onClick={() => handleRemoveSkill(skill)} className="text-indigo-500 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-white">
                                      <X size={12} />
                                    </button>
                                  </span>
                                ))}
                                <input 
                                  type="text" 
                                  value={skillInput}
                                  onChange={(e) => {
                                    setSkillInput(e.target.value);
                                    setShowSkillDropdown(true);
                                  }}
                                  onFocus={() => setShowSkillDropdown(true)}
                                  className="flex-1 bg-transparent text-sm focus:outline-none dark:text-white min-w-[100px]" 
                                  placeholder={postSkills.length === 0 ? "Select skills..." : ""}
                                />
                             </div>
                             
                             {showSkillDropdown && (skillInput || filteredSkills.length > 0) && (
                               <div className="absolute z-10 mt-1 w-full max-h-48 overflow-auto rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-[#252525]">
                                 {filteredSkills.map(skill => (
                                   <button 
                                     key={skill}
                                     onClick={() => handleAddSkill(skill)}
                                     className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#303030]"
                                   >
                                     {skill}
                                   </button>
                                 ))}
                               </div>
                             )}
                             {showSkillDropdown && (
                               <div className="fixed inset-0 z-0 cursor-default" onClick={() => setShowSkillDropdown(false)}></div>
                             )}
                           </div>
                        </div>
                      </div>

                      <div>
                         <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Success Criteria (KPIs)</label>
                         <div className="relative">
                             <input type="text" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white" placeholder="e.g. Model accuracy > 95%, Inference latency < 200ms" />
                             <Target size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          </div>
                      </div>
                   </div>
                </div>

                <hr className="border-slate-100 dark:border-slate-800" />

                <div>
                   <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white mb-4">
                     <IndianRupee size={18} className="text-slate-400" /> Offer & Timeline
                   </h3>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Budget (₹)</label>
                        <input type="number" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white" placeholder="50000" />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Deadline</label>
                        <input type="date" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white" />
                      </div>
                   </div>
                </div>

                <div className="flex justify-end gap-4 pt-4">
                   <button 
                     onClick={() => setCurrentView('GIGS')}
                     className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                   >
                     Cancel
                   </button>
                   <button 
                    onClick={() => {
                      if (!currentUser) {
                         alert("Please sign in to publish a gig.");
                         setCurrentView('AUTH');
                         return;
                      }
                      alert('Gig posted successfully!');
                      setCurrentView('GIGS');
                    }}
                    className="flex items-center gap-2 rounded-lg bg-slate-900 px-8 py-2.5 text-sm font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                   >
                     Publish Challenge
                   </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'SELL':
        return (
          <div className="mx-auto max-w-2xl px-4 py-12">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Sell a Solution</h1>
              <p className="mt-2 text-slate-500 dark:text-slate-400">List your AI bot, prompt, or agent for others to buy.</p>
            </div>
            
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#191919]">
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Solution Title</label>
                  <input type="text" className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white" placeholder="e.g. Real Estate Lead Qualifier Bot" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Category</label>
                  <select className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white">
                    <option>Customer Support</option>
                    <option>Sales & Leads</option>
                    <option>Marketing</option>
                    <option>HR & Recruiting</option>
                    <option>Finance & Legal</option>
                    <option>Education</option>
                    <option>Tech & Dev</option>
                    <option>Creative</option>
                    <option>Voice/Audio</option>
                    <option>Personal Assistant</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Description</label>
                  <textarea rows={4} className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white" placeholder="What does your solution do? Who is it for?"></textarea>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Price (₹)</label>
                  <input type="number" className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white" placeholder="4999" />
                </div>
                
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-[#202020]">
                  <PackagePlus className="mx-auto mb-2 text-slate-400" size={24} />
                  <p className="text-sm text-slate-600 dark:text-slate-400">Upload your solution files or provide a GitHub/Demo link</p>
                  <button className="mt-2 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">Browse Files</button>
                </div>

                <button 
                  onClick={() => {
                    if (!currentUser) {
                        alert("Please sign in to list a solution.");
                        setCurrentView('AUTH');
                        return;
                    }
                    alert('Solution listed successfully!');
                    setCurrentView('SOLUTIONS');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                >
                  <PackagePlus size={18} /> List for Sale
                </button>
              </div>
            </div>
          </div>
        );

      case 'SOLUTIONS':
        // Filter Logic
        let filteredSolutions = MOCK_SOLUTIONS.filter(s => {
          const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
          const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                               s.description.toLowerCase().includes(searchQuery.toLowerCase());
          return matchesCategory && matchesSearch;
        });

        // Sort Logic
        filteredSolutions = filteredSolutions.sort((a, b) => {
          switch (sortBy) {
            case 'RATING': return b.rating - a.rating;
            case 'PRICE_ASC': return a.price - b.price;
            case 'PRICE_DESC': return b.price - a.price;
            case 'POPULAR': default: return b.sales - a.sales;
          }
        });

        const categories = ['All', ...Array.from(new Set(MOCK_SOLUTIONS.map(s => s.category)))];

        return (
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Marketplace</h1>
                <p className="mt-2 text-slate-500 dark:text-slate-400">Discover and buy ready-made AI solutions.</p>
              </div>
              <button 
                onClick={() => setCurrentView('SELL')}
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700"
              >
                <PackagePlus size={16} /> Sell a Solution
              </button>
            </div>

            {/* Controls Bar */}
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#191919] lg:flex-row lg:items-center lg:justify-between">
              
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for bots, agents, or prompts..." 
                  className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-white"
                />
              </div>

              {/* Sort & Category Filter Mobile */}
              <div className="flex gap-4">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-slate-300"
                >
                  <option value="POPULAR">Best Selling</option>
                  <option value="RATING">Highest Rated</option>
                  <option value="PRICE_ASC">Price: Low to High</option>
                  <option value="PRICE_DESC">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Category Pills */}
            <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors border ${
                    selectedCategory === category
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#191919] dark:text-slate-400 dark:hover:bg-[#2F2F2F]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSolutions.map(solution => (
                <SolutionCard 
                  key={solution.id} 
                  solution={solution} 
                  onAddToCart={addToCart} 
                  onViewProfile={handleViewProfile}
                />
              ))}
            </div>
            
            {filteredSolutions.length === 0 && (
              <div className="py-20 text-center text-slate-500 dark:text-slate-400">
                No solutions found matching your criteria.
              </div>
            )}
          </div>
        );

      case 'CART':
        return (
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Your Cart</h1>
            
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 py-20 text-center dark:border-slate-700 dark:bg-[#191919]">
                <ShoppingCart className="mb-4 text-slate-400" size={48} />
                <h3 className="text-lg font-medium text-slate-900 dark:text-white">Your cart is empty</h3>
                <p className="mt-1 text-slate-500 dark:text-slate-400">Looks like you haven't added any solutions yet.</p>
                <button 
                  onClick={() => setCurrentView('SOLUTIONS')}
                  className="mt-6 rounded bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  Browse Marketplace
                </button>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#191919]">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#202020]">
                        <PackagePlus className="text-slate-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{item.category}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center justify-end">
                           <IndianRupee size={14} /> {item.price.toLocaleString('en-IN')}
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="mt-2 text-xs text-red-500 hover:text-red-600 flex items-center gap-1 justify-end ml-auto"
                        >
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="lg:col-span-1">
                   <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#191919]">
                      <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Order Summary</h3>
                      <div className="mb-2 flex justify-between text-sm text-slate-600 dark:text-slate-400">
                         <span>Subtotal</span>
                         <span className="flex items-center"><IndianRupee size={12} /> {cartTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="mb-4 flex justify-between text-sm text-slate-600 dark:text-slate-400">
                         <span>Taxes (18% GST)</span>
                         <span className="flex items-center"><IndianRupee size={12} /> {(cartTotal * 0.18).toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                      </div>
                      <div className="mb-6 border-t border-slate-200 pt-4 dark:border-slate-700">
                         <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white">
                            <span>Total</span>
                            <span className="flex items-center"><IndianRupee size={16} /> {(cartTotal * 1.18).toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                         </div>
                      </div>
                      <button 
                        onClick={() => {
                          if (!currentUser) {
                             setCurrentView('AUTH');
                             return;
                          }
                          alert('Proceeding to payment gateway...');
                          clearCart();
                        }}
                        className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-bold text-white hover:bg-indigo-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                      >
                        Checkout
                      </button>
                   </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'DISCUSS':
        return <Discuss currentUser={currentUser} onViewAuth={() => setCurrentView('AUTH')} />;

      case 'LEADERBOARD':
        return <Leaderboard isDarkMode={isDarkMode} />;

      case 'PROFILE':
        const profileUser = viewingProfile || currentUser;
        
        if (!profileUser) return <Auth onLogin={handleLogin} onSignup={handleSignup} existingUsers={allUsers} />;

        return (
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <button 
              onClick={() => setCurrentView('HOME')}
              className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeft size={16} /> Back
            </button>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#191919]">
              {/* Cover Image Mock */}
              <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
              
              <div className="px-8 pb-8">
                <div className="relative -mt-12 mb-6 flex items-end justify-between">
                  <div className="flex items-end gap-6">
                    <img 
                      src={profileUser.avatar} 
                      alt={profileUser.name} 
                      className="h-32 w-32 rounded-xl border-4 border-white bg-white object-cover shadow-sm dark:border-[#191919] dark:bg-[#191919]"
                    />
                    <div className="mb-2">
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{profileUser.name}</h1>
                      <p className="text-slate-500 dark:text-slate-400">{profileUser.handle}</p>
                    </div>
                  </div>
                  <div className="mb-2 hidden sm:block">
                     <button className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                       Contact
                     </button>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                     <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">About</h3>
                     <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400 whitespace-pre-wrap break-words">
                       {profileUser.bio}
                     </p>
                     
                     <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">Skills</h3>
                     <div className="flex flex-wrap gap-2 mb-6">
                       {profileUser.skills.map(skill => (
                         <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-[#202020] dark:text-slate-300">
                           {skill}
                         </span>
                       ))}
                       {profileUser.skills.length === 0 && <span className="text-sm text-slate-500 italic">No skills added yet.</span>}
                     </div>

                     {/* Premium Tools Section */}
                     <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">Premium Tools Stack</h3>
                     <div className="flex flex-wrap gap-3">
                        {profileUser.tools?.map(tool => (
                            <div key={tool} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-800 dark:bg-[#202020] dark:text-slate-300">
                                <Wrench size={14} className="text-indigo-500" />
                                {tool}
                            </div>
                        ))}
                        {(!profileUser.tools || profileUser.tools.length === 0) && <p className="text-sm text-slate-500 italic">No tools listed.</p>}
                     </div>
                  </div>

                  <div className="lg:col-span-1">
                     <div className="rounded-xl bg-slate-50 p-6 dark:bg-[#202020]">
                        <div className="space-y-4">
                           <div className="flex items-center justify-between">
                              <span className="text-sm text-slate-500 dark:text-slate-400">Clients Connected</span>
                              <span className="font-bold text-slate-900 dark:text-white flex items-center">
                                 <Users size={14} className="mr-1 text-indigo-500" />
                                 {profileUser.connectedClients || 0}
                              </span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="text-sm text-slate-500 dark:text-slate-400">Rating</span>
                              <span className="flex items-center gap-1 font-bold text-slate-900 dark:text-white">
                                 {profileUser.rating} <span className="text-amber-500">★</span>
                              </span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="text-sm text-slate-500 dark:text-slate-400">Jobs Done</span>
                              <span className="font-bold text-slate-900 dark:text-white">{profileUser.completedJobs}</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="text-sm text-slate-500 dark:text-slate-400">Badge</span>
                              <span className="font-bold text-indigo-600 dark:text-indigo-400">{profileUser.badge || 'None'}</span>
                           </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'LEARN':
        return <Learn onBackHome={() => setCurrentView('HOME')} />;
        
      default:
        return <Home onChangeView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-white transition-colors duration-200 dark:bg-[#191919]">
      <Navbar 
        currentView={currentView} 
        onChangeView={setCurrentView}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        cartItemCount={cart.length}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="pb-12">
        {renderContent()}
      </main>
      <ChatBot />
    </div>
  );
}

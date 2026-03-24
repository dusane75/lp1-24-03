
import React from 'react';
import { ViewState } from '../types';
import { COURSES } from '../data/courses';
import { MOCK_GIGS, MOCK_USERS, MOCK_SOLUTIONS, MOCK_DISCUSSIONS } from '../constants';
import { Plus, Search, CheckCircle2, PackagePlus, ArrowRight, GraduationCap, TrendingUp, Zap, Coins, Trophy, Briefcase, ShoppingBag, MessageSquare, ArrowUpRight, MapPin, Star, Sparkles } from 'lucide-react';

interface HomeProps {
  onChangeView: (view: ViewState) => void;
}

export const Home: React.FC<HomeProps> = ({ onChangeView }) => {
  
  // Data for widgets
  const recentGigs = MOCK_GIGS.slice(0, 5); // Increased to 5 items
  // Get top 3 solutions based on sales
  const topSolutions = [...MOCK_SOLUTIONS].sort((a, b) => b.sales - a.sales).slice(0, 3);
  const topIdea = [...MOCK_DISCUSSIONS].sort((a, b) => b.bidCount - a.bidCount)[0];
  
  // Get top 3 experts (assuming MOCK_USERS 0-4 are the top handcrafted ones)
  const topExperts = MOCK_USERS.slice(0, 3);

  // Helper to generate a consistent gradient based on string
  const getGradient = (str: string) => {
    const gradients = [
      'from-blue-500 to-cyan-400',
      'from-purple-500 to-pink-400', 
      'from-indigo-500 to-purple-500',
      'from-emerald-500 to-teal-400',
      'from-orange-500 to-amber-400',
      'from-rose-500 to-red-400',
      'from-violet-600 to-indigo-600'
    ];
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return gradients[Math.abs(hash) % gradients.length];
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)] pb-20">
      
      {/* Hero Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-4xl flex flex-col items-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
            BidPrompt.io
          </h1>
          <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Right hands for your AI journey.
          </p>
          <p className="mt-2 text-sm text-indigo-600 dark:text-indigo-400 font-medium">
            A budding platform for AI generation.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button 
              onClick={() => onChangeView('GIGS')}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 dark:bg-white dark:text-slate-900"
            >
              <Search size={18} /> Find Ai Gigs
            </button>
            
            <button 
              onClick={() => onChangeView('POST')}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition-transform hover:scale-105 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#191919] dark:text-white dark:hover:bg-[#252525]"
            >
              <Plus size={18} /> Post Ai Gigs
            </button>
            
            <button 
              onClick={() => onChangeView('SOLUTIONS')}
              className="flex items-center justify-center gap-2 rounded-lg bg-indigo-50 px-8 py-3 text-sm font-semibold text-indigo-700 transition-transform hover:scale-105 hover:bg-indigo-100 dark:bg-indigo-900/20 dark:text-indigo-300 dark:hover:bg-indigo-900/30"
            >
              <ShoppingBag size={18} /> Buy Ready Ai
            </button>
          </div>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">
          
          {/* 1. GIGS WIDGET (Large, 2x2 on desktop) */}
          <div 
            onClick={() => onChangeView('GIGS')}
            className="group relative md:col-span-2 md:row-span-2 overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-xl cursor-pointer transition-transform hover:scale-[1.01] dark:bg-[#111]"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Briefcase size={200} />
            </div>
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-bold">Find a Gig</h3>
                  <p className="text-slate-400 mt-1">Latest high-value opportunities</p>
                </div>
                <div className="rounded-full bg-white/10 p-3 backdrop-blur-sm group-hover:bg-white/20 transition-colors">
                  <ArrowUpRight size={24} />
                </div>
              </div>

              <div className="mt-8 space-y-2">
                {recentGigs.map((gig, idx) => (
                  <div key={gig.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3 backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="min-w-0 pr-4">
                      <h4 className="font-semibold text-sm line-clamp-1">{gig.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                        <span className="flex items-center gap-1"><MapPin size={10} /> Remote</span>
                        <span>•</span>
                        <span>{gig.budgetType}</span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded bg-indigo-500/20 px-2 py-1 text-xs font-bold text-indigo-300 border border-indigo-500/30 whitespace-nowrap">
                      ₹{gig.budget.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-400 group-hover:text-white transition-colors">
                View all {MOCK_GIGS.length} gigs <ArrowRight size={16} />
              </div>
            </div>
          </div>

          {/* 2. MARKETPLACE WIDGET (1x1) */}
          <div 
            onClick={() => onChangeView('SOLUTIONS')}
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white shadow-lg cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <div className="absolute -bottom-4 -right-4 rounded-full bg-white/20 p-8 blur-2xl"></div>
            
            <div className="flex items-center gap-2 mb-4 opacity-90">
              <ShoppingBag size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">Marketplace</span>
            </div>
            
            <div className="space-y-2.5 mb-4">
               {topSolutions.map(solution => (
                 <div key={solution.id} className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors">
                   <img src={solution.image} className="h-8 w-8 rounded-lg object-cover bg-slate-900" alt="" />
                   <div className="min-w-0 flex-1">
                     <p className="text-xs font-medium text-indigo-50 truncate">{solution.title}</p>
                     <p className="text-xs font-bold">₹{solution.price.toLocaleString()}</p>
                   </div>
                 </div>
               ))}
            </div>

            <h3 className="text-lg font-bold leading-tight">Shop ready-made AI agents.</h3>
          </div>

          {/* 3. DISCUSS WIDGET (1x2 tall) */}
          <div 
            onClick={() => onChangeView('DISCUSS')}
            className="group relative md:row-span-2 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm cursor-pointer transition-all hover:border-yellow-400 hover:shadow-xl dark:border-slate-800 dark:bg-[#191919] dark:hover:border-yellow-600"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-100 rounded-bl-full opacity-50 dark:bg-yellow-900/20 transition-all group-hover:scale-110"></div>
            
            <div className="relative h-full flex flex-col">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                    <MessageSquare size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Discuss</h3>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Vote on ideas with BidCoins.</p>
              </div>

              {/* Fake "Post-it" Note Visual */}
              <div className="flex-1 relative">
                 {topIdea ? (
                   <div className="absolute inset-0 rotate-2 transform bg-yellow-50 border border-yellow-100 p-5 shadow-sm rounded-xl transition-transform group-hover:rotate-0 dark:bg-[#252525] dark:border-slate-700">
                      <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
                         <span>Trending Idea</span>
                         <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-500 font-bold"><Coins size={12} /> {topIdea.bidCount}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">{topIdea.title}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-4 leading-relaxed">
                        {topIdea.description}
                      </p>
                      <div className="mt-4 flex -space-x-2">
                         {MOCK_USERS.slice(0,3).map(u => (
                           <img key={u.id} src={u.avatar} className="h-6 w-6 rounded-full border-2 border-white dark:border-[#252525]" alt="" />
                         ))}
                         <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[8px] font-bold text-slate-500 dark:border-[#252525] dark:bg-slate-800">
                           +0
                         </div>
                      </div>
                   </div>
                 ) : (
                   <div className="absolute inset-0 flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                     <p className="text-xs text-slate-400">No active discussions yet.</p>
                   </div>
                 )}
              </div>

              <button className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white transition-colors group-hover:bg-yellow-500 group-hover:text-black dark:bg-white dark:text-slate-900 dark:group-hover:bg-yellow-400">
                Join Discussion
              </button>
            </div>
          </div>

          {/* 4. LEADERBOARD WIDGET (1x1) */}
          <div 
            onClick={() => onChangeView('LEADERBOARD')}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm cursor-pointer transition-all hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-[#151515] dark:hover:bg-[#191919]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Weekly Leaderboard</h3>
              <Trophy size={20} className="text-yellow-500" />
            </div>

            <div className="space-y-4">
               {topExperts.map((user, index) => (
                 <div key={user.id} className="flex items-center gap-3">
                    <div className="relative shrink-0">
                       <img src={user.avatar} className="h-10 w-10 rounded-full border-2 border-white dark:border-[#252525]" alt={user.name} />
                       <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white ring-2 ring-white dark:bg-white dark:text-slate-900 dark:ring-[#191919]">
                          {index + 1}
                       </div>
                    </div>
                    <div className="flex-1 min-w-0">
                       <h4 className="truncate text-sm font-bold text-slate-900 dark:text-white">{user.name}</h4>
                       <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.niche}</p>
                    </div>
                    <div className="flex items-center gap-1 rounded bg-yellow-100 px-1.5 py-0.5 text-[10px] font-bold text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                       <Star size={8} className="fill-current" /> {user.rating}
                    </div>
                 </div>
               ))}
            </div>
            
            <div className="mt-5 text-center">
               <span className="text-xs font-semibold text-indigo-600 group-hover:underline dark:text-indigo-400">View Rankings</span>
            </div>
          </div>

          {/* 5. POST GIG WIDGET (1x1) - Action Item */}
          <div 
            onClick={() => onChangeView('POST')}
            className="group relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-transparent p-6 text-center transition-colors hover:border-indigo-500 hover:bg-indigo-50 dark:border-slate-700 dark:hover:border-indigo-400 dark:hover:bg-indigo-900/10 cursor-pointer"
          >
            <div className="mb-3 rounded-full bg-slate-100 p-4 text-slate-400 transition-colors group-hover:bg-indigo-100 group-hover:text-indigo-600 dark:bg-[#202020] dark:text-slate-500 dark:group-hover:bg-indigo-900/30 dark:group-hover:text-indigo-400">
              <Plus size={24} />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white">Post a Gig</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Hire talent in minutes</p>
          </div>

        </div>
      </section>

      {/* Learn AI Section - Horizontal Scroll */}
      <section className="border-t border-slate-100 bg-slate-50 py-16 dark:border-[#2F2F2F] dark:bg-[#121212]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Learn AI with BidPrompt</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Free, expert-led courses to help you stay ahead.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
               <button 
                  onClick={() => alert("You've been added to the certification waitlist!")}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-2 text-xs font-semibold text-slate-900 ring-1 ring-slate-200 transition-all hover:bg-slate-900 hover:text-white hover:ring-slate-900 dark:bg-[#191919] dark:text-white dark:ring-slate-800 dark:hover:bg-white dark:hover:text-black"
               >
                 <span className="flex items-center gap-2 transition-transform group-hover:-translate-x-2">
                   <Sparkles size={14} className="text-amber-500" />
                   <span>Certification Program Coming Soon</span>
                 </span>
                 <span className="absolute right-4 translate-x-4 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
                   <ArrowRight size={14} />
                 </span>
               </button>
               <button 
                 onClick={() => onChangeView('LEARN')} 
                 className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
               >
                 View Academy <ArrowRight size={16} />
               </button>
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
             {COURSES.map(course => (
               <div 
                 key={course.id}
                 onClick={() => onChangeView('LEARN')}
                 className="flex-none w-[280px] cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-[#191919] dark:hover:border-slate-700"
               >
                 <div className={`h-2 w-full bg-gradient-to-r ${getGradient(course.category)}`}></div>
                 <div className="p-5">
                   <div className="mb-3 flex items-center justify-between">
                     <div className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase text-slate-600 dark:bg-[#252525] dark:text-slate-400">
                        {course.category}
                     </div>
                     <GraduationCap size={16} className="text-slate-400" />
                   </div>
                   <h3 className="mb-2 text-lg font-bold leading-tight text-slate-900 dark:text-white">{course.title}</h3>
                   <p className="mb-4 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{course.description}</p>
                   <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {course.modules.length} Modules
                   </div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="bg-slate-50 py-12 text-center dark:bg-[#121212]">
        <div className="h-px w-8 bg-slate-300 dark:bg-slate-700 mx-auto mb-4"></div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          BidPrompt.io a Quent Now Product
        </p>
      </footer>
    </div>
  );
};

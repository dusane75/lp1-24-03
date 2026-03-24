
import React, { useState } from 'react';
import { Gig, User } from '../types';
import { generateProposalDraft } from '../services/geminiService';
import { IndianRupee, MapPin, Clock, Briefcase, Sparkles, Send, X, Bookmark, Share2, CheckCircle2, Lock } from 'lucide-react';

interface GigCardProps {
  gig: Gig;
  currentUser: User | null;
}

export const GigCard: React.FC<GigCardProps> = ({ gig, currentUser }) => {
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [proposalText, setProposalText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAiDraft = async () => {
    if (!currentUser) return;
    setIsGenerating(true);
    const draft = await generateProposalDraft(gig.title, gig.description, currentUser.skills);
    setProposalText(draft);
    setIsGenerating(false);
  };

  const handleApplyClick = () => {
     if (!currentUser) {
        alert("Please sign in to apply for gigs.");
        return;
     }
     setShowApplyModal(true);
  };

  return (
    <>
      <div className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-[#191919] dark:hover:border-slate-700">
        {/* Company Avatar (Left) */}
        <div className="shrink-0">
          <img 
            src={gig.postedBy.avatar} 
            alt={gig.postedBy.name} 
            className="h-12 w-12 rounded bg-slate-100 object-cover dark:bg-slate-800"
          />
        </div>

        {/* Content (Right) */}
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {gig.title}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-900 dark:text-slate-200">{gig.postedBy.name}</span>
                {gig.postedBy.badge && <CheckCircle2 size={14} className="text-indigo-500" />}
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="flex items-center gap-1"><MapPin size={12} /> Remote</span>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="text-green-600 dark:text-green-400 font-medium">
                   {gig.postedAt}
                </span>
              </div>
            </div>
            
            <div className="hidden sm:flex items-center gap-2">
               <button className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-[#2F2F2F] dark:hover:text-white">
                 <Bookmark size={18} />
               </button>
               <button className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-[#2F2F2F] dark:hover:text-white">
                 <Share2 size={18} />
               </button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1 rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 dark:bg-[#2F2F2F] dark:text-slate-300">
               <IndianRupee size={12} /> {gig.budget.toLocaleString('en-IN')} {gig.budgetType === 'Hourly' ? '/hr' : 'Fixed'}
            </div>
            <div className="flex items-center gap-1 rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 dark:bg-[#2F2F2F] dark:text-slate-300">
               <Briefcase size={12} /> {gig.difficulty}
            </div>
            <div className="flex items-center gap-1 text-xs">
               <Clock size={12} /> Actively recruiting
            </div>
          </div>

          <div className="mt-4">
             <p className="text-sm leading-relaxed text-slate-600 line-clamp-2 dark:text-slate-400">
               {gig.description}
             </p>
          </div>
          
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
             <div className="flex flex-wrap gap-2">
                {gig.tags.slice(0, 3).map(tag => (
                   <span key={tag} className="text-xs text-slate-500 dark:text-slate-500">#{tag}</span>
                ))}
             </div>
             
             <button
               onClick={handleApplyClick}
               className={`rounded-full px-6 py-1.5 text-sm font-semibold transition-colors flex items-center gap-2 ${
                  currentUser 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-50' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-[#2F2F2F] dark:text-slate-400'
               }`}
             >
               {currentUser ? 'Easy Apply' : <><Lock size={12}/> Login to Apply</>}
             </button>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm p-4 dark:bg-black/80">
          <div className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#191919]">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Apply for {gig.title}</h3>
                <p className="text-sm text-slate-500">{gig.postedBy.name}</p>
              </div>
              <button onClick={() => setShowApplyModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="mb-6 rounded-lg border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-900/20 dark:bg-indigo-900/10">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-indigo-900 dark:text-indigo-300">AI Proposal Assistant</h4>
                  <p className="text-xs text-indigo-700/80 dark:text-indigo-400/80">Generate a tailored cover letter based on your skills.</p>
                </div>
                <button
                  onClick={handleAiDraft}
                  disabled={isGenerating}
                  className="flex items-center gap-2 rounded border border-indigo-200 bg-white px-3 py-1.5 text-xs font-medium text-indigo-600 transition-all hover:bg-indigo-50 disabled:opacity-50 dark:border-indigo-800 dark:bg-[#191919] dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                >
                  {isGenerating ? 'Analyzing...' : <><Sparkles size={12} /> Auto-Write</>}
                </button>
              </div>
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Cover Letter</label>
              <textarea
                value={proposalText}
                onChange={(e) => setProposalText(e.target.value)}
                className="h-48 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-[#202020] dark:text-slate-200 dark:placeholder-slate-600"
                placeholder="Explain why you are the best fit for this role..."
              ></textarea>
            </div>
            
            <div className="mb-6">
               <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Attachments</label>
               <div className="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-4 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#202020] dark:hover:bg-[#252525]">
                  <div className="text-center">
                     <p className="text-xs text-slate-500">Drag and drop resume or portfolio here</p>
                  </div>
               </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowApplyModal(false)}
                className="rounded px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-[#2F2F2F]"
              >
                Cancel
              </button>
              <button
                className="flex items-center gap-2 rounded bg-indigo-600 px-6 py-2 text-sm font-bold text-white hover:bg-indigo-700 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-50"
                onClick={() => {
                  alert("Application sent successfully!");
                  setShowApplyModal(false);
                }}
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

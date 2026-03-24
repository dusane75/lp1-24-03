
import React, { useState } from 'react';
import { User, DiscussionPost } from '../types';
import { MOCK_DISCUSSIONS } from '../constants';
import { Coins, ThumbsUp, MessageSquare, TrendingUp, Sparkles, Filter, Plus, ArrowUpRight, Zap, CheckCircle2, Users } from 'lucide-react';

interface DiscussProps {
  currentUser: User | null;
  onViewAuth: () => void;
}

export const Discuss: React.FC<DiscussProps> = ({ currentUser, onViewAuth }) => {
  const [posts, setPosts] = useState<DiscussionPost[]>(MOCK_DISCUSSIONS);
  const [userBidBalance, setUserBidBalance] = useState(100); // Mock starting balance of free BidCoins
  const [activeFilter, setActiveFilter] = useState<'All' | 'Ideation' | 'Looking for Devs' | 'Launched'>('All');

  const handleBid = (postId: string) => {
    if (!currentUser) {
      onViewAuth();
      return;
    }
    
    if (userBidBalance <= 0) {
      alert("You're out of BidCoins! Interact with the community to earn more.");
      return;
    }

    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return { ...post, bidCount: post.bidCount + 1 };
      }
      return post;
    }));
    setUserBidBalance(prev => prev - 1);
  };

  const filteredPosts = activeFilter === 'All' 
    ? posts 
    : posts.filter(p => p.status === activeFilter);

  // Sorting: Highest bids first
  filteredPosts.sort((a, b) => b.bidCount - a.bidCount);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Header Area */}
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <div className="p-2 bg-yellow-100 text-yellow-700 rounded-lg dark:bg-yellow-900/30 dark:text-yellow-400">
               <Sparkles size={20} />
             </div>
             <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Discuss Ideas</h1>
           </div>
           <p className="max-w-2xl text-slate-500 dark:text-slate-400">
             Share imaginative AI concepts. Vote with <strong>BidCoins</strong> to signal demand. 
             If an idea gets built, early bidders get exclusive discounts via <strong>Bid.it</strong>.
           </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
           {currentUser && (
             <div className="flex items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-sm font-bold text-yellow-800 dark:border-yellow-900/30 dark:bg-yellow-900/10 dark:text-yellow-400">
               <Coins size={16} className="fill-current" />
               <span>{userBidBalance} BidCoins</span>
             </div>
           )}
           <button 
             onClick={() => !currentUser ? onViewAuth() : alert('Post idea modal would open here')}
             className="flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
           >
             <Plus size={16} /> Post Idea
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        
        {/* Left Sidebar - Filters & Trending */}
        <div className="lg:col-span-1 space-y-6">
           <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#191919]">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Filter Status</h3>
              <div className="space-y-1">
                {['All', 'Ideation', 'Looking for Devs', 'Launched'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setActiveFilter(status as any)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      activeFilter === status 
                        ? 'bg-slate-100 text-slate-900 dark:bg-[#2F2F2F] dark:text-white'
                        : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-[#2F2F2F]'
                    }`}
                  >
                    {status}
                    {status === 'Launched' && <Zap size={14} className="text-green-500" />}
                  </button>
                ))}
              </div>
           </div>

           <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-5 dark:border-indigo-900/20 dark:bg-indigo-900/10">
              <h3 className="mb-2 text-sm font-bold text-indigo-900 dark:text-indigo-300">How Bid.it Works</h3>
              <ul className="space-y-3 text-xs text-indigo-800 dark:text-indigo-400">
                <li className="flex gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-200 text-[10px] font-bold dark:bg-indigo-800">1</span>
                  <span>Ideators post a concept.</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-200 text-[10px] font-bold dark:bg-indigo-800">2</span>
                  <span>Community votes with free BidCoins to validate demand.</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-200 text-[10px] font-bold dark:bg-indigo-800">3</span>
                  <span>Developers build the top-rated ideas.</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-200 text-[10px] font-bold dark:bg-indigo-800">4</span>
                  <span>Early voters get the launched tool at a massive discount!</span>
                </li>
              </ul>
           </div>
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
           {filteredPosts.map(post => (
             <div key={post.id} className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-[#191919] dark:hover:border-slate-700">
               
               {/* Status Badge */}
               <div className="absolute right-6 top-6">
                 <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    post.status === 'Launched' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    post.status === 'Looking for Devs' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                    post.status === 'In Progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-slate-100 text-slate-600 dark:bg-[#2F2F2F] dark:text-slate-400'
                 }`}>
                   {post.status === 'Launched' && <CheckCircle2 size={12} />}
                   {post.status === 'Looking for Devs' && <Users size={12} />}
                   {post.status}
                 </span>
               </div>

               <div className="flex gap-4">
                 {/* Bid Interaction Column */}
                 <div className="flex flex-col items-center gap-1">
                   <button 
                     onClick={() => handleBid(post.id)}
                     className="group/bid flex h-14 w-12 flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-colors hover:border-yellow-400 hover:bg-yellow-50 dark:border-slate-700 dark:bg-[#252525] dark:hover:border-yellow-500/50 dark:hover:bg-yellow-900/20"
                     title="Bid 1 Coin"
                   >
                      <ArrowUpRight size={18} className="text-slate-400 transition-transform group-hover/bid:-translate-y-0.5 group-hover/bid:text-yellow-600 dark:group-hover/bid:text-yellow-500" />
                      <span className="text-xs font-bold text-slate-600 group-hover/bid:text-yellow-700 dark:text-slate-400 dark:group-hover/bid:text-yellow-500">Bid</span>
                   </button>
                 </div>

                 <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                       <h3 className="text-xl font-bold text-slate-900 dark:text-white">{post.title}</h3>
                       {post.discountPrice && (
                         <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-bold uppercase text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                           Launch Deal: ₹{post.discountPrice}
                         </span>
                       )}
                    </div>
                    
                    <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {post.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                       <div className="flex items-center gap-2">
                         <img src={post.author.avatar} className="h-5 w-5 rounded-full" alt={post.author.name} />
                         <span>Posted by <span className="font-medium text-slate-900 dark:text-slate-200">{post.author.name}</span></span>
                         <span>•</span>
                         <span>{post.createdAt}</span>
                       </div>
                       
                       <div className="flex gap-2">
                         {post.tags.map(tag => (
                           <span key={tag} className="rounded bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-[#2F2F2F] dark:text-slate-400">#{tag}</span>
                         ))}
                       </div>
                    </div>
                 </div>
               </div>

               {/* Footer / Metrics */}
               <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-500 font-bold text-sm">
                       <Coins size={16} className="fill-current" />
                       {post.bidCount} <span className="text-slate-400 font-normal">Bids</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm hover:text-slate-900 dark:hover:text-white cursor-pointer">
                       <MessageSquare size={16} />
                       {post.comments.length} <span className="hidden sm:inline">Comments</span>
                    </div>
                  </div>
                  
                  {post.status === 'Launched' ? (
                    <button className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
                      View Solution <ArrowUpRight size={14} />
                    </button>
                  ) : (
                    <button className="text-sm font-medium text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400">
                      Follow Updates
                    </button>
                  )}
               </div>

             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

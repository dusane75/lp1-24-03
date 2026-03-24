import React from 'react';
import { Solution, User } from '../types';
import { Star, ShoppingCart, IndianRupee, ArrowRight, TrendingUp } from 'lucide-react';

interface SolutionCardProps {
  solution: Solution;
  onAddToCart: (solution: Solution) => void;
  onViewProfile: (user: User) => void;
}

export const SolutionCard: React.FC<SolutionCardProps> = ({ solution, onAddToCart, onViewProfile }) => {
  return (
    <div className="group relative flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 transition-all hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-[#191919] dark:hover:border-slate-700">
      
      {/* Top Section: Title & Price */}
      <div>
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <div className="mb-1 inline-flex items-center rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase text-slate-600 dark:bg-[#202020] dark:text-slate-400">
              {solution.category}
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              {solution.title}
            </h3>
          </div>
          <div className="flex flex-col items-end">
             <div className="flex items-center text-lg font-bold text-slate-900 dark:text-white">
              <IndianRupee size={16} strokeWidth={2.5} />
              {solution.price.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-600 line-clamp-3 dark:text-slate-400">
          {solution.description}
        </p>

        {/* Stats Row */}
        <div className="mb-5 flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1 text-amber-600 dark:text-amber-500">
             <Star size={14} fill="currentColor" />
             <span className="font-semibold">{solution.rating}</span>
             <span className="text-slate-400">(45 reviews)</span>
          </div>
          <div className="h-3 w-px bg-slate-200 dark:bg-slate-700"></div>
          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <TrendingUp size={14} />
            <span className="font-semibold">{solution.sales}</span> sales
          </div>
        </div>
      </div>

      {/* Bottom Section: Author & Action */}
      <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onViewProfile(solution.author);
          }}
          className="flex items-center gap-2 group/author"
        >
          <img 
            src={solution.author.avatar} 
            alt={solution.author.name} 
            className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700"
          />
          <div className="text-left">
            <p className="text-xs font-medium text-slate-900 group-hover/author:text-indigo-600 dark:text-white dark:group-hover/author:text-indigo-400">
              {solution.author.name}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-500">
              @{solution.author.handle.replace('@', '')}
            </p>
          </div>
        </button>

        <button 
          onClick={() => onAddToCart(solution)}
          className="flex items-center gap-1.5 rounded bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          <ShoppingCart size={14} /> Add to Cart
        </button>
      </div>
    </div>
  );
};
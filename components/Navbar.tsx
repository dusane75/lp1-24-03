
import React, { useState } from 'react';
import { ViewState, User } from '../types';
import { Cpu, Briefcase, ShoppingBag, Award, UserCircle, Sun, Moon, BookOpen, ShoppingCart, Menu, X, LogIn, LogOut, MessageCircle } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  cartItemCount: number;
  currentUser: User | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentView, 
  onChangeView, 
  isDarkMode, 
  toggleTheme, 
  cartItemCount,
  currentUser,
  onLogout
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { id: ViewState; label: string; icon: React.ReactNode }[] = [
    { id: 'HOME', label: 'Home', icon: <Cpu size={16} /> },
    { id: 'GIGS', label: 'Gigs', icon: <Briefcase size={16} /> },
    { id: 'SOLUTIONS', label: 'Marketplace', icon: <ShoppingBag size={16} /> },
    { id: 'DISCUSS', label: 'Discuss', icon: <MessageCircle size={16} /> },
    { id: 'LEADERBOARD', label: 'Leaderboard', icon: <Award size={16} /> },
    { id: 'LEARN', label: 'Learn AI', icon: <BookOpen size={16} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-notion-border bg-white/95 text-notion-text backdrop-blur-sm transition-colors duration-200 dark:border-notion-darkBorder dark:bg-[#191919]/95 dark:text-notion-darkText">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div 
          className="flex items-center gap-2 cursor-pointer select-none" 
          onClick={() => {
            onChangeView('HOME');
            setIsMobileMenuOpen(false);
          }}
        >
          <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-900 text-white dark:bg-white dark:text-slate-900">
            <span className="font-bold text-sm">B</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">
            BidPrompt<span className="opacity-50">.io</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          <div className="flex gap-1 pr-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id)}
                className={`group relative flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all ${
                  currentView === item.id
                    ? 'bg-slate-100 text-slate-900 dark:bg-[#2F2F2F] dark:text-white'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#2F2F2F] dark:hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-2" />

          {/* Cart */}
          <button 
            onClick={() => onChangeView('CART')}
            className={`group relative flex items-center justify-center rounded-md px-2 py-1.5 transition-colors ${
              currentView === 'CART' 
                ? 'text-indigo-600 dark:text-indigo-400' 
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#2F2F2F] dark:hover:text-white'
            }`}
            aria-label="Cart"
          >
            <ShoppingCart size={18} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-[#191919]">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#2F2F2F] dark:hover:text-white"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-2" />

          {/* Auth Section */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onChangeView('PROFILE')}
                className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  currentView === 'PROFILE'
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-[#2F2F2F]'
                }`}
              >
                <img src={currentUser.avatar} alt="Avatar" className="h-5 w-5 rounded-full" />
                <span>{currentUser.name.split(' ')[0]}</span>
              </button>
              <button
                onClick={onLogout}
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                title="Sign Out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
             <button
                onClick={() => onChangeView('AUTH')}
                className="flex items-center gap-2 rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                <LogIn size={14} /> Sign In
              </button>
          )}
        </div>

        {/* Mobile menu button group */}
        <div className="flex items-center gap-3 md:hidden">
          <button 
            onClick={() => {
              onChangeView('CART');
              setIsMobileMenuOpen(false);
            }}
            className="relative text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ShoppingCart size={20} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                {cartItemCount}
              </span>
            )}
          </button>
           <button 
            onClick={toggleTheme}
            className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white ml-1"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-14 left-0 w-full border-b border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#191919] md:hidden">
          <div className="space-y-1 p-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onChangeView(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  currentView === item.id
                    ? 'bg-slate-100 text-slate-900 dark:bg-[#2F2F2F] dark:text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#2F2F2F] dark:hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <div className="my-2 h-px bg-slate-100 dark:bg-slate-800"></div>
            {currentUser ? (
               <>
                <button
                   onClick={() => {
                      onChangeView('PROFILE');
                      setIsMobileMenuOpen(false);
                   }}
                   className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#2F2F2F] dark:hover:text-white"
                >
                   <UserCircle size={16} /> My Profile
                </button>
                 <button
                   onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                   }}
                   className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/10"
                >
                   <LogOut size={16} /> Sign Out
                </button>
               </>
            ) : (
                <button
                   onClick={() => {
                      onChangeView('AUTH');
                      setIsMobileMenuOpen(false);
                   }}
                   className="flex w-full items-center gap-3 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white dark:bg-white dark:text-slate-900"
                >
                   <LogIn size={16} /> Sign In
                </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

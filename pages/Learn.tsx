
import React, { useState } from 'react';
import { Course, CourseModule, Question } from '../types';
import { COURSES } from '../data/courses';
import { BookOpen, Clock, ChevronRight, PlayCircle, CheckCircle, ArrowLeft, ArrowRight, Award, HelpCircle, Trophy, BarChart, Sparkles, GraduationCap, Lock, Filter } from 'lucide-react';

interface LearnProps {
  onBackHome?: () => void;
}

type LearnView = 'CATALOG' | 'COURSE_DETAIL' | 'MODULE' | 'QUIZ' | 'SUCCESS';

export const Learn: React.FC<LearnProps> = ({ onBackHome }) => {
  const [view, setView] = useState<LearnView>('CATALOG');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [activeModule, setActiveModule] = useState<CourseModule | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleCourseClick = (course: Course) => {
    setActiveCourse(course);
    setView('COURSE_DETAIL');
  };

  const handleStartModule = (module: CourseModule) => {
    setActiveModule(module);
    setView('MODULE');
  };

  const handleStartQuiz = () => {
    setCurrentQuestionIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setView('QUIZ');
  };

  const handleAnswerSubmit = () => {
    if (selectedOption === null || !activeModule) return;
    
    if (selectedOption === activeModule.quiz[currentQuestionIndex].correctAnswer) {
      setQuizScore(prev => prev + 1);
    }

    if (currentQuestionIndex < activeModule.quiz.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      setView('SUCCESS');
    }
  };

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

  // Filtering Logic
  const allCategories = ['All', ...Array.from(new Set(COURSES.map(c => c.category)))].sort();
  const filteredCourses = selectedCategory === 'All' 
    ? COURSES 
    : COURSES.filter(c => c.category === selectedCategory);

  const renderCatalog = () => (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          BidPrompt Academy
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          Master the skills of tomorrow. From Generative AI to Fintech.
        </p>
        
        {/* Creative Waitlist Button */}
        <div className="mt-8 flex justify-center">
          <button 
            onClick={() => alert("You've been added to the certification waitlist!")}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-slate-100 px-5 py-2 text-xs font-semibold text-slate-900 ring-1 ring-slate-200 transition-all hover:bg-slate-900 hover:text-white hover:ring-slate-900 dark:bg-[#202020] dark:text-white dark:ring-slate-800 dark:hover:bg-white dark:hover:text-black"
          >
             <span className="flex items-center gap-2 transition-transform group-hover:-translate-x-2">
               <Sparkles size={14} className="text-amber-500" />
               <span>Certification Program Coming Soon</span>
             </span>
             <span className="absolute right-4 translate-x-4 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
               <ArrowRight size={14} />
             </span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-10 flex gap-2 overflow-x-auto pb-4 scrollbar-hide no-scrollbar justify-start sm:justify-center">
        {allCategories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors border ${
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
        {filteredCourses.map(course => (
          <div 
            key={course.id}
            onClick={() => handleCourseClick(course)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-[#191919] dark:hover:border-slate-700"
          >
            {/* Top accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${getGradient(course.category)}`} />
            
            <div className="mb-6 flex items-start justify-between">
               <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${getGradient(course.category)} text-white shadow-md`}>
                 <GraduationCap size={24} />
               </div>
               <div className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600 dark:bg-[#252525] dark:text-slate-400">
                 {course.category}
               </div>
            </div>

            <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {course.title}
            </h3>
            
            <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {course.description}
            </p>
            
            <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
               <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-500">
                 <span className="flex items-center gap-1.5">
                   <BookOpen size={14} /> {course.modules.length} Modules
                 </span>
               </div>
               <span className="flex items-center gap-1 text-xs font-bold text-slate-900 dark:text-white group-hover:translate-x-1 transition-transform">
                 Start Learning <ChevronRight size={14} />
               </span>
            </div>
          </div>
        ))}
      </div>
      
      {filteredCourses.length === 0 && (
         <div className="py-20 text-center text-slate-500 dark:text-slate-400">
           No courses found in this category.
         </div>
      )}
    </div>
  );

  const renderCourseDetail = () => {
    if (!activeCourse) return null;
    const gradient = getGradient(activeCourse.category);

    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <button onClick={() => setView('CATALOG')} className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
          <ArrowLeft size={16} /> Back to Catalog
        </button>

        <div className={`relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-8 shadow-2xl md:p-12`}>
           <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-md">
                 <GraduationCap size={48} />
              </div>
              <div className="text-white">
                <div className="mb-2 inline-flex rounded-lg bg-black/20 px-3 py-1 text-xs font-bold uppercase backdrop-blur-sm">
                   {activeCourse.category}
                </div>
                <h1 className="mb-3 text-3xl font-bold md:text-4xl">{activeCourse.title}</h1>
                <p className="max-w-2xl text-lg text-white/90">{activeCourse.description}</p>
              </div>
           </div>
           
           {/* Decorative circles */}
           <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
           <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-black/10 blur-3xl"></div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Curriculum</h2>
          <span className="text-sm text-slate-500">{activeCourse.modules.length} Modules</span>
        </div>

        <div className="space-y-4">
          {activeCourse.modules.length === 0 ? (
             <div className="text-center py-10 text-slate-500 italic border border-dashed border-slate-300 rounded-xl">
                Modules coming soon.
             </div>
          ) : (
             activeCourse.modules.map((module, idx) => (
              <div key={module.id} className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-500 hover:shadow-md dark:border-slate-800 dark:bg-[#191919] dark:hover:border-indigo-500">
                 <div className="flex items-center gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors dark:bg-[#252525] dark:text-slate-500">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{module.title}</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                         <span className={`rounded-full px-2 py-0.5 font-medium ${
                           module.tier === 'Beginner' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                           module.tier === 'Intermediate' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                           'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                         }`}>
                           {module.tier}
                         </span>
                         <span className="flex items-center gap-1"><Clock size={12} /> {module.duration}</span>
                      </div>
                    </div>
                 </div>
                 <button 
                   onClick={() => handleStartModule(module)}
                   className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-slate-900 hover:text-white dark:border-slate-700 dark:hover:bg-white dark:hover:text-slate-900"
                 >
                   <PlayCircle size={20} />
                 </button>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const renderModule = () => {
    if (!activeModule) return null;
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="mb-6 flex items-center justify-between">
           <button onClick={() => setView('COURSE_DETAIL')} className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
             <ArrowLeft size={16} /> Back to Course
           </button>
           <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
             {activeModule.tier} Module
           </span>
        </div>

        <article className="prose prose-slate max-w-none dark:prose-invert">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">{activeModule.title}</h1>
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-100 dark:bg-[#191919] dark:ring-slate-800 text-base leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
             {activeModule.content}
          </div>
        </article>

        <div className="mt-12 flex justify-center">
           <button 
             onClick={handleStartQuiz}
             className="group flex items-center gap-3 rounded-full bg-slate-900 px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
           >
             <HelpCircle className="transition-transform group-hover:rotate-12" /> Take Quiz
           </button>
        </div>
      </div>
    );
  };

  const renderQuiz = () => {
    if (!activeModule) return null;
    const question = activeModule.quiz[currentQuestionIndex];
    
    // Fallback if quiz is empty
    if (!question) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Quiz Coming Soon</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6">The quiz for this module is being prepared.</p>
                <button 
                    onClick={() => setView('COURSE_DETAIL')}
                    className="rounded-lg bg-slate-900 px-6 py-2.5 font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                >
                    Return to Course
                </button>
            </div>
        )
    }

    const progress = ((currentQuestionIndex) / activeModule.quiz.length) * 100;

    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="w-full max-w-2xl">
          <div className="mb-8">
             <div className="mb-2 flex justify-between text-xs font-semibold uppercase text-slate-500">
               <span>Question {currentQuestionIndex + 1} of {activeModule.quiz.length}</span>
               <span>{activeModule.title} Quiz</span>
             </div>
             <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
               <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
             </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-[#191919]">
            <h3 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">{question.question}</h3>
            
            <div className="space-y-3">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-5 py-4 text-left font-medium transition-all ${
                    selectedOption === idx
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-900/20 dark:text-indigo-300 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#252525]'
                  }`}
                >
                  <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    selectedOption === idx ? 'border-indigo-600 dark:border-indigo-400' : 'border-slate-300 dark:border-slate-600'
                  }`}>
                    {selectedOption === idx && <div className="h-3 w-3 rounded-full bg-indigo-600 dark:bg-indigo-400" />}
                  </div>
                  {option}
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={handleAnswerSubmit}
                disabled={selectedOption === null}
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-8 py-3 font-bold text-white transition-all hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed dark:bg-white dark:text-slate-900 dark:disabled:bg-slate-700 dark:disabled:text-slate-500"
              >
                {currentQuestionIndex < activeModule.quiz.length - 1 ? 'Next Question' : 'Finish Quiz'} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSuccess = () => {
    if (!activeModule) return null;
    const passed = quizScore === activeModule.quiz.length; // Strict passing for now

    return (
       <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
         <div className={`mb-6 flex h-24 w-24 items-center justify-center rounded-full ${passed ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}>
            {passed ? <Trophy size={48} /> : <BarChart size={48} />}
         </div>
         <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
           {passed ? 'Module Completed!' : 'Keep Trying'}
         </h2>
         <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
           You scored {quizScore} out of {activeModule.quiz.length}.
         </p>
         
         <div className="mt-8 flex gap-4">
           {!passed && (
             <button onClick={handleStartQuiz} className="rounded-lg border border-slate-300 px-6 py-2.5 font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#252525]">
               Retry Quiz
             </button>
           )}
           <button 
             onClick={() => setView('COURSE_DETAIL')}
             className="rounded-lg bg-slate-900 px-6 py-2.5 font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
           >
             Return to Course
           </button>
         </div>
       </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black">
      {view === 'CATALOG' && renderCatalog()}
      {view === 'COURSE_DETAIL' && renderCourseDetail()}
      {view === 'MODULE' && renderModule()}
      {view === 'QUIZ' && renderQuiz()}
      {view === 'SUCCESS' && renderSuccess()}
    </div>
  );
};

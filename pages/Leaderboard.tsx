import React, { useState } from 'react';
import { MOCK_USERS } from '../constants';
import { Trophy, Medal, Award, Globe, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface LeaderboardProps {
  isDarkMode?: boolean;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ isDarkMode = true }) => {
  const [selectedNiche, setSelectedNiche] = useState<string>('Universal');
  
  // Get unique niches from users + 'Universal'
  const niches = ['Universal', ...Array.from(new Set(MOCK_USERS.map(u => u.niche))).sort()];

  // Filter and sort users
  const filteredUsers = MOCK_USERS.filter(user => 
    selectedNiche === 'Universal' || user.niche === selectedNiche
  ).sort((a, b) => {
    // Sort logic: Rating first, then jobs completed
    if (b.rating !== a.rating) return b.rating - a.rating;
    return b.completedJobs - a.completedJobs;
  });

  // Top 10 for the chart
  const topUsersForChart = filteredUsers.slice(0, 10);
  const chartData = topUsersForChart.map(u => ({
    name: u.name.split(' ')[0],
    jobs: u.completedJobs,
    rating: u.rating
  }));

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Trophy className="text-yellow-500 dark:text-yellow-400" size={24} />;
      case 1: return <Medal className="text-slate-400 dark:text-slate-300" size={24} />;
      case 2: return <Medal className="text-amber-700 dark:text-amber-600" size={24} />;
      default: return <span className="text-lg font-bold text-slate-500">#{index + 1}</span>;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {selectedNiche === 'Universal' ? 'Global Leaderboard' : `${selectedNiche} Leaders`}
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Tracking top performing AI experts across {selectedNiche === 'Universal' ? 'all categories' : 'this niche'}.
          </p>
        </div>
        
        {/* Mobile-friendly niche selector */}
        <div className="flex w-full overflow-x-auto pb-2 md:w-auto">
          <div className="flex gap-2">
            {niches.map(niche => (
              <button
                key={niche}
                onClick={() => setSelectedNiche(niche)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selectedNiche === niche
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-white text-slate-600 hover:bg-slate-50 dark:bg-[#202020] dark:text-slate-400 dark:hover:bg-[#2F2F2F] border border-slate-200 dark:border-slate-800'
                }`}
              >
                {niche === 'Universal' && <Globe size={14} />}
                {niche}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Table Section */}
        <div className="lg:col-span-2">
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="max-h-[800px] overflow-y-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                <thead className="sticky top-0 z-10 bg-slate-50 dark:bg-[#151515]">
                  <tr>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Rank</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Expert</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Niche</th>
                    <th scope="col" className="px-6 py-4 text-right text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredUsers.map((user, index) => (
                    <tr key={user.id} className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center justify-center w-8">
                          {getRankIcon(index)}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center">
                          <img className="h-10 w-10 rounded-full bg-slate-200" src={user.avatar} alt="" loading="lazy" />
                          <div className="ml-4">
                            <div className="flex items-center gap-2">
                              <div className="text-sm font-medium text-slate-900 dark:text-white">{user.name}</div>
                              {user.badge && (
                                <span className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                                  user.badge === 'Gold' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                  user.badge === 'Silver' ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300' :
                                  'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
                                }`}>
                                  {user.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-sm text-slate-500">{user.handle}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                          {user.niche}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{user.rating.toFixed(2)} <span className="text-slate-400 font-normal dark:text-slate-500">/ 5.0</span></div>
                        <div className="text-xs text-slate-500">{user.completedJobs} jobs</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredUsers.length === 0 && (
                <div className="py-12 text-center text-slate-500 dark:text-slate-400">
                  No experts found in this niche.
                </div>
              )}
            </div>
          </div>
          <div className="mt-2 text-center text-xs text-slate-400">
            Showing top {filteredUsers.length} experts
          </div>
        </div>

        {/* Stats Section */}
        <div className="flex flex-col gap-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Top 10 Activity</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke={isDarkMode ? "#64748b" : "#94a3b8"} fontSize={10} tickLine={false} axisLine={false} interval={0} />
                  <YAxis stroke={isDarkMode ? "#64748b" : "#94a3b8"} fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: isDarkMode ? '#1e293b' : '#ffffff', 
                      borderColor: isDarkMode ? '#334155' : '#cbd5e1', 
                      color: isDarkMode ? '#f8fafc' : '#0f172a' 
                    }}
                    cursor={{fill: 'transparent'}}
                  />
                  <Bar dataKey="jobs" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#6366f1' : (isDarkMode ? '#334155' : '#cbd5e1')} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-6 dark:border-indigo-500/20 dark:from-indigo-900/20 dark:to-slate-900">
            <div className="flex items-center gap-3">
              <Award className="text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Pro Tip</h3>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Experts in <strong>{selectedNiche === 'Universal' ? 'NLP & Chatbots' : selectedNiche}</strong> are in high demand this week. Complete your profile certification to boost your rank.
            </p>
            <button className="mt-4 w-full rounded-lg bg-indigo-100 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-600/20 dark:text-indigo-300 dark:hover:bg-indigo-600/30">
              Get Certified
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
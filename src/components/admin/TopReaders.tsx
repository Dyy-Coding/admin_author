import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';
import { mockUsers } from '../../data/mockData';

export default function TopReaders() {
  const readers = mockUsers
    .filter((user) => user.role === 'reader' && user.booksRead)
    .sort((a, b) => (b.booksRead || 0) - (a.booksRead || 0));

  const getMedalIcon = (rank: number) => {
    if (rank === 1)
      return (
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-500/50">
          <Trophy className="w-6 h-6 text-white" />
        </div>
      );
    if (rank === 2)
      return (
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center shadow-lg shadow-slate-400/50">
          <Medal className="w-6 h-6 text-white" />
        </div>
      );
    if (rank === 3)
      return (
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/50">
          <Award className="w-6 h-6 text-white" />
        </div>
      );
    return (
      <div className="w-12 h-12 rounded-2xl bg-slate-700/50 flex items-center justify-center">
        <span className="text-slate-400 font-bold text-lg">{rank}</span>
      </div>
    );
  };

  const getCardStyle = (rank: number) => {
    if (rank === 1)
      return 'bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/30';
    if (rank === 2)
      return 'bg-gradient-to-br from-slate-400/10 to-slate-500/10 border-slate-400/30';
    if (rank === 3)
      return 'bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/30';
    return '';
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Top Readers</h1>
          <p className="text-slate-400">Most active readers on the platform</p>
        </div>
        <select className="px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-white focus:border-purple-500 focus:outline-none">
          <option>All Time</option>
          <option>This Month</option>
          <option>This Week</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {readers.slice(0, 3).map((reader, index) => (
          <div
            key={reader.id}
            className={`relative bg-slate-800/50 backdrop-blur-xl border rounded-3xl p-6 overflow-hidden ${getCardStyle(index + 1)}`}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                {getMedalIcon(index + 1)}
                <div>
                  <p className="text-slate-400 text-xs">Rank #{index + 1}</p>
                  <p className="text-white font-bold text-2xl">{reader.booksRead}</p>
                  <p className="text-slate-400 text-xs">Books Read</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={reader.avatar}
                  alt={reader.name}
                  className="w-14 h-14 rounded-full border-2 border-slate-600"
                />
                <div>
                  <p className="text-white font-bold">{reader.name}</p>
                  <p className="text-slate-400 text-sm">{reader.email}</p>
                </div>
              </div>
            </div>

            {index === 0 && (
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl" />
            )}
          </div>
        ))}
      </div>

      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-slate-700/50">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            Complete Leaderboard
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Rank</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Reader</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Books Read</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Member Since</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Trend</th>
              </tr>
            </thead>
            <tbody>
              {readers.map((reader, index) => (
                <tr
                  key={reader.id}
                  className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors"
                >
                  <td className="p-6">
                    <div className="flex items-center gap-3">
                      {index < 3 ? (
                        <div className="w-8 h-8 flex items-center justify-center">
                          {index === 0 && <Trophy className="w-5 h-5 text-yellow-400" />}
                          {index === 1 && <Medal className="w-5 h-5 text-slate-300" />}
                          {index === 2 && <Award className="w-5 h-5 text-orange-400" />}
                        </div>
                      ) : (
                        <span className="text-slate-400 font-medium w-8 text-center">
                          {index + 1}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={reader.avatar}
                        alt={reader.name}
                        className="w-10 h-10 rounded-full border-2 border-slate-700"
                      />
                      <div>
                        <p className="text-white font-medium">{reader.name}</p>
                        <p className="text-slate-400 text-sm">{reader.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="text-white font-bold text-lg">{reader.booksRead}</span>
                  </td>
                  <td className="p-6">
                    <span className="text-slate-400">{reader.joinedAt}</span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-2 text-green-400">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm font-medium">+{Math.floor(Math.random() * 10) + 1}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { TrendingUp, Download, Users, Eye, BarChart3, BookOpen } from 'lucide-react';
import { mockBooks } from '../../data/mockData';
import StatCard from '../shared/StatCard';

const MONTHS = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
const DOWNLOADS_DATA = [320, 480, 390, 650, 720, 890, 1050];
const READERS_DATA = [210, 340, 290, 460, 530, 680, 790];
const MAX_VAL = Math.max(...DOWNLOADS_DATA);

export default function Analytics() {
  const myBooks = mockBooks.filter((b) => b.author === 'Sarah Chen' && b.status === 'approved');
  const totalDownloads = myBooks.reduce((s, b) => s + b.downloads, 0);
  const totalReaders = myBooks.reduce((s, b) => s + b.readers, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Analytics</h1>
        <p className="text-slate-400">Track your book performance and reader engagement</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Downloads" value={totalDownloads.toLocaleString()} icon={Download} trend="+412 this week" gradientFrom="from-purple-500" gradientTo="to-pink-500" />
        <StatCard title="Total Readers" value={totalReaders.toLocaleString()} icon={Users} trend="+284 this week" gradientFrom="from-blue-500" gradientTo="to-cyan-500" />
        <StatCard title="Avg. Engagement" value="94%" icon={TrendingUp} trend="+5.2% increase" gradientFrom="from-green-500" gradientTo="to-emerald-500" />
        <StatCard title="Approved Books" value={String(myBooks.length)} icon={BookOpen} trend="2 pending" gradientFrom="from-pink-500" gradientTo="to-rose-500" />
      </div>

      {/* Downloads Chart */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-400" />
          Downloads Over Time
        </h2>
        <div className="flex items-end gap-3 h-52">
          {DOWNLOADS_DATA.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-slate-400 text-xs">{val}</span>
              <div
                className="w-full rounded-t-xl bg-gradient-to-t from-purple-500/60 to-purple-400 transition-all duration-500 hover:from-purple-500 hover:to-pink-400"
                style={{ height: `${(val / MAX_VAL) * 170}px` }}
              />
              <span className="text-slate-500 text-xs">{MONTHS[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Readers vs Downloads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-400" />
            Readers Growth
          </h2>
          <div className="flex items-end gap-3 h-40">
            {READERS_DATA.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-xl bg-gradient-to-t from-blue-500/60 to-cyan-400"
                  style={{ height: `${(val / Math.max(...READERS_DATA)) * 130}px` }}
                />
                <span className="text-slate-500 text-xs">{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Top Performing Books</h2>
          <div className="space-y-4">
            {myBooks
              .sort((a, b) => b.downloads - a.downloads)
              .map((book) => (
                <div key={book.id} className="flex items-center gap-4">
                  <img src={book.cover} alt={book.title} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate">{book.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div
                        className="h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${(book.downloads / Math.max(...myBooks.map((b) => b.downloads))) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-slate-400 text-sm">{book.downloads.toLocaleString()}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

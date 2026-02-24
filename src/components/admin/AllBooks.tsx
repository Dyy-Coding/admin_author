import { useState } from 'react';
import { Search, CheckCircle, Clock, XCircle, Filter, BookOpen } from 'lucide-react';
import { mockBooks } from '../../data/mockData';
import { Book } from '../../types';

const STATUS_COLORS: Record<Book['status'], string> = {
  approved: 'bg-green-500/20 border-green-500/30 text-green-400',
  pending: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
  rejected: 'bg-red-500/20 border-red-500/30 text-red-400',
};

const STATUS_ICONS: Record<Book['status'], typeof CheckCircle> = {
  approved: CheckCircle,
  pending: Clock,
  rejected: XCircle,
};

export default function AllBooks() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Book['status'] | 'all'>('all');

  const filtered = mockBooks.filter((b) => {
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || b.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">All Books</h1>
          <p className="text-slate-400">Browse and manage the full book catalog</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-2xl">
          <BookOpen className="w-5 h-5 text-purple-400" />
          <span className="text-white font-bold">{mockBooks.length}</span>
          <span className="text-slate-400 text-sm">total</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books, authors, categories..."
            className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500" />
          {(['all', 'approved', 'pending', 'rejected'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                filter === s
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Books Table */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50">
              <th className="text-left text-slate-400 text-sm font-medium px-6 py-4">Book</th>
              <th className="text-left text-slate-400 text-sm font-medium px-6 py-4">Author</th>
              <th className="text-left text-slate-400 text-sm font-medium px-6 py-4">Category</th>
              <th className="text-left text-slate-400 text-sm font-medium px-6 py-4">Status</th>
              <th className="text-right text-slate-400 text-sm font-medium px-6 py-4">Downloads</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {filtered.map((book) => {
              const StatusIcon = STATUS_ICONS[book.status];
              return (
                <tr key={book.id} className="hover:bg-slate-700/20 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={book.cover} alt={book.title} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <p className="text-white font-medium text-sm">{book.title}</p>
                        <p className="text-slate-500 text-xs">{book.uploadedAt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300 text-sm">{book.author}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-slate-700/50 rounded-full text-slate-300 text-xs">{book.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${STATUS_COLORS[book.status]}`}>
                      <StatusIcon className="w-3 h-3" />
                      <span className="capitalize">{book.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-slate-300 font-medium text-sm">
                    {book.downloads.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500">No books found</p>
          </div>
        )}
      </div>
    </div>
  );
}

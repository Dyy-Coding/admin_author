import { Edit, Trash2, BarChart3, CheckCircle, Clock, XCircle } from 'lucide-react';
import { mockBooks } from '../../data/mockData';

export default function MyBooks() {
  const myBooks = mockBooks.filter((book) => book.author === 'Sarah Chen');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full">
            <CheckCircle className="w-3 h-3 text-green-400" />
            <span className="text-green-400 text-xs font-medium">Approved</span>
          </div>
        );
      case 'pending':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full">
            <Clock className="w-3 h-3 text-yellow-400" />
            <span className="text-yellow-400 text-xs font-medium">Pending</span>
          </div>
        );
      case 'rejected':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full">
            <XCircle className="w-3 h-3 text-red-400" />
            <span className="text-red-400 text-xs font-medium">Rejected</span>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">My Books</h1>
          <p className="text-slate-400">Manage your published and pending books</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-white">{myBooks.length}</p>
          <p className="text-slate-400 text-sm">Total Books</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myBooks.map((book) => (
          <div
            key={book.id}
            className="group bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
              <div className="absolute top-4 right-4">{getStatusBadge(book.status)}</div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-xl mb-1">{book.title}</h3>
                <p className="text-slate-300 text-sm">{book.category}</p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {book.status === 'approved' && (
                <div className="flex items-center justify-between text-sm">
                  <div className="text-center">
                    <p className="text-slate-400">Readers</p>
                    <p className="text-white font-bold text-lg">{book.readers}</p>
                  </div>
                  <div className="w-px h-8 bg-slate-700" />
                  <div className="text-center">
                    <p className="text-slate-400">Downloads</p>
                    <p className="text-white font-bold text-lg">{book.downloads}</p>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2.5 bg-slate-700/50 hover:bg-slate-700 text-white rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 font-medium">
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                {book.status === 'approved' && (
                  <button className="flex-1 px-4 py-2.5 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-300 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 font-medium">
                    <BarChart3 className="w-4 h-4" />
                    Stats
                  </button>
                )}
                <button className="px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300 rounded-xl transition-all duration-300 hover:scale-105">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

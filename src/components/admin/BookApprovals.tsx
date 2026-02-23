import { Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import { mockBooks } from '../../data/mockData';
import { useState } from 'react';

export default function BookApprovals() {
  const [showRejectModal, setShowRejectModal] = useState(false);
  const pendingBooks = mockBooks.filter((book) => book.status === 'pending');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Book Approvals</h1>
          <p className="text-slate-400">Review and approve submitted books</p>
        </div>
        <div className="px-6 py-3 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-yellow-400" />
            <div>
              <p className="text-yellow-400 font-bold text-xl">{pendingBooks.length}</p>
              <p className="text-yellow-200 text-xs">Pending Review</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {pendingBooks.map((book) => (
          <div
            key={book.id}
            className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden hover:border-purple-500/30 transition-all duration-300"
          >
            <div className="flex">
              <div className="relative w-48 h-64 flex-shrink-0">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-800/50" />
              </div>

              <div className="flex-1 p-6 flex flex-col">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{book.title}</h3>
                      <p className="text-slate-400 text-sm">by {book.author}</p>
                    </div>
                    <div className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full">
                      <span className="text-yellow-400 text-xs font-medium">Pending</span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm mb-4 line-clamp-3">{book.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <div className="px-3 py-1 bg-slate-700/50 rounded-full">
                      <span className="text-slate-300 text-xs">{book.category}</span>
                    </div>
                    {book.tags.map((tag, index) => (
                      <div key={index} className="px-3 py-1 bg-slate-700/50 rounded-full">
                        <span className="text-slate-300 text-xs">{tag}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-slate-500 text-xs">Uploaded on {book.uploadedAt}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4">
                  <button className="px-4 py-2.5 bg-slate-700/50 hover:bg-slate-700 text-white rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 text-sm font-medium">
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                  <button className="px-4 py-2.5 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-300 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                  <button
                    onClick={() => setShowRejectModal(true)}
                    className="px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 text-sm font-medium"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showRejectModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Reject Book</h3>
                <p className="text-slate-400 text-sm">Provide a reason for rejection</p>
              </div>
            </div>

            <textarea
              rows={4}
              placeholder="Enter rejection reason..."
              className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all resize-none mb-6"
            />

            <div className="flex gap-3">
              <button
                onClick={() => setShowRejectModal(false)}
                className="flex-1 px-4 py-3 bg-slate-700/50 hover:bg-slate-700 text-white rounded-xl transition-all font-medium"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/50 transition-all font-medium">
                Reject Book
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

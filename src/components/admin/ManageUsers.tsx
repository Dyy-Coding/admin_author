import { Search, MoreVertical, Shield, Edit, Ban, Trash2 } from 'lucide-react';
import { mockUsers } from '../../data/mockData';
import { useState } from 'react';

export default function ManageUsers() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return (
          <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full">
            <span className="text-purple-400 text-xs font-medium">Admin</span>
          </div>
        );
      case 'author':
        return (
          <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full">
            <span className="text-blue-400 text-xs font-medium">Author</span>
          </div>
        );
      case 'reader':
        return (
          <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full">
            <span className="text-green-400 text-xs font-medium">Reader</span>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Manage Users</h1>
          <p className="text-slate-400">View and manage all platform users</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all w-80"
            />
          </div>
          <select className="px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-white focus:border-purple-500 focus:outline-none">
            <option>All Roles</option>
            <option>Admin</option>
            <option>Author</option>
            <option>Reader</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left p-6 text-slate-400 font-medium text-sm">User</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Email</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Role</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Status</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Joined</th>
                <th className="text-left p-6 text-slate-400 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors"
                >
                  <td className="p-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full border-2 border-slate-700"
                      />
                      <span className="text-white font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="text-slate-400">{user.email}</span>
                  </td>
                  <td className="p-6">{getRoleBadge(user.role)}</td>
                  <td className="p-6">
                    {user.status === 'active' ? (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-400" />
                        <span className="text-green-400 text-sm">Active</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-400" />
                        <span className="text-red-400 text-sm">Suspended</span>
                      </div>
                    )}
                  </td>
                  <td className="p-6">
                    <span className="text-slate-400 text-sm">{user.joinedAt}</span>
                  </td>
                  <td className="p-6">
                    <div className="relative">
                      <button
                        onClick={() => setActiveMenu(activeMenu === user.id ? null : user.id)}
                        className="p-2 hover:bg-slate-700/50 rounded-xl transition-colors"
                      >
                        <MoreVertical className="w-5 h-5 text-slate-400" />
                      </button>

                      {activeMenu === user.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700/50 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden z-10">
                          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-700/50 transition-colors">
                            <Edit className="w-4 h-4" />
                            <span className="text-sm">Edit User</span>
                          </button>
                          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-700/50 transition-colors">
                            <Shield className="w-4 h-4" />
                            <span className="text-sm">Change Role</span>
                          </button>
                          <button className="w-full flex items-center gap-3 px-4 py-3 text-yellow-400 hover:bg-slate-700/50 transition-colors">
                            <Ban className="w-4 h-4" />
                            <span className="text-sm">Suspend</span>
                          </button>
                          <button className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-slate-700/50 transition-colors">
                            <Trash2 className="w-4 h-4" />
                            <span className="text-sm">Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-slate-400 text-sm">Showing 5 of 12,483 users</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white hover:border-slate-600 transition-all">
            Previous
          </button>
          <button className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-xl text-purple-400 font-medium">
            1
          </button>
          <button className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white hover:border-slate-600 transition-all">
            2
          </button>
          <button className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white hover:border-slate-600 transition-all">
            3
          </button>
          <button className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white hover:border-slate-600 transition-all">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

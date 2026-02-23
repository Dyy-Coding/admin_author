import { Users, BookOpen, Shield, AlertCircle, Activity, TrendingUp } from 'lucide-react';
import StatCard from '../shared/StatCard';

export default function AdminOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
        <p className="text-slate-400">Monitor and manage the entire platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value="12,483"
          icon={Users}
          trend="+342 this month"
          gradientFrom="from-purple-500"
          gradientTo="to-pink-500"
        />
        <StatCard
          title="Total Books"
          value="2,847"
          icon={BookOpen}
          trend="+127 this month"
          gradientFrom="from-blue-500"
          gradientTo="to-cyan-500"
        />
        <StatCard
          title="Pending Approvals"
          value="24"
          icon={AlertCircle}
          trend="Needs attention"
          gradientFrom="from-yellow-500"
          gradientTo="to-orange-500"
        />
        <StatCard
          title="Authors"
          value="1,234"
          icon={Shield}
          trend="+89 this month"
          gradientFrom="from-green-500"
          gradientTo="to-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              Platform Activity
            </h2>
            <select className="px-4 py-2 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white text-sm focus:border-purple-500 focus:outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">User Registrations</span>
                  <span className="text-white font-bold">2,847</span>
                </div>
                <div className="h-3 bg-slate-900/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Book Uploads</span>
                  <span className="text-white font-bold">1,234</span>
                </div>
                <div className="h-3 bg-slate-900/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: '65%' }} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Total Downloads</span>
                  <span className="text-white font-bold">45,892</span>
                </div>
                <div className="h-3 bg-slate-900/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: '92%' }} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Active Sessions</span>
                  <span className="text-white font-bold">8,234</span>
                </div>
                <div className="h-3 bg-slate-900/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">System Health</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-slate-400 text-sm">Server Status</span>
                </div>
                <span className="text-green-400 font-medium text-sm">Online</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-slate-400 text-sm">Database</span>
                </div>
                <span className="text-green-400 font-medium text-sm">Healthy</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse" />
                  <span className="text-slate-400 text-sm">Storage</span>
                </div>
                <span className="text-yellow-400 font-medium text-sm">78% Used</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-slate-400 text-sm">API Response</span>
                </div>
                <span className="text-green-400 font-medium text-sm">45ms</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 backdrop-blur-xl rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-2xl">+23%</p>
                <p className="text-purple-200 text-sm">Growth this month</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm">
              Platform engagement is at an all-time high. Keep up the great work!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

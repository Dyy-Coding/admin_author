import { Book, Download, Users, TrendingUp } from 'lucide-react';
import StatCard from '../shared/StatCard';
import { mockActivities } from '../../data/mockData';

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Welcome back, Sarah!</h1>
        <p className="text-slate-400">Here's what's happening with your books today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Books"
          value="12"
          icon={Book}
          trend="+2 this month"
          gradientFrom="from-purple-500"
          gradientTo="to-pink-500"
        />
        <StatCard
          title="Total Readers"
          value="3,847"
          icon={Users}
          trend="+284 this week"
          gradientFrom="from-blue-500"
          gradientTo="to-cyan-500"
        />
        <StatCard
          title="Total Downloads"
          value="5,234"
          icon={Download}
          trend="+412 this week"
          gradientFrom="from-pink-500"
          gradientTo="to-rose-500"
        />
        <StatCard
          title="Engagement"
          value="94%"
          icon={TrendingUp}
          trend="+5.2% increase"
          gradientFrom="from-green-500"
          gradientTo="to-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            Performance Overview
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700/30">
              <div>
                <p className="text-white font-medium">The Future of AI</p>
                <p className="text-slate-400 text-sm">1,243 downloads</p>
              </div>
              <div className="text-right">
                <p className="text-green-400 font-bold">+124</p>
                <p className="text-slate-400 text-sm">this week</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700/30">
              <div>
                <p className="text-white font-medium">Space Odyssey 2050</p>
                <p className="text-slate-400 text-sm">3,421 downloads</p>
              </div>
              <div className="text-right">
                <p className="text-green-400 font-bold">+89</p>
                <p className="text-slate-400 text-sm">this week</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700/30">
              <div>
                <p className="text-white font-medium">Digital Minimalism</p>
                <p className="text-slate-400 text-sm">Pending Approval</p>
              </div>
              <div className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full">
                <p className="text-yellow-400 text-sm font-medium">Pending</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {mockActivities.map((activity) => (
              <div key={activity.id} className="flex gap-3">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'upload'
                      ? 'bg-blue-400'
                      : activity.type === 'approval'
                        ? 'bg-green-400'
                        : activity.type === 'download'
                          ? 'bg-purple-400'
                          : 'bg-red-400'
                  }`}
                />
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.message}</p>
                  <p className="text-slate-500 text-xs">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Activity, Cpu, Wifi, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';

interface Metric {
  label: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
}

function MetricBar({ label, value, unit, status }: Metric) {
  const colors = {
    good: { bar: 'from-green-500 to-emerald-500', text: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
    warning: { bar: 'from-yellow-500 to-orange-500', text: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    critical: { bar: 'from-red-500 to-rose-500', text: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
  };
  const c = colors[status];
  return (
    <div className={`p-4 rounded-2xl border ${c.bg}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-white font-medium text-sm">{label}</span>
        <span className={`font-bold ${c.text}`}>{value}{unit}</span>
      </div>
      <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${c.bar} transition-all duration-700`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

const MOCK_LOGS = [
  { time: '14:32:01', level: 'info', msg: 'User #1234 logged in from 192.168.1.1' },
  { time: '14:31:58', level: 'info', msg: 'Book "Space Odyssey 2050" approved by admin' },
  { time: '14:31:45', level: 'warn', msg: 'High memory usage detected: 78%' },
  { time: '14:31:20', level: 'info', msg: 'New user registration: emma2@example.com' },
  { time: '14:31:05', level: 'error', msg: 'Failed API call to Gutendex: timeout' },
  { time: '14:30:50', level: 'info', msg: '347 API requests served in last minute' },
  { time: '14:30:30', level: 'info', msg: 'Database backup completed successfully' },
];

export default function SystemMonitor() {
  const [metrics, setMetrics] = useState<Metric[]>([
    { label: 'CPU Usage', value: 42, unit: '%', status: 'good' },
    { label: 'Memory', value: 78, unit: '%', status: 'warning' },
    { label: 'Disk Usage', value: 55, unit: '%', status: 'good' },
    { label: 'Network I/O', value: 23, unit: '%', status: 'good' },
  ]);
  const [refreshing, setRefreshing] = useState(false);
  const uptime = 99.98;

  const refresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 800));
    setMetrics([
      { label: 'CPU Usage', value: Math.floor(30 + Math.random() * 40), unit: '%', status: 'good' },
      { label: 'Memory', value: Math.floor(60 + Math.random() * 30), unit: '%', status: 'warning' },
      { label: 'Disk Usage', value: Math.floor(45 + Math.random() * 20), unit: '%', status: 'good' },
      { label: 'Network I/O', value: Math.floor(10 + Math.random() * 40), unit: '%', status: 'good' },
    ]);
    setRefreshing(false);
  };

  // Auto-refresh every 30s
  useEffect(() => {
    const id = setInterval(refresh, 30000);
    return () => clearInterval(id);
  }, []);

  const SERVICES = [
    { name: 'API Server', status: true, ping: '12ms' },
    { name: 'Database', status: true, ping: '4ms' },
    { name: 'File Storage', status: true, ping: '28ms' },
    { name: 'Gutendex API', status: false, ping: 'timeout' },
    { name: 'Open Library API', status: true, ping: '145ms' },
    { name: 'Email Service', status: true, ping: '67ms' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">System Monitor</h1>
          <p className="text-slate-400">Real-time platform health and performance</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-2xl">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-medium">{uptime}% uptime</span>
          </div>
          <button
            onClick={refresh}
            className={`p-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-slate-400 hover:text-white hover:border-purple-500/40 transition-all ${refreshing ? 'animate-spin' : ''}`}
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Metrics */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-4">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Cpu className="w-5 h-5 text-purple-400" /> System Resources
          </h2>
          {metrics.map((m) => <MetricBar key={m.label} {...m} />)}
        </div>

        {/* Services */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-4">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Wifi className="w-5 h-5 text-blue-400" /> Services Status
          </h2>
          <div className="space-y-3">
            {SERVICES.map(({ name, status, ping }) => (
              <div key={name} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-2xl border border-slate-700/30">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${status ? 'bg-green-400' : 'bg-red-400'} shadow-[0_0_6px] ${status ? 'shadow-green-400/60' : 'shadow-red-400/60'}`} />
                  <span className="text-white text-sm font-medium">{name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium ${status ? 'text-green-400' : 'text-red-400'}`}>{ping}</span>
                  {!status && <AlertTriangle className="w-3.5 h-3.5 text-red-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
        <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-pink-400" /> Live Activity Log
        </h2>
        <div className="space-y-2 font-mono text-xs">
          {MOCK_LOGS.map((log, i) => (
            <div key={i} className="flex gap-4 p-3 bg-slate-900/50 rounded-xl border border-slate-700/20">
              <span className="text-slate-500 flex-shrink-0">{log.time}</span>
              <span className={`flex-shrink-0 uppercase font-bold w-10 ${log.level === 'error' ? 'text-red-400' : log.level === 'warn' ? 'text-yellow-400' : 'text-green-400'}`}>
                {log.level}
              </span>
              <span className="text-slate-300">{log.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

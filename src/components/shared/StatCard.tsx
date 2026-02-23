import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  gradientFrom: string;
  gradientTo: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  gradientFrom,
  gradientTo,
}: StatCardProps) {
  return (
    <div className="group relative bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 hover:border-purple-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${gradientFrom} ${gradientTo}`}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-slate-400 text-sm font-medium mb-2">{title}</p>
          <h3 className="text-white text-4xl font-bold mb-2">{value}</h3>
          {trend && (
            <p className="text-green-400 text-sm font-medium flex items-center gap-1">
              <span>↗</span>
              {trend}
            </p>
          )}
        </div>

        <div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
}

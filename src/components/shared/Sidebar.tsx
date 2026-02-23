import { LucideIcon } from 'lucide-react';

interface SidebarProps {
  items: {
    icon: LucideIcon;
    label: string;
    active?: boolean;
    onClick: () => void;
  }[];
  role: 'author' | 'admin';
}

export default function Sidebar({ items, role }: SidebarProps) {
  return (
    <aside className="w-72 h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 border-r border-slate-700/50 backdrop-blur-xl flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-lg">BookHub</h1>
            <p className="text-slate-400 text-xs capitalize">{role} Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.onClick}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                item.active
                  ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white shadow-lg shadow-purple-500/20 border border-purple-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform duration-300 ${
                  item.active ? 'scale-110' : 'group-hover:scale-110'
                }`}
              />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <img
              src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-purple-500/50"
            />
            <div className="flex-1">
              <p className="text-white font-medium text-sm">Sarah Chen</p>
              <p className="text-slate-400 text-xs">sarah@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

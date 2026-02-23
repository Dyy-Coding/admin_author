import { useState } from 'react';
import {
  LayoutDashboard,
  Upload,
  BookOpen,
  BarChart3,
  User,
  Settings,
  Users,
  CheckSquare,
  Layers,
  Trophy,
  Activity,
  ArrowLeftRight,
} from 'lucide-react';
import Sidebar from './components/shared/Sidebar';
import DashboardOverview from './components/author/DashboardOverview';
import UploadBook from './components/author/UploadBook';
import MyBooks from './components/author/MyBooks';
import AdminOverview from './components/admin/AdminOverview';
import ManageUsers from './components/admin/ManageUsers';
import BookApprovals from './components/admin/BookApprovals';
import TopReaders from './components/admin/TopReaders';
import { Role } from './types';

function App() {
  const [role, setRole] = useState<Role>('author');
  const [activeView, setActiveView] = useState('dashboard');

  const authorNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', view: 'dashboard' },
    { icon: Upload, label: 'Upload Book', view: 'upload' },
    { icon: BookOpen, label: 'My Books', view: 'mybooks' },
    { icon: BarChart3, label: 'Analytics', view: 'analytics' },
    { icon: User, label: 'Profile', view: 'profile' },
    { icon: Settings, label: 'Settings', view: 'settings' },
  ];

  const adminNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', view: 'dashboard' },
    { icon: Users, label: 'Users', view: 'users' },
    { icon: CheckSquare, label: 'Book Approvals', view: 'approvals' },
    { icon: Layers, label: 'Categories', view: 'categories' },
    { icon: BookOpen, label: 'All Books', view: 'allbooks' },
    { icon: Trophy, label: 'Top Readers', view: 'topreaders' },
    { icon: Activity, label: 'System Monitor', view: 'monitor' },
    { icon: Settings, label: 'Settings', view: 'settings' },
  ];

  const navItems = role === 'author' ? authorNavItems : adminNavItems;

  const renderContent = () => {
    if (role === 'author') {
      switch (activeView) {
        case 'dashboard':
          return <DashboardOverview />;
        case 'upload':
          return <UploadBook />;
        case 'mybooks':
          return <MyBooks />;
        default:
          return (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <BarChart3 className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Coming Soon</h2>
                <p className="text-slate-400">This feature is under development</p>
              </div>
            </div>
          );
      }
    } else {
      switch (activeView) {
        case 'dashboard':
          return <AdminOverview />;
        case 'users':
          return <ManageUsers />;
        case 'approvals':
          return <BookApprovals />;
        case 'topreaders':
          return <TopReaders />;
        default:
          return (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Activity className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Coming Soon</h2>
                <p className="text-slate-400">This feature is under development</p>
              </div>
            </div>
          );
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar
        items={navItems.map((item) => ({
          ...item,
          active: activeView === item.view,
          onClick: () => setActiveView(item.view),
        }))}
        role={role}
      />

      <button
        onClick={() => {
          setRole(role === 'author' ? 'admin' : 'author');
          setActiveView('dashboard');
        }}
        className="fixed top-6 right-6 z-50 px-6 py-3 bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 hover:border-purple-500/50 rounded-2xl text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-105 flex items-center gap-3 group"
      >
        <ArrowLeftRight className="w-5 h-5 text-purple-400 group-hover:rotate-180 transition-transform duration-300" />
        Switch to {role === 'author' ? 'Admin' : 'Author'} View
      </button>

      <main className="ml-72 p-8 min-h-screen">{renderContent()}</main>
    </div>
  );
}

export default App;

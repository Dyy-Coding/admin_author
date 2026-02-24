import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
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
  Globe,
  LogOut,
} from 'lucide-react';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardOverview from './components/author/DashboardOverview';
import UploadBook from './components/author/UploadBook';
import MyBooks from './components/author/MyBooks';
import Analytics from './components/author/Analytics';
import Profile from './components/author/Profile';
import AuthorSettings from './components/author/Settings';
import AdminOverview from './components/admin/AdminOverview';
import ManageUsers from './components/admin/ManageUsers';
import BookApprovals from './components/admin/BookApprovals';
import TopReaders from './components/admin/TopReaders';
import Categories from './components/admin/Categories';
import AllBooks from './components/admin/AllBooks';
import SystemMonitor from './components/admin/SystemMonitor';
import BrowseBooks from './components/shared/BrowseBooks';

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState(
    user?.role === 'reader' ? 'browse' : 'dashboard'
  );

  const handleLogout = () => { logout(); navigate('/login'); };

  const authorNav = [
    { icon: LayoutDashboard, label: 'Dashboard', view: 'dashboard' },
    { icon: Upload, label: 'Upload Book', view: 'upload' },
    { icon: BookOpen, label: 'My Books', view: 'mybooks' },
    { icon: BarChart3, label: 'Analytics', view: 'analytics' },
    { icon: Globe, label: 'Browse', view: 'browse' },
    { icon: User, label: 'Profile', view: 'profile' },
    { icon: Settings, label: 'Settings', view: 'settings' },
  ];
  const adminNav = [
    { icon: LayoutDashboard, label: 'Dashboard', view: 'dashboard' },
    { icon: Users, label: 'Users', view: 'users' },
    { icon: CheckSquare, label: 'Book Approvals', view: 'approvals' },
    { icon: Layers, label: 'Categories', view: 'categories' },
    { icon: BookOpen, label: 'All Books', view: 'allbooks' },
    { icon: Trophy, label: 'Top Readers', view: 'topreaders' },
    { icon: Globe, label: 'Browse', view: 'browse' },
    { icon: Activity, label: 'System Monitor', view: 'monitor' },
    { icon: Settings, label: 'Settings', view: 'settings' },
  ];
  const readerNav = [
    { icon: Globe, label: 'Browse Books', view: 'browse' },
    { icon: User, label: 'Profile', view: 'profile' },
    { icon: Settings, label: 'Settings', view: 'settings' },
  ];

  const navItems =
    user?.role === 'admin' ? adminNav : user?.role === 'author' ? authorNav : readerNav;

  const renderView = () => {
    if (user?.role === 'author') {
      switch (activeView) {
        case 'dashboard': return <DashboardOverview />;
        case 'upload': return <UploadBook />;
        case 'mybooks': return <MyBooks />;
        case 'analytics': return <Analytics />;
        case 'browse': return <BrowseBooks />;
        case 'profile': return <Profile />;
        case 'settings': return <AuthorSettings />;
      }
    }
    if (user?.role === 'admin') {
      switch (activeView) {
        case 'dashboard': return <AdminOverview />;
        case 'users': return <ManageUsers />;
        case 'approvals': return <BookApprovals />;
        case 'categories': return <Categories />;
        case 'allbooks': return <AllBooks />;
        case 'topreaders': return <TopReaders />;
        case 'browse': return <BrowseBooks />;
        case 'monitor': return <SystemMonitor />;
        case 'settings': return <AuthorSettings />;
      }
    }
    if (activeView === 'settings') return <AuthorSettings />;
    return <BrowseBooks />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <aside className="w-72 h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 border-r border-slate-700/50 backdrop-blur-xl flex flex-col fixed left-0 top-0 z-40">
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">BookHub</h1>
              <p className="text-slate-400 text-xs capitalize">{user?.role} Portal</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const active = activeView === item.view;
            return (
              <button
                key={idx}
                onClick={() => setActiveView(item.view)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                  active
                    ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white shadow-lg shadow-purple-500/20 border border-purple-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-300 ${
                    active ? 'scale-110 text-purple-400' : 'group-hover:scale-110'
                  }`}
                />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-700/50 space-y-3">
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-10 h-10 rounded-full border-2 border-purple-500/50 object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">{user?.name}</p>
                <p className="text-slate-400 text-xs truncate capitalize">{user?.role}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all group"
          >
            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>
      <main className="ml-72 p-8 min-h-screen">{renderView()}</main>
    </div>
  );
}

function ProtectedRoute({ roles, children }: { roles?: string[]; children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && user && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function RootRedirect() {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role === 'admin') return <Navigate to="/admin" replace />;
  if (user?.role === 'author') return <Navigate to="/author" replace />;
  return <Navigate to="/browse" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/author/*"
        element={<ProtectedRoute roles={['author', 'admin']}><DashboardLayout /></ProtectedRoute>}
      />
      <Route
        path="/admin/*"
        element={<ProtectedRoute roles={['admin']}><DashboardLayout /></ProtectedRoute>}
      />
      <Route
        path="/browse"
        element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}
      />
      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}


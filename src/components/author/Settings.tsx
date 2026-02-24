import { useState } from 'react';
import { Bell, Shield, Palette, Globe, Trash2, Save, Eye, EyeOff, Lock } from 'lucide-react';

interface ToggleProps {
  enabled: boolean;
  onChange: () => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-all duration-300 ${enabled ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-slate-700'}`}
    >
      <div
        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${enabled ? 'left-7' : 'left-1'}`}
      />
    </button>
  );
}

export default function Settings() {
  const [notifications, setNotifications] = useState({
    newReader: true,
    bookApproved: true,
    weeklyReport: false,
    newComment: true,
  });
  const [privacy, setPrivacy] = useState({ showProfile: true, showStats: true });
  const [showOldPw, setShowOldPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);

  const save = (section: string) => {
    setSaved(section);
    setTimeout(() => setSaved(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-5">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-400" /> Notifications
          </h2>
          {[
            { key: 'newReader' as const, label: 'New Reader', desc: 'When someone starts reading your book' },
            { key: 'bookApproved' as const, label: 'Book Approved', desc: 'When admin approves your submission' },
            { key: 'weeklyReport' as const, label: 'Weekly Report', desc: 'Weekly analytics summary email' },
            { key: 'newComment' as const, label: 'New Comment', desc: 'When someone comments on your book' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2 border-b border-slate-700/30 last:border-0">
              <div>
                <p className="text-white font-medium text-sm">{label}</p>
                <p className="text-slate-500 text-xs">{desc}</p>
              </div>
              <Toggle enabled={notifications[key]} onChange={() => setNotifications((p) => ({ ...p, [key]: !p[key] }))} />
            </div>
          ))}
          <button
            onClick={() => save('notifications')}
            className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
          >
            <Save className="w-4 h-4" />
            {saved === 'notifications' ? 'Saved!' : 'Save Notifications'}
          </button>
        </div>

        {/* Privacy */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-5">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" /> Privacy
          </h2>
          {[
            { key: 'showProfile' as const, label: 'Public Profile', desc: 'Make your profile visible to readers' },
            { key: 'showStats' as const, label: 'Show Statistics', desc: 'Display download counts on books' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2 border-b border-slate-700/30 last:border-0">
              <div>
                <p className="text-white font-medium text-sm">{label}</p>
                <p className="text-slate-500 text-xs">{desc}</p>
              </div>
              <Toggle enabled={privacy[key]} onChange={() => setPrivacy((p) => ({ ...p, [key]: !p[key] }))} />
            </div>
          ))}
          <div className="pt-2">
            <p className="text-slate-400 text-sm mb-3 flex items-center gap-2"><Globe className="w-4 h-4" /> Preferred Language</p>
            <select className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white focus:border-purple-500 focus:outline-none transition-all">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>Japanese</option>
            </select>
          </div>
          <div className="pt-1">
            <p className="text-slate-400 text-sm mb-3 flex items-center gap-2"><Palette className="w-4 h-4" /> Theme</p>
            <div className="flex gap-3">
              {['Dark', 'System', 'Light'].map((t) => (
                <button
                  key={t}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${t === 'Dark' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-slate-700/50 text-slate-400 hover:text-white'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-5">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Lock className="w-5 h-5 text-green-400" /> Change Password
          </h2>
          <div className="space-y-4">
            {[
              { label: 'Current Password', show: showOldPw, toggle: () => setShowOldPw(!showOldPw) },
              { label: 'New Password', show: showNewPw, toggle: () => setShowNewPw(!showNewPw) },
              { label: 'Confirm New Password', show: showNewPw, toggle: () => setShowNewPw(!showNewPw) },
            ].map(({ label, show, toggle }) => (
              <div key={label}>
                <label className="text-slate-400 text-sm mb-2 block">{label}</label>
                <div className="relative">
                  <input
                    type={show ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all pr-12"
                  />
                  <button type="button" onClick={toggle} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                    {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => save('password')}
            className="w-full py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all"
          >
            <Save className="w-4 h-4" />
            {saved === 'password' ? 'Saved!' : 'Update Password'}
          </button>
        </div>

        {/* Danger Zone */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-red-500/30 rounded-3xl p-6 space-y-5">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-red-400" /> Danger Zone
          </h2>
          <div className="space-y-3">
            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl">
              <p className="text-white font-medium text-sm mb-1">Delete All Books</p>
              <p className="text-slate-400 text-xs mb-3">Permanently remove all your uploaded books. This cannot be undone.</p>
              <button className="px-4 py-2 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 transition-all">
                Delete All Books
              </button>
            </div>
            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl">
              <p className="text-white font-medium text-sm mb-1">Delete Account</p>
              <p className="text-slate-400 text-xs mb-3">Permanently delete your account and all associated data.</p>
              <button className="px-4 py-2 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 transition-all">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Camera, Twitter, Globe, Github, Save, BookOpen, Users, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [bio, setBio] = useState('Passionate writer and tech enthusiast. Exploring the intersection of technology and human experience.');
  const [website, setWebsite] = useState('https://sarahchen.dev');
  const [twitter, setTwitter] = useState('@sarahchen');
  const [github, setGithub] = useState('sarahchen');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">My Profile</h1>
        <p className="text-slate-400">Manage your public profile and social links</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 text-center">
            <div className="relative inline-block mb-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-24 h-24 rounded-2xl border-4 border-purple-500/30 object-cover"
              />
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white">{user?.name}</h2>
            <p className="text-purple-400 text-sm capitalize mb-4">{user?.role}</p>
            <p className="text-slate-400 text-sm">{user?.email}</p>
          </div>

          {/* Stats */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-4">
            <h3 className="text-white font-bold">Author Stats</h3>
            {[
              { icon: BookOpen, label: 'Books Published', value: '3' },
              { icon: Users, label: 'Total Readers', value: '3,847' },
              { icon: Download, label: 'Total Downloads', value: '5,234' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-slate-400 text-sm">{label}</span>
                </div>
                <span className="text-white font-bold">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-5">
            <h3 className="text-white font-bold text-lg">Edit Profile</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-slate-400 text-sm mb-2 block">Full Name</label>
                <input
                  defaultValue={user?.name}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                />
              </div>
              <div>
                <label className="text-slate-400 text-sm mb-2 block">Email</label>
                <input
                  defaultValue={user?.email}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 text-sm mb-2 block">Bio</label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white resize-none focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <h4 className="text-white font-medium">Social Links</h4>
              {[
                { icon: Globe, label: 'Website', value: website, setter: setWebsite, placeholder: 'https://yoursite.com' },
                { icon: Twitter, label: 'Twitter', value: twitter, setter: setTwitter, placeholder: '@handle' },
                { icon: Github, label: 'GitHub', value: github, setter: setGithub, placeholder: 'username' },
              ].map(({ icon: Icon, label, value, setter, placeholder }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={placeholder}
                    className="flex-1 px-4 py-2.5 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleSave}
              className={`w-full py-3.5 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] ${
                saved
                  ? 'bg-green-500 text-white'
                  : 'bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white hover:shadow-2xl hover:shadow-purple-500/40'
              }`}
            >
              <Save className="w-4 h-4" />
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Plus, Edit, Trash2, BookOpen, Layers } from 'lucide-react';
import { mockCategories } from '../../data/mockData';

export default function Categories() {
  const [categories, setCategories] = useState(mockCategories);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('📁');

  const addCategory = () => {
    if (!newName.trim()) return;
    setCategories((prev) => [
      ...prev,
      { id: String(Date.now()), name: newName.trim(), icon: newIcon, count: 0 },
    ]);
    setNewName('');
    setShowAdd(false);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const ICON_OPTIONS = ['📚', '💻', '🚀', '🎨', '💡', '🌍', '📖', '🔬', '🎭', '📁'];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Categories</h1>
          <p className="text-slate-400">Manage book categories and genres</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl flex items-center gap-2 hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          Add Category
        </button>
      </div>

      {/* Add Category Modal */}
      {showAdd && (
        <div className="bg-slate-800/80 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-6 space-y-4">
          <h3 className="text-white font-bold text-lg flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-400" /> New Category
          </h3>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-slate-400 text-sm mb-2 block">Category Name</label>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Romance"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>
            <div>
              <label className="text-slate-400 text-sm mb-2 block">Icon</label>
              <select
                value={newIcon}
                onChange={(e) => setNewIcon(e.target.value)}
                className="px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white focus:border-purple-500 focus:outline-none transition-all text-xl"
              >
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>{ic}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={addCategory}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              Create
            </button>
            <button
              onClick={() => setShowAdd(false)}
              className="px-6 py-2.5 bg-slate-700/50 text-slate-300 font-semibold rounded-xl hover:bg-slate-700 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="group bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 hover:border-purple-500/30 rounded-3xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/20 flex items-center justify-center text-3xl">
                {cat.icon}
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-7 h-7 rounded-lg bg-slate-700/50 flex items-center justify-center hover:bg-slate-700 transition-all">
                  <Edit className="w-3 h-3 text-slate-400" />
                </button>
                <button
                  onClick={() => deleteCategory(cat.id)}
                  className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center hover:bg-red-500/30 transition-all"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                </button>
              </div>
            </div>
            <h3 className="text-white font-bold text-lg mb-1">{cat.name}</h3>
            <div className="flex items-center gap-1 text-slate-400 text-sm">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{cat.count} books</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

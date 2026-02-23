import { useState } from 'react';
import { Upload, Image, FileText, Tag, Sparkles } from 'lucide-react';

export default function UploadBook() {
  const [dragActive, setDragActive] = useState(false);
  const [coverDragActive, setCoverDragActive] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Upload New Book</h1>
        <p className="text-slate-400">Share your knowledge with the world</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div
            className={`relative bg-slate-800/50 backdrop-blur-xl border-2 border-dashed rounded-3xl p-12 transition-all duration-300 ${
              dragActive
                ? 'border-purple-500 bg-purple-500/10 shadow-2xl shadow-purple-500/20'
                : 'border-slate-700/50 hover:border-slate-600'
            }`}
            onDragEnter={() => setDragActive(true)}
            onDragLeave={() => setDragActive(false)}
            onDragOver={(e) => e.preventDefault()}
          >
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-lg shadow-purple-500/50">
                <Upload className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Drop your PDF here</h3>
              <p className="text-slate-400 mb-6">or click to browse from your device</p>
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
                Browse Files
              </button>
              <p className="text-slate-500 text-sm mt-4">Supported: PDF up to 50MB</p>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 space-y-6">
            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-3">
                <FileText className="w-4 h-4 text-purple-400" />
                Book Title
              </label>
              <input
                type="text"
                placeholder="Enter your book title"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-3">
                <FileText className="w-4 h-4 text-purple-400" />
                Description
              </label>
              <textarea
                rows={5}
                placeholder="Describe your book..."
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-white font-medium mb-3">
                  <FileText className="w-4 h-4 text-purple-400" />
                  Category
                </label>
                <select className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all">
                  <option>Technology</option>
                  <option>Science Fiction</option>
                  <option>Self-Help</option>
                  <option>Business</option>
                  <option>Art & Design</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 text-white font-medium mb-3">
                  <Tag className="w-4 h-4 text-purple-400" />
                  Tags
                </label>
                <input
                  type="text"
                  placeholder="AI, Future, Tech"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div
            className={`bg-slate-800/50 backdrop-blur-xl border-2 border-dashed rounded-3xl p-6 transition-all duration-300 ${
              coverDragActive
                ? 'border-purple-500 bg-purple-500/10 shadow-2xl shadow-purple-500/20'
                : 'border-slate-700/50 hover:border-slate-600'
            }`}
            onDragEnter={() => setCoverDragActive(true)}
            onDragLeave={() => setCoverDragActive(false)}
            onDragOver={(e) => e.preventDefault()}
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/50">
                <Image className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Book Cover</h3>
              <p className="text-slate-400 text-sm mb-4">Upload cover image</p>
              <button className="px-4 py-2 bg-slate-700/50 text-white text-sm font-medium rounded-xl hover:bg-slate-700 transition-all">
                Choose Image
              </button>
              <p className="text-slate-500 text-xs mt-3">PNG, JPG up to 5MB</p>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
            <h3 className="text-white font-bold mb-4">Publishing Tips</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <Sparkles className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-slate-400 text-sm">Use a clear, descriptive title</p>
              </div>
              <div className="flex gap-3">
                <Sparkles className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-slate-400 text-sm">Add relevant tags for discovery</p>
              </div>
              <div className="flex gap-3">
                <Sparkles className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-slate-400 text-sm">High-quality cover increases engagement</p>
              </div>
              <div className="flex gap-3">
                <Sparkles className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-slate-400 text-sm">Approval usually takes 24-48 hours</p>
              </div>
            </div>
          </div>

          <button className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
            <Upload className="w-5 h-5" />
            Publish Book
          </button>
        </div>
      </div>
    </div>
  );
}

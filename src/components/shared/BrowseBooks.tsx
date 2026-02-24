import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Search, Book, Download, ExternalLink, ChevronLeft, ChevronRight, Loader2, Globe } from 'lucide-react';

interface GutendexBook {
  id: number;
  title: string;
  authors: { name: string }[];
  subjects: string[];
  languages: string[];
  download_count: number;
  formats: Record<string, string>;
}

interface GutendexResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: GutendexBook[];
}

const GUTENDEX_BASE = 'https://gutendex.com/books';

export default function BrowseBooks() {
  const [books, setBooks] = useState<GutendexBook[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [source, setSource] = useState<'gutendex' | 'openlibrary'>('gutendex');

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      if (source === 'gutendex') {
        const params: Record<string, string | number> = { page };
        if (query) params.search = query;
        const { data } = await axios.get<GutendexResponse>(GUTENDEX_BASE, { params });
        setBooks(data.results);
        setTotal(data.count);
      } else {
        // Open Library search
        const q = query || 'bestseller';
        const { data } = await axios.get('https://openlibrary.org/search.json', {
          params: { q, page, limit: 12 },
        });
        // Map Open Library format to our display model
        const mapped: GutendexBook[] = (data.docs || []).slice(0, 12).map((b: Record<string, unknown>) => ({
          id: b.key as number,
          title: b.title as string,
          authors: ((b.author_name as string[]) || []).map((n: string) => ({ name: n })),
          subjects: (b.subject as string[]) || [],
          languages: (b.language as string[]) || ['en'],
          download_count: (b.readinglog_count as number) || 0,
          formats: b.cover_i
            ? { 'image/jpeg': `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` }
            : {},
        }));
        setBooks(mapped);
        setTotal(data.numFound || 0);
      }
    } catch {
      setError('Failed to fetch books. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [query, page, source]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setQuery(search);
  };

  const getCover = (book: GutendexBook) => {
    return (
      book.formats['image/jpeg'] ||
      book.formats['image/png'] ||
      `https://picsum.photos/seed/${book.id}/300/400`
    );
  };

  const getReadLink = (book: GutendexBook) => {
    return (
      book.formats['text/html; charset=utf-8'] ||
      book.formats['text/html'] ||
      book.formats['application/epub+zip'] ||
      `https://www.gutenberg.org/ebooks/${book.id}`
    );
  };

  const TOTAL_PAGES = Math.ceil(Math.min(total, 10000) / 32);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Browse Books</h1>
        <p className="text-slate-400">
          Explore {total.toLocaleString()}+ books from Project Gutenberg & Open Library
        </p>
      </div>

      {/* Source Toggle + Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          {(['gutendex', 'openlibrary'] as const).map((s) => (
            <button
              key={s}
              onClick={() => { setSource(s); setPage(1); }}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                source === s
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4" />
              {s === 'gutendex' ? 'Project Gutenberg' : 'Open Library'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearch} className="flex-1 flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, authors, subjects..."
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-purple-500/30 transition-all hover:scale-105"
          >
            Search
          </button>
        </form>
      </div>

      {/* Error */}
      {error && (
        <div className="px-5 py-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
          <p className="text-slate-400">Fetching books...</p>
        </div>
      ) : (
        <>
          {/* Book Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {books.map((book) => (
              <div
                key={book.id}
                className="group bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 hover:border-purple-500/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1"
              >
                <div className="relative h-44 overflow-hidden bg-slate-700/50">
                  <img
                    src={getCover(book)}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${book.id}/300/400`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-xs">
                    <Download className="w-3 h-3" />
                    {book.download_count.toLocaleString()}
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-white font-medium text-xs leading-tight line-clamp-2 mb-1">{book.title}</h3>
                  <p className="text-slate-500 text-xs truncate">{book.authors[0]?.name || 'Unknown'}</p>
                  <div className="mt-2 flex gap-1">
                    <a
                      href={getReadLink(book)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-300 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all"
                    >
                      <Book className="w-3 h-3" /> Read
                    </a>
                    <a
                      href={`https://www.gutenberg.org/ebooks/${book.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 bg-slate-700/50 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-all"
                    >
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {books.length === 0 && !loading && (
            <div className="text-center py-24">
              <Book className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">No books found. Try a different search.</p>
            </div>
          )}

          {/* Pagination */}
          {books.length > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">
                Page <span className="text-white font-bold">{page}</span> of{' '}
                <span className="text-white font-bold">{TOTAL_PAGES.toLocaleString()}</span>
                {' '}· {total.toLocaleString()} books total
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white hover:border-purple-500/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page >= TOTAL_PAGES}
                  className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white hover:border-purple-500/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

import { useState, useReducer, useMemo, useCallback } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import { favReducer } from './reducer/favReducer';

export default function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [favorites, dispatch] = useReducer(favReducer, JSON.parse(localStorage.getItem('favs')) || []);
  const [search, setSearch] = useState('');

  // Requirement #7: useMemo for filtering
  const filteredPhotos = useMemo(() => 
    photos.filter(p => p.author.toLowerCase().includes(search.toLowerCase())), 
    [photos, search]
  );

  // Requirement #7: useCallback for search handler
  const handleSearch = useCallback((e) => setSearch(e.target.value), []);

  if (loading) return <div className="flex h-screen items-center justify-center text-2xl font-bold">Loading Gallery...</div>;
  if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;

  return (
    <div className="p-6 bg-slate-50 min-h-screen font-sans">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-indigo-600">Celebrare Photo Gallery</h1>
      
      {/* Requirement #4: Search Input */}
      <div className="max-w-xl mx-auto mb-12">
        <input 
          type="text" 
          placeholder="Search by author name..." 
          className="w-full p-4 border-2 border-indigo-100 rounded-2xl shadow-sm focus:border-indigo-500 outline-none transition-all"
          onChange={handleSearch}
        />
      </div>
      
      {/* Requirement #3: Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredPhotos.map(p => {
          const isFav = favorites.find(f => f.id === p.id);
          return (
            <div key={p.id} className="bg-white p-4 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <img 
                src={p.download_url} 
                className="h-52 w-full object-cover rounded-2xl" 
                alt={p.author} 
                loading="lazy"
              />
              <div className="flex justify-between items-center mt-5 px-1">
                <p className="font-bold text-gray-700 truncate mr-2">{p.author}</p>
                <button 
                  onClick={() => dispatch({ type: 'TOGGLE', payload: p })}
                  className="text-2xl hover:scale-125 transition-transform"
                >
                  {isFav ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

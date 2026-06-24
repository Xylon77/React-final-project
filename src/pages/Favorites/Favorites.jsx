import { useFavorites } from '../../context/FavoritesContext';

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-6 text-white">
      {/* ... header ... */}
      
      {/* REPOSITORIES SECTION */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-teal-400">Repositories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {favorites.repos.map(repo => (
            <div key={repo.id} className="p-4 bg-slate-900 rounded-lg flex justify-between">
              <div>
                <h4 className="font-bold">{repo.name}</h4>
              </div>
              {/* This button links this page back to the Context logic */}
              <button 
                onClick={() => toggleFavorite('repos', repo)}
                className="text-red-400 text-xs"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>
      {/* Repeat for users... */}
    </div>
  );
}
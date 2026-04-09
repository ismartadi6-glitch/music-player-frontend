import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import { useData } from '../context/DataContext';
import { usePlayer } from '../context/PlayerContext';

const categories = ["Podcasts", "Music", "Live Events"];

const PlayButtonSolid = () => (
  <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path>
  </svg>
);

const Search = () => {
  const [headerAlpha, setHeaderAlpha] = useState(0);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { songsData } = useData();
  const { playSong, currentSong, isPlaying } = usePlayer();

  const handleScroll = (e) => {
    const scrollY = e.target.scrollTop;
    const alpha = Math.min(scrollY / 150, 1);
    setHeaderAlpha(alpha);
  };

  const handlePlaySong = (song, list) => {
    playSong(song, list);
  };

  const filteredSongs = songsData.filter(song => {
    if (!query) return false;
    const lowerQuery = query.toLowerCase();
    return (
      (song.name && song.name.toLowerCase().includes(lowerQuery)) ||
      (song.artist && song.artist.toLowerCase().includes(lowerQuery)) ||
      (song.album && song.album.toLowerCase().includes(lowerQuery)) ||
      (song.language && song.language.toLowerCase().includes(lowerQuery)) ||
      (song.genre && song.genre.toLowerCase().includes(lowerQuery)) ||
      (song.desc && song.desc.toLowerCase().includes(lowerQuery))
    );
  });

  return (
    <div 
      className="flex-1 overflow-y-auto bg-[#121212] ml-2 mt-2 rounded-xl mb-2 relative custom-scrollbar"
      onScroll={handleScroll}
    >
      <TopNav headerAlpha={headerAlpha} />
      
      <div className="px-6 pb-24 pt-4">
        {/* Search Input */}
        <div className="mb-10 flex items-center bg-[#242424] rounded-full px-4 py-3 w-full max-w-md shadow-lg border border-transparent focus-within:border-white transition-all group">
          <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="#b3b3b3" className="mr-3 group-focus-within:fill-white">
            <path d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.058l4.353 4.353a1 1 0 1 0 1.414-1.414l-4.344-4.344a9.157 9.157 0 0 0 2.077-5.816c0-5.14-4.226-9.28-9.407-9.28zm-7.407 9.279c0-4.006 3.302-7.28 7.407-7.28s7.407 3.274 7.407 7.28-3.302 7.279-7.407 7.279-7.407-3.273-7.407-7.279z"></path>
          </svg>
          <input 
            type="text" 
            placeholder="What do you want to listen to?" 
            className="bg-transparent border-none text-white outline-none w-full placeholder-gray-400 font-medium text-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button onClick={() => setQuery('')} className="ml-2 text-gray-400 hover:text-white transition">
              <svg role="img" height="16" width="16" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path d="M1.47 1.47a.75.75 0 0 1 1.06 0L8 6.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L9.06 8l5.47 5.47a.75.75 0 1 1-1.06 1.06L8 9.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L6.94 8 1.47 2.53a.75.75 0 0 1 0-1.06z"></path></svg>
            </button>
          )}
        </div>

        {query ? (
          <div>
            <h2 className="text-white text-2xl font-bold mb-6">Search results for "{query}"</h2>
            {filteredSongs.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {filteredSongs.map((song) => {
                  const isCurrentlyPlaying = currentSong?._id === song._id && isPlaying;
                  return (
                    <div 
                      key={song._id}
                      className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition duration-300 cursor-pointer group relative flex flex-col"
                      onClick={() => handlePlaySong(song, filteredSongs)}
                    >
                      <div className="relative mb-4 pb-[100%] w-full rounded-md overflow-hidden bg-[#333] shadow-lg">
                        <img src={song.image} alt={song.name} className="absolute inset-0 w-full h-full object-cover" />
                        <button 
                          className={`absolute bottom-2 right-2 w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-black shadow-xl hover:scale-105 hover:bg-green-400 transition-all z-10 ${isCurrentlyPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}`}
                          onClick={(e) => { e.stopPropagation(); handlePlaySong(song, filteredSongs); }}
                        >
                          <PlayButtonSolid />
                        </button>
                      </div>
                      <h3 className="font-bold text-white text-base truncate mb-1">{song.name}</h3>
                      <p className="text-sm text-gray-400 truncate line-clamp-2">{song.artist}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
             <div className="text-center py-20">
               <h3 className="text-white text-xl font-bold mb-2">No results found for "{query}"</h3>
               <p className="text-gray-400 text-sm">Please make sure your words are spelled correctly or use less or different keywords.</p>
             </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-white text-2xl font-bold mb-6">Browse all</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {categories.map((category, i) => (
                 <div 
                   key={i}
                   onClick={() => {
                     if (category === 'Music') {
                       navigate('/music');
                     } else {
                       setQuery(category);
                     }
                   }}
                   className="rounded-xl p-4 h-48 relative overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                   style={{ backgroundColor: `hsl(${i * 45}, 65%, 45%)` }}
                 >
                   <h3 className="text-white font-bold text-xl">{category}</h3>
                   {/* Decorative square rotated acting as an image cover */}
                   <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-black/20 backdrop-blur-sm rotate-[25deg] shadow-lg rounded object-cover"></div>
                 </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;

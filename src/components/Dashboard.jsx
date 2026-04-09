import { useEffect, useState } from 'react';
import axios from 'axios';
import { usePlayer } from '../context/PlayerContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TopNav from './TopNav';

const PlayButtonSolid = () => (
  <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path>
  </svg>
);

const Dashboard = () => {
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');
  const [headerAlpha, setHeaderAlpha] = useState(0);
  const [recentlyPlayedIds, setRecentlyPlayedIds] = useState([]);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const { playSong, currentSong, isPlaying } = usePlayer();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const API_URL = '/api';

  useEffect(() => {
    fetchData();
    calculateGreeting();
    // Load recently played IDs from local storage
    const saved = localStorage.getItem('recentlyPlayedSongs');
    if (saved) {
      try {
        setRecentlyPlayedIds(JSON.parse(saved));
      } catch (err) {}
    }
  }, []);

  // Update recently played when currentSong changes
  useEffect(() => {
    if (currentSong && currentSong._id) {
      setRecentlyPlayedIds(prevIds => {
        // Remove if exists to move to front
        const filtered = prevIds.filter(id => id !== currentSong._id);
        filtered.unshift(currentSong._id);
        const limited = filtered.slice(0, 8); // Max 8 to match layout
        localStorage.setItem('recentlyPlayedSongs', JSON.stringify(limited));
        return limited;
      });
    }
  }, [currentSong]);

  const removeRecentSong = (songId) => {
    setRecentlyPlayedIds(prevIds => {
      const filtered = prevIds.filter(id => id !== songId);
      localStorage.setItem('recentlyPlayedSongs', JSON.stringify(filtered));
      return filtered;
    });
  };

  const calculateGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const [songsRes, albumsRes, podcastsRes] = await Promise.all([
        axios.get(`${API_URL}/song/list`),
        axios.get(`${API_URL}/song/albums`),
        axios.get(`${API_URL}/podcast/list`)
      ]);
      setSongs(songsRes.data.songs || []);
      setAlbums(albumsRes.data.albums || []);
      setPodcasts(podcastsRes.data.podcasts || []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySong = (song) => {
    playSong(song, songs);
  };

  const handleScroll = (e) => {
    const scrollY = e.target.scrollTop;
    const alpha = Math.min(scrollY / 150, 1);
    setHeaderAlpha(alpha);
  };

  if (loading) {
    return (
      <div className="flex-1 bg-[#121212] flex items-center justify-center p-6 ml-2 mt-2 rounded-xl mb-2">
        <div className="text-white font-bold tracking-widest text-sm uppercase animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div 
      className="flex-1 overflow-y-auto bg-[#121212] ml-2 mt-2 rounded-xl mb-2 relative custom-scrollbar"
      onScroll={handleScroll}
    >
      <TopNav headerAlpha={headerAlpha} />

      <div className="px-6 pb-24 pt-4">
        
        {/* Category Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto custom-scrollbar pb-2">
           {['All', 'Love', 'Romantic', 'Entertainment', 'Podcasts'].map(category => (
             <button
               key={category}
               onClick={() => setActiveCategory(category)}
               className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${activeCategory === category ? 'bg-white text-black' : 'bg-white/10 text-white hover:bg-white/20'}`}
             >
               {category}
             </button>
           ))}
        </div>

        {/* Greetings & Top Quick Grid */}
        <div className="mb-10 min-h-[140px]">
          <h1 className="text-white text-3xl font-black tracking-tight mb-6">{greeting}</h1>
          
          {(() => {
            const rawRecentSongs = recentlyPlayedIds
              .map(id => songs.find(s => s._id === id))
              .filter(Boolean); // ensures the items strictly exist in songs

            // Remove duplicate albums/movies from history so it doesn't spam the same movie
            const uniqueAlbums = new Set();
            const deduplicatedSongs = rawRecentSongs.filter(song => {
                const albumKey = song.album || song.name;
                if (uniqueAlbums.has(albumKey)) return false;
                uniqueAlbums.add(albumKey);
                return true;
            });

            let recentSongs = deduplicatedSongs;
            if (activeCategory === 'Love') {
                recentSongs = deduplicatedSongs.filter(s => s.genre?.toLowerCase().includes('love') || s.name.toLowerCase().includes('love') || s.desc?.toLowerCase().includes('love'));
            } else if (activeCategory === 'Romantic') {
                recentSongs = deduplicatedSongs.filter(s => s.genre?.toLowerCase().includes('romantic') || s.name.toLowerCase().includes('romantic') || s.desc?.toLowerCase().includes('romantic'));
            } else if (activeCategory === 'Entertainment') {
                // Anything else basically acts as general entertainment, or we can filter out love/romantic
                recentSongs = deduplicatedSongs.filter(s => !s.genre?.toLowerCase().includes('love') && !s.genre?.toLowerCase().includes('romantic') && !s.name.toLowerCase().includes('love') && !s.name.toLowerCase().includes('romantic'));
            }

            if (recentSongs.length === 0) {
               return <div className="text-gray-400 text-sm italic py-4">{activeCategory === 'All' ? 'Start listening to songs to see your recent plays here!' : `No recently played songs match the '${activeCategory}' category.`}</div>;
            }

            return (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                 {recentSongs.map(song => (
                   <div 
                     key={song._id} 
                     className="flex items-center bg-white/5 hover:bg-white/20 transition cursor-pointer rounded overflow-hidden group shadow-sm relative pr-2"
                     onClick={() => handlePlaySong(song)}
                   >
                     <img src={song.image} alt="cover" className="w-14 h-14 object-cover shadow-[0_0_10px_rgba(0,0,0,0.5)] flex-shrink-0" />
                     <p className="font-bold text-white ml-4 text-sm truncate flex-1">{song.name}</p>
                     
                     <div className="flex items-center opacity-0 group-hover:opacity-100 transition-all">
                       <button className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-black shadow-lg hover:scale-105 mr-1" title="Play">
                         <PlayButtonSolid />
                       </button>
                       <button 
                         className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white rounded-full hover:bg-black/40"
                         onClick={(e) => { e.stopPropagation(); removeRecentSong(song._id); }}
                         title="Remove from history"
                       >
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                       </button>
                     </div>
                   </div>
                 ))}
              </div>
            );
          })()}
        </div>

        {/* Shelf: All Albums Map */}
        <div className="mb-10">
          <div className="flex items-end justify-between mb-4">
            <h2 className="text-white text-xl font-bold hover:underline cursor-pointer">Popular Movies / Albums</h2>
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest hover:underline cursor-pointer">Show all</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {Object.values(songs.reduce((acc, song) => {
              if (!acc[song.album]) {
                acc[song.album] = {
                  albumName: song.album,
                  image: song.image,
                  artist: song.artist,
                  songs: []
                };
              }
              acc[song.album].songs.push(song);
              return acc;
            }, {})).map((group) => {
              // Check if any song in this album is currently playing (for UI highlighting if needed)
              const isCurrentlyPlaying = currentSong?.album === group.albumName && isPlaying;
              
              return (
                <div 
                  key={group.albumName}
                  className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition duration-300 cursor-pointer group relative flex flex-col"
                  onClick={() => setSelectedAlbum(group)}
                >
                  <div className="relative mb-4 pb-[100%] w-full rounded-md overflow-hidden bg-[#333] shadow-lg">
                    <img src={group.image} alt={group.albumName} className="absolute inset-0 w-full h-full object-cover" />
                    <button 
                      className={`absolute bottom-2 right-2 w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-black shadow-xl hover:scale-105 hover:bg-green-400 transition-all z-10 ${isCurrentlyPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}`}
                      onClick={(e) => { e.stopPropagation(); playSong(group.songs[0], group.songs); }}
                    >
                      <PlayButtonSolid />
                    </button>
                  </div>
                  <h3 className="font-bold text-white text-base truncate mb-1">{group.albumName}</h3>
                  <p className="text-sm text-gray-400 truncate line-clamp-2">Movie/Album • {group.songs.length} song{group.songs.length > 1 ? 's' : ''}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Shelf: Trending Podcasts */}
        {(activeCategory === 'All' || activeCategory === 'Podcasts') && (
          <div className="mb-10">
            <div className="flex items-end justify-between mb-4">
              <h2 className="text-white text-xl font-bold hover:underline cursor-pointer">Trending Podcasts</h2>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-widest hover:underline cursor-pointer">Show all</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {podcasts.map((podcast) => (
                <div 
                  key={podcast._id}
                  className="bg-[#181818] p-5 rounded-xl hover:bg-[#282828] transition duration-300 cursor-pointer group flex items-center gap-5 border border-white/5 shadow-lg"
                  onClick={() => playSong(podcast, podcasts)}
                >
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden shadow-2xl">
                    <img src={podcast.image} alt={podcast.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <button 
                      className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-black shadow-xl">
                        <PlayButtonSolid />
                      </div>
                    </button>
                  </div>
                  <div className="flex-1 min-w-0 font-sans">
                    <div className="text-[10px] font-black text-green-500 uppercase tracking-[0.15em] mb-1">Podcast</div>
                    <h3 className="font-black text-white text-lg truncate mb-1 -tracking-tight">{podcast.name}</h3>
                    <p className="text-sm text-gray-400 line-clamp-2 leading-tight font-medium opacity-80">{podcast.desc}</p>
                    <div className="mt-3 text-[11px] text-gray-500 font-bold uppercase tracking-wider flex items-center gap-2">
                        <span className="text-white">By {podcast.artist}</span>
                        <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                        <span>{podcast.episodes} episodes</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Album Details Modal */}
        {selectedAlbum && (
          <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-[#1a1a1a] w-full max-w-2xl rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] flex flex-col max-h-[80vh] border border-[#333] animate-fade-in-out relative overflow-hidden">
               
               {/* Modal Header */}
               <div className="bg-gradient-to-b from-[#333] to-[#1a1a1a] p-8 pb-6 flex items-end gap-6 border-b border-[#282828]">
                  <img src={selectedAlbum.image} alt="album" className="w-32 h-32 md:w-40 md:h-40 rounded shadow-2xl object-cover" />
                  <div>
                    <h5 className="text-white/80 text-sm font-bold uppercase tracking-widest mb-2">Album or Playlist</h5>
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter truncate max-w-[300px] md:max-w-md">{selectedAlbum.albumName}</h2>
                    <p className="text-gray-300 font-medium">
                      <span className="text-white font-bold">{selectedAlbum.artist}</span> • {selectedAlbum.songs.length} song{selectedAlbum.songs.length > 1 ? 's' : ''}
                    </p>
                  </div>
               </div>

               {/* Control Bar */}
               <div className="px-8 py-4 flex items-center gap-4">
                 <button 
                   onClick={() => playSong(selectedAlbum.songs[0], selectedAlbum.songs)}
                   className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-black hover:scale-105 hover:bg-green-400 transition shadow-xl"
                 >
                   <PlayButtonSolid />
                 </button>
                 <button onClick={() => setSelectedAlbum(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white bg-black/40 hover:bg-black/80 rounded-full w-8 h-8 flex items-center justify-center transition">
                   ✕
                 </button>
               </div>

               {/* Tracklist */}
               <div className="px-8 pb-8 overflow-y-auto custom-scrollbar flex-1">
                  <div className="grid grid-cols-[16px_1fr_max-content] gap-4 px-3 py-2 text-gray-400 text-sm border-b border-[#282828] mb-3">
                    <div>#</div>
                    <div>Title</div>
                    <div className="tracking-widest">⏱</div>
                  </div>
                  {selectedAlbum.songs.map((song, idx) => {
                     const isTrackPlaying = currentSong?._id === song._id && isPlaying;
                     return (
                       <div 
                         key={song._id} 
                         onClick={() => playSong(song, selectedAlbum.songs)}
                         className="grid grid-cols-[16px_1fr_max-content] gap-4 items-center px-3 py-2 hover:bg-white/10 rounded-md cursor-pointer group transition"
                       >
                          <div className="text-gray-400 text-right">
                             {isTrackPlaying ? (
                               <svg className="w-4 h-4 text-green-500 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><rect x="4" y="4" width="4" height="16"/><rect x="16" y="4" width="4" height="16"/></svg>
                             ) : (
                               <>
                                 <span className="group-hover:hidden">{idx + 1}</span>
                                 <svg className="w-4 h-4 text-white hidden group-hover:block" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                               </>
                             )}
                          </div>
                          <div>
                            <h4 className={`font-semibold truncate ${isTrackPlaying ? 'text-green-500' : 'text-white'}`}>{song.name}</h4>
                            <p className="text-sm text-gray-400 truncate">{song.artist}</p>
                          </div>
                          <div className="text-gray-400 text-sm tabular-nums">{song.duration}</div>
                       </div>
                     );
                  })}
               </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;
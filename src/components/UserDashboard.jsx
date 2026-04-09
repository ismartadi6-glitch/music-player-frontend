import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePlayer } from '../context/PlayerContext';
import axios from 'axios';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [playlists, setPlaylists] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [allSongs, setAllSongs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [languages, setLanguages] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [albumSongs, setAlbumSongs] = useState([]);
  
  const { user, logout } = useAuth();
  const { playSong } = usePlayer();
  const API_URL = '/api';

  useEffect(() => {
    fetchAllData();
  }, []);

  // Real-time search filter
  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = allSongs.filter(song => {
      const matchesQuery = !query || [song.name, song.artist, song.album].some(field => field?.toLowerCase().includes(query));
      const matchesLanguage = languageFilter === 'All' || song.language?.toLowerCase() === languageFilter.toLowerCase();
      return matchesQuery && matchesLanguage;
    });
    setFilteredSongs(filtered);
  }, [searchQuery, allSongs, languageFilter]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      
      // Fetch playlists
      const playlistRes = await axios.get(`${API_URL}/playlist/user`);
      setPlaylists(playlistRes.data.playlists || []);
      
      // Fetch favorite songs
      const favoritesRes = await axios.get(`${API_URL}/song/liked`);
      setFavorites(favoritesRes.data.songs || []);
      
      // Fetch all songs
      const songsRes = await axios.get(`${API_URL}/song/list`);
      const songs = songsRes.data.songs || [];
      setAllSongs(songs);
      setLanguages(['All', ...Array.from(new Set(songs.map(song => song.language).filter(l => l && l !== 'English')))]);
      
      // Fetch albums
      const albumsRes = await axios.get(`${API_URL}/song/albums`);
      setAlbums(albumsRes.data.albums || []);
      
      // Get recently played (first 5 songs as placeholder)
      const recent = (songsRes.data.songs || []).slice(0, 5);
      setRecentlyPlayed(recent);
      
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;

    try {
      const response = await axios.post(`${API_URL}/playlist/create`, {
        name: newPlaylistName,
        description: '',
        isPublic: true
      });

      setPlaylists([...playlists, response.data.playlist]);
      setNewPlaylistName('');
      setShowCreatePlaylist(false);
    } catch (error) {
      console.error('Failed to create playlist:', error);
    }
  };

  const handleAlbumClick = async (album) => {
    try {
      const response = await axios.get(`${API_URL}/song/album/${album._id}`);
      setAlbumSongs(response.data.songs || []);
      setSelectedAlbum(album);
    } catch (error) {
      console.error('Failed to fetch album songs:', error);
    }
  };

  const handleRemoveFavorite = async (songId) => {
    try {
      await axios.delete(`${API_URL}/song/like/${songId}`);
      setFavorites(favorites.filter(song => song._id !== songId));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading your dashboard...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black overflow-auto text-white">
      {/* Header */}
      <div className="sticky top-0 bg-black/50 backdrop-blur z-10 p-6 border-b border-gray-700">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Welcome, {user?.name}! 🎵</h1>
            <p className="text-gray-400 mt-1">Your personal music hub</p>
          </div>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-full font-semibold transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-20 bg-black/40 backdrop-blur border-b border-gray-700 px-6 pt-4">
        <div className="flex space-x-2 overflow-x-auto pb-4">
          {['home', 'browse', 'playlists', 'favorites', 'albums', 'recently-played'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                activeTab === tab
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {tab === 'home' && '🏠 Home'}
              {tab === 'browse' && '🎵 Browse Songs'}
              {tab === 'playlists' && '📋 Playlists'}
              {tab === 'favorites' && '❤️ Favorites'}
              {tab === 'albums' && '💿 Albums'}
              {tab === 'recently-played' && '⏱️ Recently Played'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-purple-600 to-purple-900 p-6 rounded-lg">
                <div className="text-4xl font-bold">{playlists.length}</div>
                <div className="text-gray-200 mt-2">Playlists Created</div>
              </div>
              <div className="bg-gradient-to-br from-red-600 to-red-900 p-6 rounded-lg">
                <div className="text-4xl font-bold">{favorites.length}</div>
                <div className="text-gray-200 mt-2">Favorite Songs</div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-900 p-6 rounded-lg">
                <div className="text-4xl font-bold">{albums.length}</div>
                <div className="text-gray-200 mt-2">Albums Available</div>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-green-900 p-6 rounded-lg">
                <div className="text-4xl font-bold">{allSongs.length}</div>
                <div className="text-gray-200 mt-2">Total Songs</div>
              </div>
            </div>

            {/* Recently Played */}
            {recentlyPlayed.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Recently Played</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {recentlyPlayed.map((song) => (
                    <div
                      key={song._id}
                      className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 cursor-pointer transition group"
                      onClick={() => playSong(song, recentlyPlayed)}
                    >
                      <div className="aspect-square bg-gray-600 overflow-hidden relative">
                        <img
                          src={song.image}
                          alt={song.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold truncate">{song.name}</h3>
                        <p className="text-gray-400 text-sm truncate">{song.artist}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Top Playlists */}
            {playlists.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Top Playlists</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {playlists.slice(0, 3).map((playlist) => (
                    <div
                      key={playlist._id}
                      className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 cursor-pointer transition"
                      onClick={() => setActiveTab('playlists')}
                    >
                      <div className="text-4xl mb-2">🎵</div>
                      <h3 className="font-bold text-lg mb-2">{playlist.name}</h3>
                      <p className="text-gray-400 text-sm">{playlist.songs.length} songs</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* BROWSE SONGS TAB */}
        {activeTab === 'browse' && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Browse All Songs</h2>
            
            {/* Search Bar & Filters */}
            <div className="mb-6 grid gap-4 md:grid-cols-[1fr_220px]">
              <div>
                <input
                  type="text"
                  placeholder="🔍 Search songs by title, artist, or album..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full p-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none text-lg"
                />
              </div>
              <div>
                <select
                  value={languageFilter}
                  onChange={(e) => setLanguageFilter(e.target.value)}
                  className="w-full p-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none text-lg"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>
            {searchQuery || languageFilter !== 'All' ? (
              <p className="text-gray-400 mt-2">{filteredSongs.length} song(s) found</p>
            ) : null}

            {filteredSongs.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">
                  {searchQuery ? 'No songs found matching your search' : 'No songs available'}
                </p>
              </div>
            ) : (
              <div>
                <div className="space-y-2">
                  {filteredSongs.map((song, index) => (
                    <div
                      key={song._id}
                      className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg flex items-center justify-between group cursor-pointer transition"
                      onClick={() => playSong(song, filteredSongs)}
                    >
                      <div className="flex items-center flex-1">
                        <span className="text-gray-500 mr-4 w-8">{index + 1}</span>
                        <img
                          src={song.image}
                          alt={song.name}
                          className="w-12 h-12 rounded object-cover mr-4"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-white">{song.name}</h3>
                          <p className="text-gray-400 text-sm">{song.artist} • {song.album} • {song.language || 'Unknown'}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-gray-400 text-sm">{song.duration}</div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // Add favorite functionality
                          }}
                          className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-400 transition"
                        >
                          ❤️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PLAYLISTS TAB */}
        {activeTab === 'playlists' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">Your Playlists</h2>
              <button
                onClick={() => setShowCreatePlaylist(!showCreatePlaylist)}
                className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-full font-semibold transition"
              >
                + New Playlist
              </button>
            </div>

            {showCreatePlaylist && (
              <form onSubmit={handleCreatePlaylist} className="mb-6 bg-gray-800 p-4 rounded-lg">
                <input
                  type="text"
                  placeholder="Enter playlist name..."
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <div className="flex space-x-2">
                  <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded font-semibold transition"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreatePlaylist(false)}
                    className="bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded font-semibold transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {playlists.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">No playlists yet. Create one to get started!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {playlists.map((playlist) => (
                  <div key={playlist._id} className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition">
                    <div className="text-5xl mb-3">🎵</div>
                    <h3 className="font-bold text-lg mb-2">{playlist.name}</h3>
                    <p className="text-gray-400 mb-3">{playlist.songs.length} songs</p>
                    <p className="text-gray-500 text-sm mb-4">{playlist.description}</p>
                    <button
                      onClick={() => setActiveTab('playlists')}
                      className="bg-green-500 hover:bg-green-600 px-4 py-1 rounded text-sm transition"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* FAVORITES TAB */}
        {activeTab === 'favorites' && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Your Favorite Songs ({favorites.length})</h2>
            {favorites.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">No favorite songs yet. Start adding some!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {favorites.map((song, index) => (
                  <div
                    key={song._id}
                    className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg flex items-center justify-between group cursor-pointer transition"
                    onClick={() => playSong(song, favorites)}
                  >
                    <div className="flex items-center flex-1">
                      <span className="text-gray-500 mr-4">{index + 1}</span>
                      <img
                        src={song.image}
                        alt={song.name}
                        className="w-12 h-12 rounded object-cover mr-4"
                      />
                      <div>
                        <h3 className="font-semibold">{song.name}</h3>
                        <p className="text-gray-400 text-sm">{song.artist} • {song.album}</p>
                      </div>
                    </div>
                    <div className="text-gray-400 mr-4">{song.duration}</div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFavorite(song._id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-400 transition"
                    >
                      ❌
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ALBUMS TAB */}
        {activeTab === 'albums' && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Albums ({albums.length})</h2>
            {selectedAlbum ? (
              <div>
                <button
                  onClick={() => setSelectedAlbum(null)}
                  className="mb-4 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition"
                >
                  ← Back to Albums
                </button>
                <div className="bg-gray-800 p-6 rounded-lg mb-6">
                  <div className="flex items-start space-x-6">
                    {selectedAlbum.image && (
                      <img
                        src={selectedAlbum.image}
                        alt={selectedAlbum._id}
                        className="w-48 h-48 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <h1 className="text-4xl font-bold mb-2">{selectedAlbum._id}</h1>
                      <p className="text-gray-400 mb-2">Artist: {selectedAlbum.artist}</p>
                      <p className="text-gray-400">{selectedAlbum.songCount} songs</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  {albumSongs.map((song, index) => (
                    <div
                      key={song._id}
                      className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg flex items-center cursor-pointer transition"
                      onClick={() => playSong(song, albumSongs)}
                    >
                      <span className="text-gray-500 mr-4 w-8">{index + 1}</span>
                      <img
                        src={song.image}
                        alt={song.name}
                        className="w-10 h-10 rounded object-cover mr-4"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{song.name}</h3>
                        <p className="text-gray-400 text-sm">{song.artist}</p>
                      </div>
                      <div className="text-gray-400">{song.duration}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {albums.map((album) => (
                  <div
                    key={album._id}
                    className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 cursor-pointer transition group"
                    onClick={() => handleAlbumClick(album)}
                  >
                    {album.image && (
                      <div className="aspect-square bg-gray-600 overflow-hidden">
                        <img
                          src={album.image}
                          alt={album._id}
                          className="w-full h-full object-cover group-hover:scale-105 transition"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-semibold truncate">{album._id}</h3>
                      <p className="text-gray-400 text-sm truncate">{album.artist}</p>
                      <p className="text-gray-500 text-xs mt-2">{album.songCount} songs</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* RECENTLY PLAYED TAB */}
        {activeTab === 'recently-played' && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Recently Played</h2>
            {recentlyPlayed.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">No recently played songs yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentlyPlayed.map((song) => (
                  <div
                    key={song._id}
                    className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 cursor-pointer transition group"
                    onClick={() => playSong(song, recentlyPlayed)}
                  >
                    <div className="aspect-square bg-gray-600 overflow-hidden relative">
                      <img
                        src={song.image}
                        alt={song.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold truncate">{song.name}</h3>
                      <p className="text-gray-400 text-sm truncate">{song.artist}</p>
                      <p className="text-gray-500 text-xs mt-2">{song.album}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
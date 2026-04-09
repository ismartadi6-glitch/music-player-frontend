import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useData } from '../context/DataContext';

const HomeIcon = () => (
  <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33zm-2-1.732a3 3 0 0 1 3 0l7.5 4.33a2 2 0 0 1 1 1.732V21a1 1 0 0 1-1 1h-6.5a1 1 0 0 1-1-1v-6h-3v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7.577a2 2 0 0 1 1-1.732l7.5-4.33z"></path>
  </svg>
);

const SearchIcon = () => (
  <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.058l4.353 4.353a1 1 0 1 0 1.414-1.414l-4.344-4.344a9.157 9.157 0 0 0 2.077-5.816c0-5.14-4.226-9.28-9.407-9.28zm-7.407 9.279c0-4.006 3.302-7.28 7.407-7.28s7.407 3.274 7.407 7.28-3.302 7.279-7.407 7.279-7.407-3.273-7.407-7.279z"></path>
  </svg>
);

const LibraryIcon = () => (
  <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z"></path>
  </svg>
);

const PlusIcon = () => (
  <svg role="img" height="16" width="16" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
    <path d="M15.25 8a.75.75 0 0 1-.75.75H8.75v5.75a.75.75 0 0 1-1.5 0V8.75H1.5a.75.75 0 0 1 0-1.5h5.75V1.5a.75.75 0 0 1 1.5 0v5.75h5.75a.75.75 0 0 1 .75.75z"></path>
  </svg>
);

const TrashIcon = () => (
    <svg role="img" height="16" width="16" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
        <path d="M5.75 1.5a.75.75 0 0 0-1.5 0V3h-2a.75.75 0 0 0 0 1.5h11.5a.75.75 0 0 0 0-1.5h-2V1.5a.75.75 0 0 0-1.5 0V3h-4.5V1.5zM3 5.5V14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5.5H3zm2 1.5h1.5v7H5V7zm3 0h1.5v7H8V7z"></path>
    </svg>
)

const Sidebar = () => {
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [playlistName, setPlaylistName] = useState('');
  const { playlistsData, createPlaylist, deletePlaylist } = useData();
  const navigate = useNavigate();
  const location = useLocation();

  // Create playlist
  const handleCreatePlaylist = async () => {
    if (!playlistName.trim()) return;

    const result = await createPlaylist(playlistName);
    if (result.success) {
      setPlaylistName('');
      setShowCreatePlaylist(false);
    } else {
      alert(result.message);
    }
  };

  const handleDeletePlaylist = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('Delete this playlist?')) {
        const result = await deletePlaylist(id);
        if (!result.success) {
            alert(result.message);
        }
    }
  };

  return (
    <div className='w-full max-w-[420px] lg:w-[25%] lg:min-w-[300px] h-full p-2 flex flex-col gap-2 bg-black text-[#b3b3b3] select-none'>
        
      {/* Top Nav Block */}
      <div className="bg-[#121212] rounded-xl px-4 py-3 flex flex-col gap-1">
        <div 
          onClick={() => navigate('/dashboard')}
          className={`flex items-center gap-5 cursor-pointer hover:text-white py-2 px-1 transition duration-200 ${location.pathname === '/dashboard' || location.pathname === '/' ? 'text-white' : 'text-[#b3b3b3]'}`}
        >
          <HomeIcon />
          <span className='font-bold text-base tracking-wide'>Home</span>
        </div>
        <div 
          onClick={() => navigate('/search')}
          className={`flex items-center gap-5 cursor-pointer hover:text-white py-2 px-1 transition duration-200 ${location.pathname === '/search' ? 'text-white' : 'text-[#b3b3b3]'}`}
        >
          <SearchIcon />
          <span className='font-bold text-base tracking-wide'>Search</span>
        </div>
      </div>

      {/* Library Block */}
      <div className="bg-[#121212] rounded-xl flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-5 pt-4 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer hover:text-white transition duration-200">
            <LibraryIcon />
            <span className="font-bold text-base tracking-wide">Your Library</span>
          </div>
          <button
            onClick={() => setShowCreatePlaylist(true)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#1a1a1a] hover:text-white transition duration-200"
          >
            <PlusIcon />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-2 mt-2 custom-scrollbar pb-6 space-y-4">
          
          {showCreatePlaylist && (
            <div className="bg-[#242424] p-4 rounded-lg my-2 mx-1 shadow-md">
              <h3 className="font-semibold mb-3 text-white">Create playlist</h3>
              <input
                type="text"
                placeholder="My Playlist #1"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
                autoFocus
                className="w-full px-3 py-2 bg-[#3e3e3e] border border-transparent focus:border-[#727272] text-white rounded text-sm mb-4 outline-none placeholder-gray-400"
              />
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setShowCreatePlaylist(false)}
                  className="px-4 py-2 font-bold text-sm text-white hover:scale-105 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePlaylist}
                  className="px-4 py-2 bg-white text-black font-bold text-sm rounded-full hover:scale-105 transition"
                >
                  Create
                </button>
              </div>
            </div>
          )}

          {/* Display Playlists List */}
          {playlistsData.length > 0 && !showCreatePlaylist && (
            <div className="space-y-1 mt-2">
              {playlistsData.map((playlist) => (
                <div 
                  key={playlist._id}
                  onClick={() => navigate(`/playlist/${playlist._id}`)}
                  className={`flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-[#1a1a1a] transition group ${location.pathname === `/playlist/${playlist._id}` ? 'bg-[#282828] text-white' : ''}`}
                >
                  <div className="w-12 h-12 bg-[#282828] rounded flex items-center justify-center text-gray-400 group-hover:bg-[#333]">
                    {playlist.image ? (
                        <img src={playlist.image} alt="" className="w-full h-full object-cover rounded" />
                    ) : (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 13.535V3h8v3h-5v10.5a4.5 4.5 0 1 1-3-4.225z"></path></svg>
                    )}
                  </div>
                  <div className="overflow-hidden flex-1">
                    <p className={`font-semibold truncate ${location.pathname === `/playlist/${playlist._id}` ? 'text-white' : 'text-gray-200'}`}>
                        {playlist.name}
                    </p>
                    <p className="text-xs text-gray-400 font-medium">Playlist • User</p>
                  </div>
                  <button
                    onClick={(e) => handleDeletePlaylist(e, playlist._id)}
                    className="opacity-0 group-hover:opacity-100 p-2 hover:text-red-500 transition-opacity"
                    title="Delete Playlist"
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Quick Action Cards (Only show if no playlists) */}
          {!showCreatePlaylist && playlistsData.length === 0 && (
            <>
              <div className="bg-[#242424] rounded-lg p-5 mx-1 flex flex-col items-start gap-4 shadow-sm mt-2">
                <div>
                  <h4 className="text-white font-bold mb-1">Create your first playlist</h4>
                  <p className="text-sm">It's easy, we'll help you</p>
                </div>
                <button 
                  onClick={() => setShowCreatePlaylist(true)}
                  className="bg-white text-black font-bold text-sm px-4 py-1.5 rounded-full hover:scale-105 transition"
                >
                  Create playlist
                </button>
              </div>

              <div className="bg-[#242424] rounded-lg p-5 mx-1 flex flex-col items-start gap-4 shadow-sm">
                <div>
                  <h4 className="text-white font-bold mb-1">Let's find some podcasts to follow</h4>
                  <p className="text-sm">We'll keep you updated on new episodes</p>
                </div>
                <button 
                  onClick={() => navigate('/search')}
                  className="bg-white text-black font-bold text-sm px-4 py-1.5 rounded-full hover:scale-105 transition"
                >
                  Browse podcasts
                </button>
              </div>
            </>
          )}

        </div>
        
        <div className="px-6 pb-6 text-xs text-gray-500 mt-auto flex flex-wrap gap-4">
            <span className="cursor-pointer hover:underline">Legal</span>
            <span className="cursor-pointer hover:underline">Privacy Center</span>
            <span className="cursor-pointer hover:underline">Privacy Policy</span>
            <span className="cursor-pointer hover:underline">Cookies</span>
        </div>

      </div>
    </div>
  );
}

export default Sidebar;
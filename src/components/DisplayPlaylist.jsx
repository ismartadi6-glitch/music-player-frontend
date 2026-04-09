import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { usePlayer } from '../context/PlayerContext';
import Navbar from './Navbar';
import { assets } from '../assets/frontend-assets/assets';

const DisplayPlaylist = () => {
    const { id } = useParams();
    const { playlistsData, songsData } = useData();
    const { playSong, pauseSong, resumeSong, currentSong, isPlaying } = usePlayer();
    
    const [playlist, setPlaylist] = useState(null);
    const [playlistSongs, setPlaylistSongs] = useState([]);
    const [hoveredSongId, setHoveredSongId] = useState(null);

    useEffect(() => {
        const found = playlistsData.find(p => p._id === id);
        if (found) {
            setPlaylist(found);
            // playlist.songs is an array of IDs or populated objects
            // DataContext fetchPlaylists populates songs usually, but let's check
            const songs = found.songs || [];
            if (songs.length > 0 && typeof songs[0] === 'string') {
                // If not populated, filter from songsData
                setPlaylistSongs(songsData.filter(s => songs.includes(s._id)));
            } else {
                setPlaylistSongs(songs);
            }
        }
    }, [id, playlistsData, songsData]);

    const handleSongClick = (song) => {
        if (currentSong?._id === song._id && isPlaying) {
            pauseSong();
        } else if (currentSong?._id === song._id && !isPlaying) {
            resumeSong();
        } else {
            playSong(song, playlistSongs);
        }
    };

    if (!playlist) return null;

    return (
        <div className="flex-1 h-full overflow-y-auto bg-gradient-to-b from-[#1db95420] to-[#121212] custom-scrollbar p-6">
            <Navbar />
            <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
                <div className="w-48 h-48 bg-[#282828] rounded shadow-2xl flex items-center justify-center text-gray-400">
                    {playlist.image ? (
                        <img className='w-full h-full object-cover rounded' src={playlist.image} alt="" />
                    ) : (
                         <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 13.535V3h8v3h-5v10.5a4.5 4.5 0 1 1-3-4.225z"></path></svg>
                    )}
                </div>
                <div className="flex flex-col gap-3">
                    <p className="text-sm font-bold uppercase">Playlist</p>
                    <h2 className='text-5xl font-black mb-2 md:text-7xl tracking-tighter'>{playlist.name}</h2>
                    <h4 className="text-gray-300">{playlist.description || "No description provided."}</h4>
                    <p className='flex items-center text-sm text-gray-300'>
                        <img className='inline-block w-5 mr-2' src={assets.spotify_logo} alt="spotify_logo" />
                        <span className="text-white font-bold mr-1">User</span>
                        <span>• {playlistSongs.length} songs</span>
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-[16px_1fr_1fr_max-content] gap-4 mt-10 mb-4 px-4 text-[#a7a7a7] text-sm uppercase tracking-wider font-bold">
                <p>#</p>
                <p>Title</p>
                <p>Album</p>
                <img className='w-4 ml-auto' src={assets.clock_icon} alt="clock_icon" />
            </div>
            <hr className="border-gray-800" />
            
            <div className="mt-4 pb-20">
                {playlistSongs.length === 0 ? (
                    <div className="p-10 text-center text-gray-500 italic">
                        No songs in this playlist yet.
                    </div>
                ) : playlistSongs.map((item, index) => {
                    const isTrackPlaying = currentSong?._id === item._id && isPlaying;
                    return (
                        <div
                            key={item._id || index}
                            onClick={() => handleSongClick(item)}
                            onMouseEnter={() => setHoveredSongId(item._id)}
                            onMouseLeave={() => setHoveredSongId(null)}
                            className="grid grid-cols-[16px_1fr_1fr_max-content] gap-4 p-2 px-4 items-center text-[#a7a7a7] hover:bg-white/10 rounded-md cursor-pointer transition group"
                        >
                            <div className="text-right">
                                {isTrackPlaying ? (
                                    <img className="w-4 h-4" src={assets.music_gif} alt="playing" />
                                ) : hoveredSongId === item._id ? (
                                     <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                                ) : (
                                    <span>{index + 1}</span>
                                )}
                            </div>
                            <div className="flex items-center gap-3">
                                <img className='w-10 h-10 rounded' src={item.image} alt="" />
                                <div className="overflow-hidden">
                                     <p className={`font-bold truncate ${isTrackPlaying ? 'text-[#1db954]' : 'text-white'}`}>{item.name}</p>
                                     <p className="text-sm truncate">{item.artist}</p>
                                </div>
                            </div>
                            <p className='text-sm truncate'>{item.album}</p>
                            <p className='text-sm ml-auto tabular-nums'>{item.duration || '0:00'}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DisplayPlaylist;

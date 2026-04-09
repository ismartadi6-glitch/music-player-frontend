import PropTypes from 'prop-types';
import { useParams } from 'react-router-dom'
import Navbar from './Navbar'
import { assets } from '../assets/frontend-assets/assets';
import { useState, useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { useData } from '../context/DataContext';

const DisplayAlbum = ({ album }) => {

    const { id } = useParams();
    const [albumData, setAlbumData] = useState("");
    const [albumSongs, setAlbumSongs] = useState([]);
    const { playSong, pauseSong, resumeSong, currentSong, isPlaying } = usePlayer();
    const { songsData, albumsData } = useData();
    const [hoveredSongId, setHoveredSongId] = useState(null);

    useEffect(() => {
        if (album) {
            setAlbumData(album);
        } else if (albumsData.length > 0) {
            const found = albumsData.find(item => item._id === id);
            setAlbumData(found || "");
        }
    }, [album, albumsData, id]);

    useEffect(() => {
        if (albumData && songsData.length > 0) {
            const filtered = songsData.filter(item => item.album === albumData.name);
            setAlbumSongs(filtered);
        }
    }, [albumData, songsData]);

    const handleMouseEnter = (songId) => {
        setHoveredSongId(songId);
    };

    const handleMouseLeave = () => {
        setHoveredSongId(null);
    };

    const handleSongClick = (song) => {
        if (currentSong?._id === song._id && isPlaying) {
            pauseSong();
        } else if (currentSong?._id === song._id && !isPlaying) {
            resumeSong();
        } else {
            playSong(song, albumSongs);
        }
    };

    return albumData ? (
        <>
            <Navbar />
            <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
                <img className='w-48 rounded' src={albumData.image} alt="" />
                <div className="flex flex-col gap-3">
                    <p>Playlist</p>
                    <h2 className='text-5xl font-bold mb-2 md:text-7xl'>{albumData.name}</h2>
                    <h4>{albumData.desc}</h4>
                    <p className='flex'>
                        <div>
                            <img className='inline-block w-5 mr-2' src={assets.spotify_logo} alt="spotify_logo" />
                            <b className='mr-2'>Spotify</b>
                        </div>
                        <div className='text-gray-300'>
                            <span>• {albumSongs.length} likes</span>
                            <b> • {albumSongs.length} songs </b>
                            <span>- about 2 hr. 30 min.</span>
                        </div>
                    </p>
                </div>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-[0.5fr_2fr_2fr_0.5fr] mt-10 mb-4 pl-2 text-[#a7a7a7]">
                <p>#<b className='mr-4'>Title</b></p>
                <p>Name</p>
                <p className='hidden sm:block'>Date Added</p>
                <img className='m-auto w-4' src={assets.clock_icon} alt="clock_icon" />
            </div>
            <hr />
            {albumSongs.map((item, index) => (
                <div
                    key={item._id || index}
                    onClick={() => handleSongClick(item)}
                    className="grid grid-cols-3 sm:grid-cols-[0.5fr_2fr_2fr_0.5fr] gap-2 p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff26] cursor-pointer"
                    onMouseEnter={() => handleMouseEnter(item._id)}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className='flex items-center w-10'>
                        {currentSong?._id === item._id && isPlaying ?
                            <img className={hoveredSongId === item._id ? "m-auto w-5 mr-4 " : 'object-contain m-auto mr-4 w-5 h-5'} src={hoveredSongId === item._id ? assets.pause_icon : assets.music_gif} alt="gif" />
                            : hoveredSongId === item._id ? <img className='m-auto w-4 mr-4 cursor-pointer' onClick={(e) => { e.stopPropagation(); handleSongClick(item); }} src={assets.play_icon} alt="play" />
                                : <b className='mr-4 text-[#a7a7a7]'>{index + 1}</b>
                        }

                        <img className='inline-block w-10 mr-5'
                            src={item.image}
                            alt=""
                        />
                    </div>
                    <p className='text-[15px] font-bold'>{item.name}</p>
                    <p className='text-[15px] hidden sm:block'>5 days ago</p>
                    <p className='text-[15px] text-center'>{item.duration || '0:00'}</p>
                </div>
            ))}
        </>
    ) : null
}

DisplayAlbum.propTypes = {
  album: PropTypes.shape({
    name: PropTypes.string,
    desc: PropTypes.string,
    image: PropTypes.string,
    bgColour: PropTypes.string
  })
};

export default DisplayAlbum;

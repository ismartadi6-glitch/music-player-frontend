import { useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
// import { useAuth } from '../context/AuthContext'; // Commented out unused import

const SongItem = ({ song, onPlay }) => {
  const [isLiked, setIsLiked] = useState(false);
  // const { user } = useAuth(); // Commented out unused variable

  const API_URL = '/api';

  const handleLike = async () => {
    try {
      if (isLiked) {
        await axios.delete(`${API_URL}/song/like/${song._id}`);
      } else {
        await axios.post(`${API_URL}/song/like/${song._id}`);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      console.error('Failed to like/unlike song:', error);
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors">
      <div className="relative">
        <img
          src={song.image}
          alt={song.name}
          className="w-full h-48 object-cover rounded mb-3"
        />
        <button
          onClick={() => onPlay(song)}
          className="absolute bottom-2 right-2 bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      <h3 className="text-white font-semibold text-lg mb-1">{song.name}</h3>
      <p className="text-gray-400 text-sm mb-2">{song.artist}</p>
      <p className="text-gray-500 text-xs">{song.album} • {song.duration}</p>

      <div className="flex items-center justify-between mt-3">
        <button
          onClick={handleLike}
          className={`p-2 rounded-full ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
        >
          <svg className="w-5 h-5" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <div className="text-gray-400 text-xs">
          {song.plays} plays
        </div>
      </div>
    </div>
  );
};

SongItem.propTypes = {
  song: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    artist: PropTypes.string.isRequired,
    album: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    duration: PropTypes.string.isRequired,
    plays: PropTypes.number.isRequired
  }).isRequired,
  onPlay: PropTypes.func.isRequired
};

export default SongItem;
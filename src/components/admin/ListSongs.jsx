import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ListSongs() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchSongs = async () => {
    try {
      const res = await axios.get('/api/song/list');
      if (res.data.success) {
        setSongs(res.data.songs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  const removeSong = async (id) => {
    if (!window.confirm("Are you sure you want to delete this song?")) return;
    
    // Optimistic UI update or disable button could be used here
    try {
      const res = await axios.delete(`/api/song/remove/${id}`);
      if (res.data.success) {
        setMessage({ type: 'success', text: 'Song deleted successfully.' });
        fetchSongs(); // Refresh list
      } else {
        setMessage({ type: 'error', text: res.data.message });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Could not delete song.' });
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-white">Loading songs...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Manage Songs</h2>
      
      {message.text && (
        <div className={`p-4 rounded-md mb-6 max-w-3xl ${message.type === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500' : 'bg-green-500/10 text-green-500 border border-green-500'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-xs uppercase bg-gray-800 text-gray-400 border-b border-gray-700">
              <tr>
                <th className="px-6 py-4">Cover</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Artist</th>
                <th className="px-6 py-4">Album</th>
                <th className="px-6 py-4">Language</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {songs.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-6 text-gray-500">No songs found.</td></tr>
              ) : songs.map((song) => (
                <tr key={song._id} className="border-b border-gray-800 hover:bg-gray-800/50 transition">
                  <td className="px-6 py-4">
                    <img src={song.image} alt="cover" className="w-12 h-12 rounded object-cover" />
                  </td>
                  <td className="px-6 py-4 font-bold text-white">{song.name}</td>
                  <td className="px-6 py-4">{song.artist}</td>
                  <td className="px-6 py-4 text-green-500">{song.album}</td>
                  <td className="px-6 py-4">{song.language}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => removeSong(song._id)}
                      className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

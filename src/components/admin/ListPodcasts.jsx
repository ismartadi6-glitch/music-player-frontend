import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ListPodcasts() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchPodcasts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/podcast/list');
      if (res.data.success) {
        setPodcasts(res.data.podcasts);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPodcasts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this podcast?')) return;
    try {
      const res = await axios.delete(`/api/podcast/remove/${id}`);
      if (res.data.success) {
        setMessage('Podcast deleted successfully');
        fetchPodcasts();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-6">List Podcasts</h2>
      
      {message && (
        <div className="bg-green-500/10 text-green-500 border border-green-500 p-4 rounded-md mb-6">
          {message}
        </div>
      )}

      {loading ? (
        <div className="text-white">Loading podcasts...</div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-800 text-gray-400 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Image</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Host</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {podcasts.map((podcast) => (
                <tr key={podcast._id} className="hover:bg-gray-800/50 transition">
                  <td className="px-6 py-4">
                    <img src={podcast.image} alt="" className="w-12 h-12 rounded object-cover shadow-md" />
                  </td>
                  <td className="px-6 py-4 font-semibold text-white">{podcast.name}</td>
                  <td className="px-6 py-4 text-gray-400">{podcast.artist}</td>
                  <td className="px-6 py-4 text-gray-400">{podcast.category}</td>
                  <td className="px-6 py-4 text-gray-400 font-mono">{podcast.duration}</td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => handleDelete(podcast._id)}
                      className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-full text-xs font-bold transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {podcasts.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500 italic">No podcasts found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

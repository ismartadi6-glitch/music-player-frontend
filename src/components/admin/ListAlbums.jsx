import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ListAlbums() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchAlbums = async () => {
    try {
      const res = await axios.get('/api/album/list');
      if (res.data.success) {
        setAlbums(res.data.albums);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  const removeAlbum = async (id) => {
    if (!window.confirm("Are you sure you want to delete this album? This will also delete all songs associated with it.")) return;
    
    try {
      const res = await axios.delete(`/api/album/remove/${id}`);
      if (res.data.success) {
        setMessage({ type: 'success', text: 'Album deleted successfully.' });
        fetchAlbums(); // Refresh
      } else {
        setMessage({ type: 'error', text: res.data.message });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Could not delete album.' });
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-white">Loading albums...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Manage Albums</h2>
      
      {message.text && (
        <div className={`p-4 rounded-md mb-6 max-w-3xl ${message.type === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500' : 'bg-green-500/10 text-green-500 border border-green-500'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {albums.length === 0 ? (
          <div className="col-span-full text-center py-6 text-gray-500 bg-gray-900 rounded-xl">No albums found.</div>
        ) : albums.map((album) => (
          <div key={album._id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg p-5 flex flex-col hover:border-gray-600 transition">
            <div className="relative aspect-square w-full rounded-md overflow-hidden mb-4 bg-gray-800 flex items-center justify-center">
              {album.image ? (
                <img src={album.image} alt={album.name} className="object-cover w-full h-full" />
              ) : (
                <span className="text-gray-500 text-sm">No Image</span>
              )}
            </div>
            
            <div className="flex-1">
              <h3 className="font-black text-xl text-white mb-1 truncate">{album.name}</h3>
              <p className="text-gray-400 text-sm line-clamp-2 min-h-[40px]">{album.desc}</p>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full border border-gray-600" style={{ backgroundColor: album.bgColour || '#000' }}></div>
                <span className="text-xs text-gray-500 font-mono uppercase">{album.bgColour}</span>
              </div>
              <button 
                onClick={() => removeAlbum(album._id)}
                className="text-red-500 hover:text-red-400 text-sm font-bold transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

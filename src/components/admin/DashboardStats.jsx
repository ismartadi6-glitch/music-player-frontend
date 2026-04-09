import { useState, useEffect } from 'react';
import axios from 'axios';

export default function DashboardStats({ onStatClick }) {
  const [stats, setStats] = useState({ songs: 0, albums: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const songsRes = await axios.get('/api/song/list');
        const albumsRes = await axios.get('/api/album/list');
        // Fetch users (requires admin token)
        const token = localStorage.getItem('token');
        let usersCount = 0;
        if (token) {
          const usersRes = await axios.get('/api/user', {
            headers: { Authorization: `Bearer ${token}` }
          });
          usersCount = usersRes.data.users?.length || 0;
        }
        setStats({
          songs: songsRes.data.songs?.length || 0,
          albums: albumsRes.data.albums?.length || 0,
          users: usersCount
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="text-white p-8">Loading stats...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          className="bg-gray-800 p-6 rounded-lg text-center border-t-4 border-green-500 cursor-pointer hover:bg-gray-700 transition"
          onClick={() => onStatClick && onStatClick('list-users')}
        >
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wide">Total Users</p>
          <p className="text-4xl font-bold text-white mt-2">{stats.users}</p>
        </div>
        <div
          className="bg-gray-800 p-6 rounded-lg text-center border-t-4 border-blue-500 cursor-pointer hover:bg-gray-700 transition"
          onClick={() => onStatClick && onStatClick('list-songs')}
        >
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wide">Total Songs</p>
          <p className="text-4xl font-bold text-white mt-2">{stats.songs}</p>
        </div>
        <div
          className="bg-gray-800 p-6 rounded-lg text-center border-t-4 border-purple-500 cursor-pointer hover:bg-gray-700 transition"
          onClick={() => onStatClick && onStatClick('list-albums')}
        >
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wide">Total Albums</p>
          <p className="text-4xl font-bold text-white mt-2">{stats.albums}</p>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export default function UserDashboard() {
  const name = localStorage.getItem('name');
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-6 text-green-400">User Dashboard</h1>
      <p className="text-lg mb-4">Welcome, {name || 'User'}! Here you can explore music, manage your playlists, and more.</p>
      {/* Add user features here */}
    </div>
  );
}

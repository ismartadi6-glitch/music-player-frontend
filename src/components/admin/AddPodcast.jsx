import { useState } from 'react';
import axios from 'axios';

export default function AddPodcast() {
  const [formData, setFormData] = useState({
    name: '',
    desc: '',
    artist: '',
    category: 'General',
    episodes: 1
  });
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!audioFile || !imageFile) {
      setMessage({ type: 'error', text: 'Please provide both an audio file and an image.' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('desc', formData.desc);
    submitData.append('artist', formData.artist);
    submitData.append('category', formData.category);
    submitData.append('episodes', formData.episodes);
    submitData.append('audio', audioFile);
    submitData.append('image', imageFile);

    try {
      const res = await axios.post('/api/podcast/add', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setMessage({ type: 'success', text: 'Podcast uploaded successfully!' });
        setFormData({ name: '', desc: '', artist: '', category: 'General', episodes: 1 });
        setAudioFile(null);
        setImageFile(null);
        document.getElementById('audioPicker').value = '';
        document.getElementById('imagePicker').value = '';
      } else {
        setMessage({ type: 'error', text: res.data.message || 'Upload failed.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Upload error.' });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-3xl">
      <h2 className="text-3xl font-bold text-white mb-6">Add New Podcast</h2>
      
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
        {message.text && (
          <div className={`p-4 rounded-md mb-6 ${message.type === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500' : 'bg-green-500/10 text-green-500 border border-green-500'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Podcast Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Host (Artist)</label>
              <input type="text" name="artist" value={formData.artist} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Description</label>
            <textarea name="desc" value={formData.desc} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 h-24 focus:outline-none focus:ring-1 focus:ring-green-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500">
                <option value="General">General</option>
                <option value="Technology">Technology</option>
                <option value="True Crime">True Crime</option>
                <option value="Health">Health</option>
                <option value="Business">Business</option>
                <option value="Comedy">Comedy</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Initial Episodes</label>
              <input type="number" name="episodes" value={formData.episodes} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="border border-dashed border-gray-600 rounded p-4 text-center hover:bg-gray-800/50 transition">
              <label className="block text-sm font-bold text-gray-300 mb-2 cursor-pointer">
                Upload Cover Image
                <input id="imagePicker" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="hidden" />
              </label>
              <span className="text-xs text-gray-500">{imageFile ? imageFile.name : 'No image selected'}</span>
            </div>
            <div className="border border-dashed border-gray-600 rounded p-4 text-center hover:bg-gray-800/50 transition">
              <label className="block text-sm font-bold text-gray-300 mb-2 cursor-pointer">
                Upload Trailer/Intro (MP3)
                <input id="audioPicker" type="file" accept="audio/*" onChange={(e) => setAudioFile(e.target.files[0])} className="hidden" />
              </label>
              <span className="text-xs text-gray-500">{audioFile ? audioFile.name : 'No audio selected'}</span>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-full mt-6 transition disabled:opacity-50">
            {loading ? 'Uploading & Processing...' : 'Upload Podcast'}
          </button>
        </form>
      </div>
    </div>
  );
}

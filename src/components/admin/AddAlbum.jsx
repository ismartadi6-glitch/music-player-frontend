import { useState } from 'react';
import axios from 'axios';

export default function AddAlbum() {
  const [formData, setFormData] = useState({
    name: '',
    desc: '',
    bgColour: '#ffffff',
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setMessage({ type: 'error', text: 'Please provide an album cover image.' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('desc', formData.desc);
    submitData.append('bgColour', formData.bgColour);
    submitData.append('image', imageFile);

    try {
      const res = await axios.post('/api/album/add', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setMessage({ type: 'success', text: 'Album created successfully!' });
        setFormData({ name: '', desc: '', bgColour: '#ffffff' });
        setImageFile(null);
        document.getElementById('albumImagePicker').value = '';
      } else {
        setMessage({ type: 'error', text: res.data.message || 'Creation failed.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error occurred while saving album. Check console.' });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-3xl">
      <h2 className="text-3xl font-bold text-white mb-6">Create New Album</h2>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
        
        {message.text && (
          <div className={`p-4 rounded-md mb-6 ${message.type === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500' : 'bg-green-500/10 text-green-500 border border-green-500'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Album Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Description</label>
            <input type="text" name="desc" value={formData.desc} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Background Color (Hex)</label>
              <div className="flex items-center gap-4 bg-gray-800 p-2 rounded focus-within:ring-1 focus-within:ring-green-500">
                <input type="color" name="bgColour" value={formData.bgColour} onChange={handleChange} className="w-10 h-10 rounded cursor-pointer border-none bg-transparent" />
                <input type="text" name="bgColour" value={formData.bgColour} onChange={handleChange} required className="flex-1 bg-transparent text-white focus:outline-none uppercase" />
              </div>
            </div>

            <div className="border border-dashed border-gray-600 rounded p-4 text-center hover:bg-gray-800/50 transition flex flex-col justify-center">
              <label className="block text-sm font-bold text-gray-300 mb-2 cursor-pointer">
                Upload Album Cover
                <input id="albumImagePicker" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="hidden" />
              </label>
              <span className="text-xs text-gray-500">{imageFile ? imageFile.name : 'No image selected'}</span>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-full mt-6 transition disabled:opacity-50">
            {loading ? 'Creating Album...' : 'Create Album'}
          </button>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import axios from 'axios';

export default function AddSong() {
  const [isBulk, setIsBulk] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    desc: '',
    album: '',
    artist: '',
    genre: '',
    language: 'English'
  });
  const [audioFile, setAudioFile] = useState(null); // For single
  const [audioFiles, setAudioFiles] = useState([]); // For bulk
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAudioFileChange = (e) => {
    if (isBulk) {
      setAudioFiles(Array.from(e.target.files));
    } else {
      setAudioFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isBulk) {
      if (audioFiles.length === 0 || !imageFile) {
        setMessage({ type: 'error', text: 'Please provide audio files and a cover image.' });
        return;
      }
      
      setLoading(true);
      setMessage({ type: '', text: '' });
      setUploadProgress({ current: 0, total: audioFiles.length });

      let successCount = 0;
      let failCount = 0;

      for (let i = 0; i < audioFiles.length; i++) {
        const file = audioFiles[i];
        
        const submitData = new FormData();
        // Use file name without extension as song name
        const songName = file.name.replace(/\.[^/.]+$/, "");
        
        submitData.append('name', songName);
        submitData.append('desc', formData.desc);
        submitData.append('album', formData.album);
        submitData.append('artist', formData.artist);
        submitData.append('genre', formData.genre);
        submitData.append('language', formData.language);
        submitData.append('audio', file);
        submitData.append('image', imageFile);

        try {
          const res = await axios.post('/api/song/add', submitData, {
            headers: { 'Content-Type': 'multipart/form-data' }
          });
          if (res.data.success) {
            successCount++;
          } else {
            failCount++;
          }
        } catch (err) {
          console.error(err);
          failCount++;
        }
        setUploadProgress({ current: i + 1, total: audioFiles.length });
      }

      setLoading(false);
      
      if (failCount === 0) {
        setMessage({ type: 'success', text: `Successfully uploaded ${successCount} songs!` });
        // Reset form
        setFormData({ name: '', desc: '', album: '', artist: '', genre: '', language: 'English' });
        setAudioFiles([]);
        setImageFile(null);
        document.getElementById('audioPicker').value = '';
        document.getElementById('imagePicker').value = '';
      } else {
        setMessage({ type: 'error', text: `Uploaded ${successCount} songs, but ${failCount} failed.` });
      }

    } else {
      // Single upload logic
      if (!audioFile || !imageFile) {
        setMessage({ type: 'error', text: 'Please provide both an audio file and an image.' });
        return;
      }

      setLoading(true);
      setMessage({ type: '', text: '' });

      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('desc', formData.desc);
      submitData.append('album', formData.album);
      submitData.append('artist', formData.artist);
      submitData.append('genre', formData.genre);
      submitData.append('language', formData.language);
      submitData.append('audio', audioFile);
      submitData.append('image', imageFile);

      try {
        const res = await axios.post('/api/song/add', submitData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        if (res.data.success) {
          setMessage({ type: 'success', text: 'Song uploaded successfully!' });
          setFormData({ name: '', desc: '', album: '', artist: '', genre: '', language: 'English' });
          setAudioFile(null);
          setImageFile(null);
          document.getElementById('audioPicker').value = '';
          document.getElementById('imagePicker').value = '';
        } else {
          setMessage({ type: 'error', text: res.data.message || 'Upload failed.' });
        }
      } catch (err) {
        setMessage({ type: 'error', text: err.response?.data?.message || 'Upload error. Check console.' });
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white">Add New Song(s)</h2>
        <div className="flex bg-gray-800 rounded-lg p-1">
          <button 
            type="button"
            onClick={() => { setIsBulk(false); setMessage({type:'', text:''}); }}
            className={`px-4 py-2 text-sm font-bold rounded-md transition ${!isBulk ? 'bg-green-500 text-black' : 'text-gray-400 hover:text-white'}`}
          >
            Single Upload
          </button>
          <button 
            type="button"
            onClick={() => { setIsBulk(true); setMessage({type:'', text:''}); }}
            className={`px-4 py-2 text-sm font-bold rounded-md transition ${isBulk ? 'bg-green-500 text-black' : 'text-gray-400 hover:text-white'}`}
          >
            Bulk Upload
          </button>
        </div>
      </div>
      
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
        
        {message.text && (
          <div className={`p-4 rounded-md mb-6 ${message.type === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500' : 'bg-green-500/10 text-green-500 border border-green-500'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {!isBulk && (
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">Song Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required={!isBulk} className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
              </div>
            )}
            <div className={isBulk ? "md:col-span-2" : ""}>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Artist</label>
              <input type="text" name="artist" value={formData.artist} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Description</label>
            <input type="text" name="desc" value={formData.desc} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Album</label>
              <input type="text" name="album" value={formData.album} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Genre</label>
              <input type="text" name="genre" value={formData.genre} onChange={handleChange} required className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">Language</label>
              <select name="language" value={formData.language} onChange={handleChange} className="w-full bg-gray-800 text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-green-500">
                <option value="English">English</option>
                <option value="Telugu">Telugu</option>
                <option value="Hindi">Hindi</option>
                <option value="Tamil">Tamil</option>
                <option value="Spanish">Spanish</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="border border-dashed border-gray-600 rounded p-4 text-center hover:bg-gray-800/50 transition">
              <label className="block text-sm font-bold text-gray-300 mb-2 cursor-pointer">
                {isBulk ? 'Upload Common Cover Image' : 'Upload Cover Image'}
                <input id="imagePicker" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="hidden" />
              </label>
              <span className="text-xs text-gray-500">{imageFile ? imageFile.name : 'No image selected'}</span>
            </div>
            <div className="border border-dashed border-gray-600 rounded p-4 text-center hover:bg-gray-800/50 transition">
              <label className="block text-sm font-bold text-gray-300 mb-2 cursor-pointer">
                {isBulk ? 'Select Multiple Audio Files (MP3)' : 'Upload Audio File (MP3)'}
                <input id="audioPicker" type="file" accept="audio/*" multiple={isBulk} onChange={handleAudioFileChange} className="hidden" />
              </label>
              <span className="text-xs text-gray-500">
                {isBulk 
                  ? (audioFiles.length > 0 ? `${audioFiles.length} files selected` : 'No audio files selected')
                  : (audioFile ? audioFile.name : 'No audio selected')}
              </span>
            </div>
          </div>

          {loading && isBulk && (
            <div className="w-full bg-gray-800 rounded-full h-2.5 mt-4">
              <div className="bg-green-500 h-2.5 rounded-full transition-all" style={{ width: `${(uploadProgress.current / uploadProgress.total) * 100}%` }}></div>
              <p className="text-xs text-center mt-2 text-gray-400">Uploading {uploadProgress.current} out of {uploadProgress.total}...</p>
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-full mt-6 transition disabled:opacity-50">
            {loading ? 'Uploading & Processing...' : (isBulk ? 'Upload All Songs' : 'Upload Song')}
          </button>
        </form>
      </div>
    </div>
  );
}

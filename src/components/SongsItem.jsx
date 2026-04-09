import PropTypes from 'prop-types';
import { useContext, useState } from "react"
import { usePlayer } from "../context/PlayerContext"
import { useData } from "../context/DataContext"

function SongsItem({ image, name, desc, id }) {
    const { playSong } = usePlayer();
    const { songsData } = useData();
    const [loading, setLoading] = useState(false);

    const handleClick = async () => {
        try {
            setLoading(true);
            // Find the full song object from context
            const song = songsData.find(s => s._id === id);
            if (song) {
                playSong(song, songsData);
            }
        } catch (err) {
            console.error('Failed to play song:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div key={id} onClick={handleClick} className={`min-w-[180px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26] ${loading ? 'opacity-50' : ''}`}>
            <img className="rounded" src={image} alt="song img" />
            <p className="font-bold mt-2 mb-1">{name}</p>
            <p className="text-slate-200 text-sm">{desc}</p>
        </div>
    )
}

SongsItem.propTypes = {
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  desc: PropTypes.string,
  id: PropTypes.string.isRequired
};

export default SongsItem
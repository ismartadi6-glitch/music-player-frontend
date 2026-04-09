import { useLocation } from "react-router-dom"
import DisplayHome from "./DisplayHome"
import DisplayAlbum from "./DisplayAlbum"
import { useRef, useEffect } from "react"
import { useData } from "../context/DataContext";

function Display() {
    const { albumsData } = useData();

    const displayRef = useRef();
    const location = useLocation();
    const isAlbum = location.pathname.includes("album");
    const albumId = isAlbum ? location.pathname.split('/').pop() : "";
    const bgColor = isAlbum && albumsData.length > 0 ? albumsData.find((album) => (album._id === albumId))?.bgColour || "#121212" : "#121212";

    useEffect(() => {
        if (isAlbum) {
            displayRef.current.style.background = `linear-gradient(${bgColor},#121212)`;
        } else {
            displayRef.current.style.background = `#121212`;
        }
    }, [isAlbum, bgColor]);

    return (
        <div ref={displayRef} className="w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white lg:w-[75%] lg:ml-0">
            {albumsData.length > 0 ?
                (isAlbum ? <DisplayAlbum album={albumsData.find((album) => (album._id === albumId))} /> : <DisplayHome />)
                : <DisplayHome />}
        </div>
    )
}

export default Display
import React, { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import DisplayHome from './DisplayHome'
import DisplayAlbum from './DisplayAlbum'
import { albumsData } from '../assets/assets'

const Display = () => {
  const displayRef = useRef(null);
  const location = useLocation();
  const isAlbum = location.pathname.includes("album");
  const albumId = isAlbum ? location.pathname.split("/").pop() : "";
  const albumObj = albumsData.find((album) => String(album.id) === albumId);
  const bgColor = albumObj ? albumObj.bgColor : "#121212";

  useEffect(() => {
    if (!displayRef.current) return;
    if (isAlbum && albumObj) {
      displayRef.current.style.background = `linear-gradient(${bgColor}, #121212)`;
    } else {
      displayRef.current.style.background = `#121212`;
    }
  }, [isAlbum, bgColor, albumObj]);

  return (
    <div
      ref={displayRef}
      className='flex-1 w-full min-w-0 m-0 sm:m-2 px-4 sm:px-6 pt-4 pb-6 sm:rounded bg-[#121212] text-white overflow-y-auto overflow-x-hidden lg:ml-0 transition-colors duration-300'
    >
      <Routes>
        <Route path='/' element={<DisplayHome />} />
        <Route path='/album/:id' element={<DisplayAlbum />} />
      </Routes>
    </div>
  )
}

export default Display

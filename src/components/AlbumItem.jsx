import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const AlbumItem = ({ image, name, desc, id }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/album/${id}`)}
      className='min-w-[155px] w-[155px] sm:min-w-[180px] sm:w-[180px] p-2.5 sm:p-3 rounded-lg cursor-pointer hover:bg-[#ffffff1f] transition group shrink-0'
    >
      <div className='relative'>
        <img className='rounded-md w-full aspect-square object-cover' src={image} alt={name} />
        <div className='absolute bottom-2 right-2 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200'>
          <img className='w-4 invert brightness-0 ml-0.5' src={assets.play_icon} alt='' />
        </div>
      </div>
      <p className='font-bold mt-2 mb-1 text-sm sm:text-base truncate'>{name}</p>
      <p className='text-neutral-400 text-xs sm:text-sm line-clamp-2'>{desc}</p>
    </div>
  )
}

export default AlbumItem

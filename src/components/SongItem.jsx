import React, { useContext } from 'react'
import { PlayerContext } from '../context/PlayerContext'
import { assets } from '../assets/assets'

const SongItem = ({ image, name, desc, id }) => {
  const { playWithId, track, playStatus, pause, play } = useContext(PlayerContext);
  const isCurrent = track.id === id;

  const handleClick = () => {
    if (isCurrent) {
      if (playStatus) {
        pause();
      } else {
        play();
      }
    } else {
      playWithId(id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`min-w-[155px] w-[155px] sm:min-w-[180px] sm:w-[180px] p-2.5 sm:p-3 rounded-lg cursor-pointer hover:bg-[#ffffff1f] transition group shrink-0 ${
        isCurrent ? 'bg-[#ffffff1a]' : ''
      }`}
    >
      <div className='relative'>
        <img className='rounded-md w-full aspect-square object-cover' src={image} alt={name} />
        <div
          className={`absolute bottom-2 right-2 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-xl transition-all duration-200 ${
            isCurrent && playStatus
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
          }`}
        >
          <img
            className='w-4 invert brightness-0'
            src={isCurrent && playStatus ? assets.pause_icon : assets.play_icon}
            alt=''
          />
        </div>
      </div>
      <p className={`font-bold mt-2 mb-1 text-sm sm:text-base truncate ${isCurrent ? 'text-green-400' : ''}`}>
        {name}
      </p>
      <p className='text-neutral-400 text-xs sm:text-sm line-clamp-2'>{desc}</p>
    </div>
  )
}

export default SongItem

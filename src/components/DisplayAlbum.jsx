import React, { useContext } from 'react'
import Navbar from './Navbar'
import { useNavigate, useParams } from 'react-router-dom'
import { albumsData, assets, songsData } from '../assets/assets';
import { PlayerContext } from '../context/PlayerContext';

const DisplayAlbum = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const albumData = albumsData.find((item) => String(item.id) === String(id));
  const { playWithId, track, playStatus, pause, play, likedSongs, toggleLike } = useContext(PlayerContext);

  if (!albumData) {
    return (
      <>
        <Navbar />
        <div className='mt-16 text-center'>
          <p className='text-xl font-bold mb-4'>Playlist not found</p>
          <button
            onClick={() => navigate('/')}
            className='px-5 py-2 bg-white text-black rounded-full font-semibold text-sm hover:scale-105 transition'
          >
            Back to Home
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className='mt-8 sm:mt-10 flex gap-6 sm:gap-8 flex-col md:flex-row md:items-end'>
        <img
          className='w-44 h-44 sm:w-48 sm:h-48 object-cover rounded shadow-2xl mx-auto md:mx-0'
          src={albumData.image}
          alt={albumData.name}
        />
        <div className='flex flex-col text-center md:text-left'>
          <p className='text-xs sm:text-sm uppercase tracking-wider font-semibold text-neutral-300'>
            Playlist
          </p>
          <h2 className='text-3xl sm:text-5xl lg:text-7xl font-bold mb-3 sm:mb-4 mt-1'>
            {albumData.name}
          </h2>
          <h4 className='text-neutral-300 text-sm sm:text-base'>{albumData.desc}</h4>
          <p className='mt-2 text-xs sm:text-sm text-neutral-300 flex flex-wrap items-center justify-center md:justify-start gap-1.5'>
            <img className='inline-block w-5' src={assets.spotify_logo} alt='Spotify' />
            <b className='text-white'>Spotify</b>
            <span>• 1,323,154 likes</span>
            <span>• <b>{songsData.length} songs,</b> about 25 min</span>
          </p>
          <div className='mt-5 flex items-center justify-center md:justify-start gap-4'>
            <button
              onClick={() => {
                if (playStatus) {
                  pause();
                } else {
                  playWithId(songsData[0].id);
                }
              }}
              className='w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 hover:scale-105 transition flex items-center justify-center shadow-lg'
              aria-label={playStatus ? 'Pause playlist' : 'Play playlist'}
            >
              <img
                className='w-5 invert brightness-0'
                src={playStatus ? assets.pause_icon : assets.play_icon}
                alt=''
              />
            </button>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-[1fr_auto] sm:grid-cols-3 md:grid-cols-4 mt-8 sm:mt-10 mb-3 pl-2 pr-2 text-[#a7a7a7] text-xs sm:text-sm'>
        <p><b className='mr-4'>#</b>Title</p>
        <p className='hidden sm:block'>Album</p>
        <p className='hidden md:block'>Date Added</p>
        <div className='flex items-center justify-end sm:justify-center gap-4'>
          <img className='w-4' src={assets.clock_icon} alt='Duration' />
        </div>
      </div>
      <hr className='border-neutral-800 mb-2' />

      <div className='flex flex-col'>
        {songsData.map((item, index) => {
          const isCurrent = track.id === item.id;
          const isLiked = likedSongs.includes(item.id);
          return (
            <div
              onClick={() => (isCurrent && playStatus ? pause() : isCurrent ? play() : playWithId(item.id))}
              key={item.id}
              className={`grid grid-cols-[1fr_auto] sm:grid-cols-3 md:grid-cols-4 gap-2 p-2 items-center rounded cursor-pointer transition group ${
                isCurrent ? 'bg-[#ffffff26] text-green-400' : 'text-[#a7a7a7] hover:bg-[#ffffff1a]'
              }`}
            >
              <div className='flex items-center min-w-0 pr-2'>
                <b className='mr-3 sm:mr-4 w-4 text-center text-xs sm:text-sm shrink-0'>
                  {isCurrent && playStatus ? '▶' : index + 1}
                </b>
                <img className='w-10 h-10 object-cover rounded mr-3 sm:mr-4 shrink-0' src={item.image} alt={item.name} />
                <div className='min-w-0'>
                  <p className={`font-medium text-sm sm:text-base truncate ${isCurrent ? 'text-green-400' : 'text-white'}`}>
                    {item.name}
                  </p>
                  <p className='text-xs text-neutral-400 truncate sm:hidden'>{albumData.name}</p>
                </div>
              </div>
              <p className='text-[14px] hidden sm:block truncate pr-2'>{albumData.name}</p>
              <p className='text-[14px] hidden md:block'>5 days ago</p>
              <div className='flex items-center justify-end sm:justify-center gap-4'>
                <button
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(item.id);
                  }}
                  className={`text-sm transition ${isLiked ? 'text-green-500 opacity-100' : 'opacity-60 sm:opacity-0 group-hover:opacity-100 hover:text-white'}`}
                  aria-label={isLiked ? `Unlike ${item.name}` : `Like ${item.name}`}
                  title={isLiked ? 'Remove from Liked Songs' : 'Save to Liked Songs'}
                >
                  {isLiked ? '♥' : '♡'}
                </button>
                <p className='text-xs sm:text-[15px] w-10 text-right'>{item.duration}</p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  )
}

export default DisplayAlbum

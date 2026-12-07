import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { PlayerContext } from '../context/PlayerContext'

const formatTime = (minute, second) => {
  const m = Number.isFinite(minute) ? minute : 0;
  const s = Number.isFinite(second) ? second : 0;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const Player = () => {
  const {
    track,
    seekBar,
    seekBg,
    playStatus,
    play,
    pause,
    time,
    previous,
    next,
    seekSong,
    isShuffle,
    toggleShuffle,
    isLoop,
    toggleLoop,
    volume,
    changeVolume,
    isMuted,
    toggleMute,
    likedSongs,
    toggleLike,
  } = useContext(PlayerContext);

  const isLiked = likedSongs.includes(track.id);
  const effectiveVolume = isMuted ? 0 : volume;

  return (
    <div className='w-full bg-black border-t border-neutral-900 flex flex-col lg:flex-row items-center justify-between text-white px-3 sm:px-4 py-2 lg:py-0 lg:h-[84px] shrink-0 gap-2 lg:gap-0'>
      {/* Left: Track info (visible on all screen sizes, compact on mobile) */}
      <div className='w-full lg:w-[28%] flex items-center justify-between lg:justify-start gap-3 min-w-0'>
        <div className='flex items-center gap-3 min-w-0 flex-1'>
          <img
            className='w-10 h-10 sm:w-12 sm:h-12 rounded object-cover shrink-0'
            src={track.image}
            alt={track.name}
          />
          <div className='min-w-0'>
            <p className='text-sm font-semibold truncate'>{track.name}</p>
            <p className='text-xs text-neutral-400 truncate'>{track.desc}</p>
          </div>
          <button
            type='button'
            onClick={() => toggleLike(track.id)}
            className={`ml-1 text-base shrink-0 transition ${
              isLiked ? 'text-green-500' : 'text-neutral-400 hover:text-white'
            }`}
            aria-label={isLiked ? 'Unlike song' : 'Like song'}
          >
            {isLiked ? '♥' : '♡'}
          </button>
        </div>

        {/* Mobile quick controls on right side of track row */}
        <div className='flex items-center gap-3 lg:hidden shrink-0'>
          <button type='button' onClick={previous} className='p-1 cursor-pointer' aria-label='Previous track'>
            <img className='w-4' src={assets.prev_icon} alt='' />
          </button>
          <button
            type='button'
            onClick={playStatus ? pause : play}
            className='w-8 h-8 rounded-full bg-white flex items-center justify-center cursor-pointer'
            aria-label={playStatus ? 'Pause' : 'Play'}
          >
            <img
              className='w-3.5 invert'
              src={playStatus ? assets.pause_icon : assets.play_icon}
              alt=''
            />
          </button>
          <button type='button' onClick={next} className='p-1 cursor-pointer' aria-label='Next track'>
            <img className='w-4' src={assets.next_icon} alt='' />
          </button>
        </div>
      </div>

      {/* Center: Playback controls + Seekbar */}
      <div className='w-full lg:w-[44%] flex flex-col items-center gap-1'>
        <div className='hidden lg:flex items-center gap-5'>
          <button
            type='button'
            onClick={toggleShuffle}
            className={`relative cursor-pointer transition ${
              isShuffle ? 'opacity-100' : 'opacity-65 hover:opacity-100'
            }`}
            aria-label='Toggle shuffle'
            title='Shuffle'
          >
            <img className='w-4' src={assets.shuffle_icon} alt='' />
            {isShuffle && (
              <span className='absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-500' />
            )}
          </button>
          <button
            type='button'
            onClick={previous}
            className='cursor-pointer opacity-80 hover:opacity-100 transition'
            aria-label='Previous track'
          >
            <img className='w-4' src={assets.prev_icon} alt='' />
          </button>
          <button
            type='button'
            onClick={playStatus ? pause : play}
            className='w-8 h-8 rounded-full bg-white flex items-center justify-center cursor-pointer hover:scale-105 transition'
            aria-label={playStatus ? 'Pause' : 'Play'}
          >
            <img
              className='w-3.5 invert'
              src={playStatus ? assets.pause_icon : assets.play_icon}
              alt=''
            />
          </button>
          <button
            type='button'
            onClick={next}
            className='cursor-pointer opacity-80 hover:opacity-100 transition'
            aria-label='Next track'
          >
            <img className='w-4' src={assets.next_icon} alt='' />
          </button>
          <button
            type='button'
            onClick={toggleLoop}
            className={`relative cursor-pointer transition ${
              isLoop ? 'opacity-100' : 'opacity-65 hover:opacity-100'
            }`}
            aria-label='Toggle repeat'
            title='Repeat'
          >
            <img className='w-4' src={assets.loop_icon} alt='' />
            {isLoop && (
              <span className='absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-500' />
            )}
          </button>
        </div>

        <div className='w-full flex items-center gap-2 sm:gap-3'>
          <p className='text-[11px] sm:text-xs text-neutral-400 w-8 text-right tabular-nums'>
            {formatTime(time.currentTime.minute, time.currentTime.second)}
          </p>
          <div
            ref={seekBg}
            onClick={seekSong}
            className='flex-1 max-w-[500px] h-1.5 bg-neutral-700 rounded-full cursor-pointer group flex items-center'
          >
            <hr
              ref={seekBar}
              className='h-1.5 border-none w-0 bg-green-500 group-hover:bg-green-400 rounded-full transition-all duration-75'
            />
          </div>
          <p className='text-[11px] sm:text-xs text-neutral-400 w-8 tabular-nums'>
            {time.totalTime.minute || time.totalTime.second
              ? formatTime(time.totalTime.minute, time.totalTime.second)
              : track.duration}
          </p>
        </div>
      </div>

      {/* Right: Extra controls & interactive Volume */}
      <div className='hidden lg:flex w-[28%] items-center justify-end gap-3 opacity-85'>
        <img className='w-4 opacity-70 hover:opacity-100 cursor-pointer' src={assets.plays_icon} alt='' />
        <img className='w-4 opacity-70 hover:opacity-100 cursor-pointer' src={assets.mic_icon} alt='' />
        <img className='w-4 opacity-70 hover:opacity-100 cursor-pointer' src={assets.queue_icon} alt='' />
        <img className='w-4 opacity-70 hover:opacity-100 cursor-pointer' src={assets.speaker_icon} alt='' />
        <button
          type='button'
          onClick={toggleMute}
          className='cursor-pointer opacity-80 hover:opacity-100'
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          <img
            className={`w-4 ${isMuted ? 'opacity-40' : ''}`}
            src={assets.volume_icon}
            alt=''
          />
        </button>
        <input
          type='range'
          min='0'
          max='1'
          step='0.01'
          value={effectiveVolume}
          onChange={(e) => changeVolume(parseFloat(e.target.value))}
          className='w-20 accent-green-500 cursor-pointer h-1'
          aria-label='Volume'
        />
        <img className='w-4 opacity-70 hover:opacity-100 cursor-pointer' src={assets.mini_player_icon} alt='' />
        <img className='w-4 opacity-70 hover:opacity-100 cursor-pointer' src={assets.zoom_icon} alt='' />
      </div>
    </div>
  )
}

export default Player

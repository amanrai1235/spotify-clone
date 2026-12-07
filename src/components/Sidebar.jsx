import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useLocation, useNavigate } from 'react-router-dom'
import { PlayerContext } from '../context/PlayerContext';

const Sidebar = ({ mobileLibraryOpen, setMobileLibraryOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    searchOpen,
    setSearchOpen,
    setActiveCategory,
    playlists,
    createPlaylist,
    likedSongs,
  } = useContext(PlayerContext);

  const handleGoHome = () => {
    setSearchOpen(false);
    setActiveCategory('All');
    navigate('/');
    setMobileLibraryOpen(false);
  };

  const handleOpenSearch = () => {
    setSearchOpen(true);
    setActiveCategory('All');
    navigate('/');
    setMobileLibraryOpen(false);
  };

  const handleBrowsePodcasts = () => {
    setSearchOpen(false);
    setActiveCategory('Podcasts');
    navigate('/');
    setMobileLibraryOpen(false);
  };

  const sidebarContent = (
    <div className='w-full h-full p-2 flex flex-col gap-2 text-white'>
      <div className='bg-[#121212] rounded flex flex-col justify-around py-3 gap-3'>
        <div className='flex items-center justify-between px-4 lg:hidden'>
          <div className='flex items-center gap-2'>
            <img className='w-6' src={assets.spotify_logo} alt='Spotify' />
            <span className='font-bold text-base'>Spotify</span>
          </div>
          <button
            type='button'
            onClick={() => setMobileLibraryOpen(false)}
            className='text-neutral-400 hover:text-white text-xl px-2 py-1'
            aria-label='Close menu'
          >
            ✕
          </button>
        </div>
        <button
          type='button'
          onClick={handleGoHome}
          className={`flex items-center gap-3 pl-6 lg:pl-8 py-1 cursor-pointer text-left transition ${
            location.pathname === '/' && !searchOpen ? 'text-white' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <img className='w-6' src={assets.home_icon} alt='' />
          <p className='font-bold'>Home</p>
        </button>
        <button
          type='button'
          onClick={handleOpenSearch}
          className={`flex items-center gap-3 pl-6 lg:pl-8 py-1 cursor-pointer text-left transition ${
            searchOpen ? 'text-white' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <img className='w-6' src={assets.search_icon} alt='' />
          <p className='font-bold'>Search</p>
        </button>
      </div>

      <div className='bg-[#121212] flex-1 min-h-0 rounded flex flex-col overflow-hidden'>
        <div className='p-4 flex items-center justify-between shrink-0'>
          <div className='flex items-center gap-3'>
            <img className='w-7' src={assets.stack_icon} alt='' />
            <p className='font-semibold'>Your Library</p>
          </div>
          <div className='flex items-center gap-3'>
            <button
              type='button'
              onClick={createPlaylist}
              className='p-1.5 rounded-full hover:bg-[#242424] transition'
              title='Create playlist'
              aria-label='Create playlist'
            >
              <img className='w-4' src={assets.plus_icon} alt='' />
            </button>
            <img className='w-4 opacity-75 hidden sm:block' src={assets.arrow_icon} alt='' />
          </div>
        </div>

        <div className='flex-1 overflow-y-auto px-2 pb-3 space-y-3'>
          {likedSongs.length > 0 && (
            <div
              onClick={() => {
                navigate('/album/0');
                setMobileLibraryOpen(false);
              }}
              className='p-3 bg-[#1f1f1f] hover:bg-[#2a2a2a] rounded font-semibold flex items-center justify-between cursor-pointer transition'
            >
              <div>
                <p className='text-sm text-white'>Liked Songs</p>
                <p className='text-xs font-normal text-neutral-400'>
                  Playlist • {likedSongs.length} {likedSongs.length === 1 ? 'song' : 'songs'}
                </p>
              </div>
              <span className='text-green-500 text-lg'>♥</span>
            </div>
          )}

          {playlists.map((pl) => (
            <div
              key={pl.id}
              onClick={() => {
                navigate('/album/0');
                setMobileLibraryOpen(false);
              }}
              className='p-3 bg-[#1a1a1a] hover:bg-[#262626] rounded flex items-center justify-between cursor-pointer transition'
            >
              <div className='min-w-0'>
                <p className='text-sm font-semibold truncate'>{pl.name}</p>
                <p className='text-xs text-neutral-400'>Playlist • AKR</p>
              </div>
            </div>
          ))}

          <div className='p-4 bg-[#242424] rounded font-semibold flex flex-col items-start justify-start gap-1'>
            <h1 className='text-sm sm:text-base'>Create your first playlist</h1>
            <p className='font-light text-xs sm:text-sm text-neutral-300'>It&apos;s easy, we&apos;ll help you</p>
            <button
              type='button'
              onClick={createPlaylist}
              className='px-4 py-1.5 bg-white text-xs sm:text-[14px] text-black rounded-full mt-3 hover:scale-105 transition'
            >
              Create playlist
            </button>
          </div>

          <div className='p-4 bg-[#242424] rounded font-semibold flex flex-col items-start justify-start gap-1'>
            <h1 className='text-sm sm:text-base'>Let&apos;s find some podcasts to follow</h1>
            <p className='font-light text-xs sm:text-sm text-neutral-300'>We&apos;ll keep you updated on new episodes</p>
            <button
              type='button'
              onClick={handleBrowsePodcasts}
              className='px-4 py-1.5 bg-white text-xs sm:text-[14px] text-black rounded-full mt-3 hover:scale-105 transition'
            >
              Browse podcasts
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className='w-[25%] min-w-[260px] max-w-[340px] h-full hidden lg:flex shrink-0'>
        {sidebarContent}
      </aside>

      {mobileLibraryOpen && (
        <div className='fixed inset-0 z-50 lg:hidden flex'>
          <div
            className='fixed inset-0 bg-black/70 backdrop-blur-sm'
            onClick={() => setMobileLibraryOpen(false)}
          />
          <aside className='relative z-10 w-[85%] max-w-[320px] h-full bg-black shadow-2xl'>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}

export default Sidebar

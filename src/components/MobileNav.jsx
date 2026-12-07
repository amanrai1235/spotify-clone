import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useLocation, useNavigate } from 'react-router-dom'
import { PlayerContext } from '../context/PlayerContext'

const MobileNav = ({ onOpenLibrary }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { searchOpen, setSearchOpen, setActiveCategory } = useContext(PlayerContext);

  return (
    <nav className='flex lg:hidden items-center justify-around bg-[#121212] border-t border-neutral-800 py-2 text-xs text-neutral-400 shrink-0'>
      <button
        type='button'
        onClick={() => {
          setSearchOpen(false);
          setActiveCategory('All');
          navigate('/');
        }}
        className={`flex flex-col items-center gap-1 px-4 py-0.5 ${
          location.pathname === '/' && !searchOpen ? 'text-white' : ''
        }`}
      >
        <img className='w-5' src={assets.home_icon} alt='' />
        <span>Home</span>
      </button>

      <button
        type='button'
        onClick={() => {
          setSearchOpen(true);
          setActiveCategory('All');
          navigate('/');
        }}
        className={`flex flex-col items-center gap-1 px-4 py-0.5 ${
          searchOpen ? 'text-white' : ''
        }`}
      >
        <img className='w-5' src={assets.search_icon} alt='' />
        <span>Search</span>
      </button>

      <button
        type='button'
        onClick={onOpenLibrary}
        className='flex flex-col items-center gap-1 px-4 py-0.5 hover:text-white'
      >
        <img className='w-5' src={assets.stack_icon} alt='' />
        <span>Your Library</span>
      </button>
    </nav>
  )
}

export default MobileNav

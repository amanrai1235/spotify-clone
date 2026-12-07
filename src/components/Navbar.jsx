import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { PlayerContext } from '../context/PlayerContext';

const Navbar = () => {
  const navigate = useNavigate();
  const {
    activeCategory,
    setActiveCategory,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
  } = useContext(PlayerContext);

  const categories = ['All', 'Music', 'Podcasts'];

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    navigate('/');
  };

  return (
    <>
      <div className='w-full flex justify-between items-center font-semibold gap-2'>
        <div className='flex items-center gap-2 shrink-0'>
          <button
            type='button'
            onClick={() => navigate(-1)}
            className='w-8 h-8 bg-black/80 hover:bg-black p-2 rounded-full cursor-pointer flex items-center justify-center transition'
            aria-label='Go back'
          >
            <img className='w-full' src={assets.arrow_left} alt='' />
          </button>
          <button
            type='button'
            onClick={() => navigate(1)}
            className='w-8 h-8 bg-black/80 hover:bg-black p-2 rounded-full cursor-pointer flex items-center justify-center transition'
            aria-label='Go forward'
          >
            <img className='w-full' src={assets.arrow_right} alt='' />
          </button>
        </div>

        {searchOpen && (
          <div className='flex-1 min-w-0 max-w-md mx-1 sm:mx-2 flex items-center bg-[#242424] rounded-full px-3 py-1.5 border border-transparent focus-within:border-white/40'>
            <img className='w-4 opacity-70 mr-2 shrink-0' src={assets.search_icon} alt='' />
            <input
              type='text'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='What do you want to play?'
              autoFocus
              className='bg-transparent text-white text-xs sm:text-sm font-normal outline-none w-full placeholder:text-neutral-400'
            />
            {searchQuery && (
              <button
                type='button'
                onClick={() => setSearchQuery('')}
                className='text-neutral-400 hover:text-white text-xs px-1.5'
                aria-label='Clear search'
              >
                ✕
              </button>
            )}
          </div>
        )}

        <div className='flex items-center gap-2 sm:gap-3 shrink-0'>
          <button
            type='button'
            onClick={() => setSearchOpen((prev) => !prev)}
            className='sm:hidden bg-black/80 p-2 rounded-full cursor-pointer flex items-center justify-center'
            aria-label='Toggle search'
          >
            <img className='w-4' src={assets.search_icon} alt='' />
          </button>
          <p className='bg-white text-black text-xs sm:text-[14px] px-3 sm:px-4 py-1.5 rounded-2xl hidden md:block cursor-pointer hover:scale-105 transition'>
            Explore Premium
          </p>
          <p className='bg-black text-xs sm:text-[14px] px-3 py-1.5 rounded-2xl hidden sm:block cursor-pointer hover:bg-neutral-900 transition'>
            Install App
          </p>
          <p
            onClick={() => navigate('/')}
            className='bg-cyan-500 text-black w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center cursor-pointer text-xs sm:text-sm font-bold'
            title='AKR'
          >
            AKR
          </p>
        </div>
      </div>

      <div className='flex items-center gap-2 mt-4 overflow-x-auto pb-1'>
        {categories.map((cat) => (
          <button
            key={cat}
            type='button'
            onClick={() => handleCategoryClick(cat)}
            className={`px-4 py-1 rounded-2xl text-xs sm:text-sm font-medium cursor-pointer transition shrink-0 ${
              activeCategory === cat
                ? 'bg-white text-black'
                : 'bg-[#242424] text-white hover:bg-[#333333]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </>
  )
}

export default Navbar

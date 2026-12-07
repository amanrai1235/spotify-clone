import React, { useContext } from 'react'
import Navbar from './Navbar'
import { albumsData, songsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import SongItem from './SongItem'
import { PlayerContext } from '../context/PlayerContext'

const DisplayHome = () => {
  const { activeCategory, searchOpen, searchQuery } = useContext(PlayerContext);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredAlbums = albumsData.filter((album) => {
    if (!normalizedQuery) return true;
    return (
      album.name.toLowerCase().includes(normalizedQuery) ||
      album.desc.toLowerCase().includes(normalizedQuery)
    );
  });

  const filteredSongs = songsData.filter((song) => {
    if (!normalizedQuery) return true;
    return (
      song.name.toLowerCase().includes(normalizedQuery) ||
      song.desc.toLowerCase().includes(normalizedQuery)
    );
  });

  const showCharts = activeCategory === 'All' || activeCategory === 'Podcasts';
  const showSongs = activeCategory === 'All' || activeCategory === 'Music';

  return (
    <>
      <Navbar />
      {searchOpen && normalizedQuery && filteredAlbums.length === 0 && filteredSongs.length === 0 ? (
        <div className='mt-14 text-center text-neutral-400'>
          <p className='text-lg font-semibold text-white mb-1'>No results found for "{searchQuery}"</p>
          <p className='text-sm'>Please check your spelling or try searching for another song or playlist.</p>
        </div>
      ) : (
        <>
          {showCharts && filteredAlbums.length > 0 && (
            <div className='mb-6'>
              <h1 className='my-4 sm:my-5 font-bold text-xl sm:text-2xl'>
                {activeCategory === 'Podcasts' ? 'Featured Podcasts & Charts' : 'Featured Charts'}
              </h1>
              <div className='flex gap-2 sm:gap-3 overflow-x-auto pb-2'>
                {filteredAlbums.map((item) => (
                  <AlbumItem
                    key={item.id}
                    name={item.name}
                    desc={item.desc}
                    id={item.id}
                    image={item.image}
                  />
                ))}
              </div>
            </div>
          )}

          {showSongs && filteredSongs.length > 0 && (
            <div className='mb-4'>
              <h1 className='my-4 sm:my-5 font-bold text-xl sm:text-2xl'>Today&apos;s Biggest Hits</h1>
              <div className='flex gap-2 sm:gap-3 overflow-x-auto pb-2'>
                {filteredSongs.map((item) => (
                  <SongItem
                    key={item.id}
                    name={item.name}
                    desc={item.desc}
                    id={item.id}
                    image={item.image}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </>
  )
}

export default DisplayHome

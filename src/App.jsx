import React, { useContext, useState } from 'react'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import Display from './components/Display'
import MobileNav from './components/MobileNav'
import { PlayerContext } from './context/PlayerContext'

const App = () => {
  const { audioRef, track, handleTrackEnded } = useContext(PlayerContext);
  const [mobileLibraryOpen, setMobileLibraryOpen] = useState(false);

  return (
    <div className='h-[100dvh] w-full bg-black flex flex-col overflow-hidden select-none'>
      <div className='flex-1 min-h-0 flex relative overflow-hidden'>
        <Sidebar
          mobileLibraryOpen={mobileLibraryOpen}
          setMobileLibraryOpen={setMobileLibraryOpen}
        />
        <Display />
      </div>
      <Player />
      <MobileNav onOpenLibrary={() => setMobileLibraryOpen(true)} />
      <audio
        ref={audioRef}
        src={track.file}
        preload='auto'
        onEnded={handleTrackEnded}
      ></audio>
    </div>
  )
}

export default App

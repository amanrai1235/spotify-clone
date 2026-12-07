import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const audioRef = useRef(null);
  const seekBg = useRef(null);
  const seekBar = useRef(null);

  const [track, setTrack] = useState(songsData[0]);
  const [playStatus, setPlayStatus] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isLoop, setIsLoop] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [likedSongs, setLikedSongs] = useState([]);
  const [playlists, setPlaylists] = useState([
    { id: 1, name: "My Playlist #1", count: 0 },
  ]);
  const [time, setTime] = useState({
    currentTime: {
      second: 0,
      minute: 0,
    },
    totalTime: {
      second: 0,
      minute: 0,
    },
  });

  const play = () => {
    if (!audioRef.current) return;
    audioRef.current.play().catch(() => {});
    setPlayStatus(true);
  };

  const pause = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setPlayStatus(false);
  };

  const playWithId = async (id) => {
    const selectedTrack = songsData.find((song) => song.id === id) || songsData[0];
    setTrack(selectedTrack);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
        setPlayStatus(true);
      }
    }, 0);
  };

  const previous = async () => {
    const currentIndex = songsData.findIndex((song) => song.id === track.id);
    if (currentIndex > 0) {
      await playWithId(songsData[currentIndex - 1].id);
    } else {
      await playWithId(songsData[songsData.length - 1].id);
    }
  };

  const next = async () => {
    if (isShuffle && songsData.length > 1) {
      let randomIndex = Math.floor(Math.random() * songsData.length);
      while (songsData[randomIndex].id === track.id) {
        randomIndex = Math.floor(Math.random() * songsData.length);
      }
      await playWithId(songsData[randomIndex].id);
      return;
    }

    const currentIndex = songsData.findIndex((song) => song.id === track.id);
    if (currentIndex < songsData.length - 1) {
      await playWithId(songsData[currentIndex + 1].id);
    } else {
      await playWithId(songsData[0].id);
    }
  };

  const seekSong = (e) => {
    if (!audioRef.current || !seekBg.current || !audioRef.current.duration) return;
    const rect = seekBg.current.getBoundingClientRect();
    const offsetX = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
    audioRef.current.currentTime = (offsetX / rect.width) * audioRef.current.duration;
  };

  const changeVolume = (newVol) => {
    const clamped = Math.min(Math.max(newVol, 0), 1);
    setVolume(clamped);
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
    }
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      audioRef.current.muted = clamped === 0;
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  const toggleShuffle = () => {
    setIsShuffle((prev) => !prev);
  };

  const toggleLoop = () => {
    setIsLoop((prev) => !prev);
  };

  const toggleLike = (id) => {
    setLikedSongs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const createPlaylist = () => {
    setPlaylists((prev) => [
      ...prev,
      { id: Date.now(), name: `My Playlist #${prev.length + 1}`, count: 0 },
    ]);
  };

  const handleTrackEnded = () => {
    if (isLoop && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      return;
    }
    next();
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;

    const updateTime = () => {
      if (!audio.duration || Number.isNaN(audio.duration)) return;

      if (seekBar.current) {
        seekBar.current.style.width =
          Math.floor((audio.currentTime / audio.duration) * 100) + "%";
      }

      setTime({
        currentTime: {
          second: Math.floor(audio.currentTime % 60),
          minute: Math.floor(audio.currentTime / 60),
        },
        totalTime: {
          second: Math.floor(audio.duration % 60),
          minute: Math.floor(audio.duration / 60),
        },
      });
    };

    audio.ontimeupdate = updateTime;
    audio.onloadedmetadata = updateTime;

    return () => {
      if (audio) {
        audio.ontimeupdate = null;
        audio.onloadedmetadata = null;
      }
    };
  }, [track, volume, isMuted]);

  const contextValue = {
    audioRef,
    seekBar,
    seekBg,
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    setTime,
    play,
    pause,
    playWithId,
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
    activeCategory,
    setActiveCategory,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    likedSongs,
    toggleLike,
    playlists,
    createPlaylist,
    handleTrackEnded,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;

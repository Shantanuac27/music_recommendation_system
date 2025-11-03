import { createContext, useContext, useState, useEffect } from 'react';
import { audiusApi } from '../services/audiusApi';
import { userApi } from '../services/api';
import { useAuth } from './AuthContext';

const MusicContext = createContext();

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

export const MusicProvider = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedSongs, setLikedSongs] = useState([]);       // stores only IDs
  const [likedSongsData, setLikedSongsData] = useState([]); // stores song objects
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioRef, setAudioRef] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const { user } = useAuth();

  // load default tracks
  useEffect(() => {
    loadCategoryTracks('hindi');
  }, []);

  // load liked songs if logged in
  useEffect(() => {
    if (user) {
      loadLikedSongs();
    } else {
      setLikedSongs([]);
      setLikedSongsData([]);
    }
  }, [user]);

  const loadCategoryTracks = async (category) => {
    try {
      setLoading(true);
      setError(null);
      let query = '';
      switch (category) {
        case 'hindi':
          query = 'hindi bollywood';
          break;
        case 'english':
          query = 'english pop rock';
          break;
        case 'popular':
          const trendingData = await audiusApi.getTrendingTracks(50);
          setSongs(trendingData.results);
          setLoading(false);
          return;
        default:
          query = 'hindi bollywood';
      }
      const data = await audiusApi.searchTracks(query, 50);
      setSongs(data.results);
    } catch (err) {
      setError('Failed to load tracks from Audius. Please try again later.');
      console.error('Error loading tracks:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadLikedSongs = () => {
    if (!user) {
      setLikedSongs([]);
      setLikedSongsData([]);
      return;
    }

    userApi.getLikedSongs()
      .then(response => {
        // ✅ Deduplicate songs
        const uniqueSongs = response.likedSongs.filter(
          (song, index, self) =>
            index === self.findIndex(s => s.id === song.id)
        );

        const songIds = uniqueSongs.map(song => song.id);

        setLikedSongs(songIds);
        setLikedSongsData(uniqueSongs);
      })
      .catch(error => {
        console.error('Failed to load liked songs:', error);
        setLikedSongs([]);
        setLikedSongsData([]);
      });
  };

  const searchTracks = async (query) => {
    try {
      setLoading(true);
      setError(null);
      const data = await audiusApi.searchTracks(query, 50);
      setSongs(data.results);
    } catch (err) {
      setError('Failed to search tracks on Audius. Please try again.');
      console.error('Error searching tracks:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async (songId) => {
    if (!user) {
      throw new Error('Please login to like songs');
    }

    try {
      const songData =
        songs.find(song => song.id === songId) ||
        likedSongsData.find(song => song.id === songId);

      if (!songData) throw new Error('Song data not found');

      const response = await userApi.toggleLike(songId, songData);

      // ✅ dedupe liked songs IDs
      const uniqueIds = [...new Set(response.likedSongs)];
      setLikedSongs(uniqueIds);

      if (response.isLiked) {
        // ✅ add without duplicate
        setLikedSongsData(prev => {
          const updated = [...prev, songData];
          return updated.filter(
            (song, index, self) =>
              index === self.findIndex(s => s.id === song.id)
          );
        });
      } else {
        // ✅ remove on unlike
        setLikedSongsData(prev =>
          prev.filter(song => song.id !== songId)
        );
      }

      return response;
    } catch (error) {
      console.error('Failed to toggle like:', error);

      // fallback
      const newLikedSongs = likedSongs.includes(songId)
        ? likedSongs.filter(id => id !== songId)
        : [...likedSongs, songId];

      setLikedSongs([...new Set(newLikedSongs)]);
      localStorage.setItem('likedSongs', JSON.stringify(newLikedSongs));
      throw error;
    }
  };

  const playSong = (song) => {
    const songIndex = songs.findIndex(s => s.id === song.id);
    setCurrentIndex(songIndex);
    setCurrentSong(song);

    if (audioRef) audioRef.pause();

    const audio = new Audio(song.audio || song.stream_url);
    audio.crossOrigin = "anonymous";

    audio.addEventListener('timeupdate', () => setCurrentTime(audio.currentTime));
    audio.addEventListener('loadedmetadata', () => setDuration(audio.duration));
    audio.addEventListener('ended', () => {
      setIsPlaying(false);
      setCurrentTime(0);
      playNext();
    });
    audio.addEventListener('error', (e) => {
      console.error('Audio playback error:', e);
      setError('Failed to play this track. It may not be available for streaming.');
      setIsPlaying(false);
    });
    audio.addEventListener('loadstart', () => setError(null));
    audio.addEventListener('canplay', () => setIsPlaying(true));

    setAudioRef(audio);

    audio.play().catch(err => {
      console.error('Error playing audio:', err);
      setError('Unable to play this track. Please try another song.');
      setIsPlaying(false);
    });
  };

  const pauseSong = () => {
    if (audioRef) {
      if (isPlaying) {
        audioRef.pause();
        setIsPlaying(false);
      } else {
        audioRef.play()
          .then(() => setIsPlaying(true))
          .catch(err => {
            console.error('Error resuming audio:', err);
            setError('Unable to resume playback.');
          });
      }
    }
  };

  const stopSong = () => {
    if (audioRef) {
      audioRef.pause();
      audioRef.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentSong(null);
    setCurrentIndex(0);
    setCurrentTime(0);
    setDuration(0);
  };

  const playNext = () => {
    if (songs.length === 0) return;
    const nextIndex = (currentIndex + 1) % songs.length;
    const nextSong = songs[nextIndex];
    if (nextSong) playSong(nextSong);
  };

  const playPrevious = () => {
    if (songs.length === 0) return;
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    const prevSong = songs[prevIndex];
    if (prevSong) playSong(prevSong);
  };

  const getSongById = (id) => songs.find(song => song.id === id);

  const getLikedSongsData = () => likedSongsData;

  const seekTo = (time) => {
    if (audioRef) {
      audioRef.currentTime = time;
      setCurrentTime(time);
    }
  };

  const value = {
    songs,
    loading,
    error,
    likedSongs,
    likedSongsData,
    currentSong,
    isPlaying,
    currentIndex,
    currentTime,
    duration,
    toggleLike,
    playSong,
    pauseSong,
    stopSong,
    playNext,
    playPrevious,
    getSongById,
    getLikedSongsData,
    searchTracks,
    loadTracks: () => loadCategoryTracks('hindi'),
    loadCategoryTracks,
    seekTo,
    loadLikedSongs,
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
    </MusicContext.Provider>
  );
};

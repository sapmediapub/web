import React, { useState, useMemo, useRef, useEffect } from 'react';
import SongCard from '../components/SongCard';
import { Song, SongStatus } from '../types';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { GENRES } from '../constants';
import LicenseSongModal from '../components/LicenseSongModal';
import Pagination from '../components/ui/Pagination';
import { useSongs } from '../contexts/SongContext';

const SuccessAlert: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => (
    <div className="fixed top-20 right-5 bg-green-500 text-white p-4 rounded-lg shadow-lg flex items-center z-50 animate-fade-in-down">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 0118 0z" />
      </svg>
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 text-xl font-bold">&times;</button>
    </div>
);


const SyncCatalog: React.FC = () => {
  const { registeredSongs, isLoading } = useSongs();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('ALL');
  const [selectedMood, setSelectedMood] = useState('ALL');
  const [sortOption, setSortOption] = useState('date_desc');
  const [songToLicense, setSongToLicense] = useState<Song | null>(null);
  const [licenseSuccess, setLicenseSuccess] = useState(false);
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const SONGS_PER_PAGE = 10;

  useEffect(() => {
    // Cleanup audio on component unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handlePlayPause = (song: Song) => {
    if (audioRef.current && playingSongId === song.id) {
      audioRef.current.pause();
      setPlayingSongId(null);
      return;
    }
    
    if (audioRef.current) {
      audioRef.current.pause();
    }

    if (song.preview_url) {
      audioRef.current = new Audio(song.preview_url);
      audioRef.current.play().catch(e => console.error("Error playing audio:", e));
      setPlayingSongId(song.id);
      
      audioRef.current.onended = () => {
        setPlayingSongId(null);
      };
    } else {
        setPlayingSongId(null);
    }
  };

  const availableSongs = useMemo(() => registeredSongs.filter(s => s.available_for_sync), [registeredSongs]);

  const moodTags = useMemo(() => {
    const allTags = new Set<string>();
    availableSongs.forEach(song => song.mood_tags.forEach(tag => allTags.add(tag)));
    return ['ALL', ...Array.from(allTags).sort()];
  }, [availableSongs]);
  
  const filteredAndSortedSongs = useMemo(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    
    let songs = availableSongs.filter(song => {
      const matchesQuery = lowercasedQuery === '' || 
        song.title.toLowerCase().includes(lowercasedQuery) ||
        song.artists.some(artist => artist.toLowerCase().includes(lowercasedQuery));
      
      const matchesGenre = selectedGenre === 'ALL' || song.genre === selectedGenre;
      const matchesMood = selectedMood === 'ALL' || song.mood_tags.includes(selectedMood);

      return matchesQuery && matchesGenre && matchesMood;
    });

    songs.sort((a, b) => {
      const dateA = a.release_date ? new Date(a.release_date).getTime() : 0;
      const dateB = b.release_date ? new Date(b.release_date).getTime() : 0;

      switch (sortOption) {
        case 'date_asc': return dateA - dateB;
        case 'date_desc': return dateB - dateA;
        default: return 0;
      }
    });

    return songs;

  }, [searchQuery, selectedGenre, selectedMood, sortOption, availableSongs]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedGenre, selectedMood, sortOption]);

  const totalPages = Math.ceil(filteredAndSortedSongs.length / SONGS_PER_PAGE);
  const paginatedSongs = useMemo(() => {
    const startIndex = (currentPage - 1) * SONGS_PER_PAGE;
    return filteredAndSortedSongs.slice(startIndex, startIndex + SONGS_PER_PAGE);
  }, [filteredAndSortedSongs, currentPage]);

  const handleOpenLicenseModal = (song: Song) => setSongToLicense(song);
  const handleCloseLicenseModal = () => setSongToLicense(null);

  const handleConfirmLicense = (details: { name: string; email: string; project: string }) => {
    console.log('License request submitted for:', songToLicense?.title, 'with details:', details);
    handleCloseLicenseModal();
    setLicenseSuccess(true);
    setTimeout(() => setLicenseSuccess(false), 5000);
  };

  return (
    <>
      <LicenseSongModal isOpen={!!songToLicense} onClose={handleCloseLicenseModal} onSubmit={handleConfirmLicense} song={songToLicense} />
       {licenseSuccess && (
        <SuccessAlert message="License request sent! Our team will be in touch." onClose={() => setLicenseSuccess(false)} />
      )}
      <div className="space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">Sync Licensing Catalog</h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-300 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            High-quality, pre-cleared music for your film, TV, advertising, and game projects.
          </p>
        </div>
        
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input label="Search Title, Artist..." id="search" placeholder="e.g., Cosmic Drift" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <Select label="Filter by Genre" id="genre-filter" value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
              <option value="ALL">All Genres</option>
              {GENRES.map(genre => <option key={genre} value={genre}>{genre}</option>)}
            </Select>
            <Select label="Filter by Mood" id="mood-filter" value={selectedMood} onChange={(e) => setSelectedMood(e.target.value)}>
              {moodTags.map(tag => <option key={tag} value={tag}>{tag === 'ALL' ? 'All Moods' : tag}</option>)}
            </Select>
            <Select label="Sort by" id="sort-order" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
              <option value="date_desc">Release Date (Newest)</option>
              <option value="date_asc">Release Date (Oldest)</option>
            </Select>
          </div>
        </Card>
        
        {isLoading ? <p className="text-center">Loading catalog...</p> : (
        filteredAndSortedSongs.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedSongs.map(song => (
                <SongCard key={song.id} song={song} onLicenseClick={handleOpenLicenseModal} isPlaying={playingSongId === song.id} onPlayPause={handlePlayPause} />
              ))}
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-white">No Songs Found</h3>
            <p className="text-gray-400 mt-2">Try adjusting your search filters to find what you're looking for.</p>
          </div>
        )
        )}
      </div>
    </>
  );
};

export default SyncCatalog;
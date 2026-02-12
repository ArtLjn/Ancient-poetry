import { useState, useCallback, useEffect } from 'react';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { UploadSection } from '@/sections/UploadSection';
import { PoemGallery } from '@/sections/PoemGallery';
import { ReadingSection } from '@/sections/ReadingSection';
import { ProgressSection } from '@/sections/ProgressSection';
import { Footer } from '@/sections/Footer';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useSpeech } from '@/hooks/useSpeech';
import { defaultPoems } from '@/data/poems';
import type { Poem, LearningProgress, SpeechRate } from '@/types';
import { Toaster, toast } from 'sonner';

function App() {
  // Load poems from local storage or use defaults
  const [poems, setPoems] = useLocalStorage<Poem[]>('xiaoshitong-poems', defaultPoems);
  
  // Load learning progress
  const [progress, setProgress] = useLocalStorage<LearningProgress>('xiaoshitong-progress', {
    totalLearned: 0,
    totalReadAloud: 0,
    streakDays: 1,
    lastLearnedDate: new Date().toISOString().split('T')[0],
  });

  // Current playing state
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);
  const [currentPoem, setCurrentPoem] = useState<Poem | null>(null);
  const [speechRate, setSpeechRate] = useState<SpeechRate>('normal');

  // Speech synthesis hook
  const { isPlaying, speak, stop, changeRate } = useSpeech({
    onEnd: () => {
      setCurrentPlayingId(null);
      // Update progress when finished reading
      if (currentPoem) {
        updateProgress('read');
      }
    },
  });

  // Update streak on mount
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const lastDate = progress.lastLearnedDate;
    
    if (lastDate !== today) {
      const lastDateObj = new Date(lastDate);
      const todayObj = new Date(today);
      const diffDays = Math.floor((todayObj.getTime() - lastDateObj.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        // Consecutive day
        setProgress(prev => ({
          ...prev,
          streakDays: prev.streakDays + 1,
          lastLearnedDate: today,
        }));
      } else if (diffDays > 1) {
        // Streak broken
        setProgress(prev => ({
          ...prev,
          streakDays: 1,
          lastLearnedDate: today,
        }));
      }
    }
  }, []);

  // Handle poem upload
  const handleUpload = useCallback((newPoem: Omit<Poem, 'id' | 'createdAt'>) => {
    const poem: Poem = {
      ...newPoem,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };
    setPoems(prev => [poem, ...prev]);
    toast.success('古诗添加成功！', {
      description: `《${poem.title}》已添加到古诗库`,
    });
  }, [setPoems]);

  // Handle toggle favorite
  const handleToggleFavorite = useCallback((id: string) => {
    setPoems(prev =>
      prev.map(poem =>
        poem.id === id ? { ...poem, isFavorite: !poem.isFavorite } : poem
      )
    );
  }, [setPoems]);

  // Handle play poem
  const handlePlay = useCallback((poem: Poem) => {
    // Stop current if playing
    if (currentPlayingId && currentPlayingId !== poem.id) {
      stop();
    }
    
    setCurrentPlayingId(poem.id);
    setCurrentPoem(poem);
    
    // Combine title, author, dynasty and content for speech
    const fullText = `${poem.title}，${poem.author}${poem.dynasty ? `，${poem.dynasty}` : ''}。${poem.content.join('，')}`;
    speak(fullText);
    
    // Update progress
    updateProgress('learn');
  }, [currentPlayingId, speak, stop]);

  // Handle stop
  const handleStop = useCallback(() => {
    stop();
    setCurrentPlayingId(null);
  }, [stop]);

  // Handle rate change
  const handleRateChange = useCallback((rate: SpeechRate) => {
    setSpeechRate(rate);
    changeRate(rate);
  }, [changeRate]);

  // Update learning progress
  const updateProgress = useCallback((type: 'learn' | 'read') => {
    setProgress(prev => ({
      ...prev,
      totalLearned: type === 'learn' ? prev.totalLearned + 1 : prev.totalLearned,
      totalReadAloud: type === 'read' ? prev.totalReadAloud + 1 : prev.totalReadAloud,
      lastLearnedDate: new Date().toISOString().split('T')[0],
    }));
  }, [setProgress]);

  return (
    <div className="min-h-screen bg-cream">
      <Toaster 
        position="top-center" 
        toastOptions={{
          style: {
            background: '#FDF8F0',
            border: '1px solid rgba(90, 138, 127, 0.2)',
            borderRadius: '1rem',
          },
        }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <PoemGallery
          poems={poems}
          onToggleFavorite={handleToggleFavorite}
          currentPlayingId={currentPlayingId}
          onPlay={handlePlay}
          onStop={handleStop}
          speechRate={speechRate}
          onChangeRate={handleRateChange}
        />
        
        {currentPoem && (
          <ReadingSection
            currentPoem={currentPoem}
            isPlaying={isPlaying}
            speechRate={speechRate}
            onPlay={() => currentPoem && handlePlay(currentPoem)}
            onPause={handleStop}
            onStop={handleStop}
            onChangeRate={handleRateChange}
          />
        )}
        
        <UploadSection onUpload={handleUpload} />
        
        <ProgressSection progress={progress} totalPoems={poems.length} />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;

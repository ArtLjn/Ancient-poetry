import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import type { Poem, SpeechRate } from '@/types';

interface ReadingSectionProps {
  currentPoem: Poem | null;
  isPlaying: boolean;
  speechRate: SpeechRate;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onChangeRate: (rate: SpeechRate) => void;
}

export function ReadingSection({
  currentPoem,
  isPlaying,
  speechRate,
  onPlay,
  onPause,
  onStop,
  onChangeRate,
}: ReadingSectionProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Simulate reading progress
  useEffect(() => {
    if (isPlaying && currentPoem) {
      const lineDuration = speechRate === 'slow' ? 4000 : speechRate === 'fast' ? 2000 : 3000;
      intervalRef.current = setInterval(() => {
        setCurrentLine((prev) => {
          if (prev >= currentPoem.content.length - 1) {
            return 0;
          }
          return prev + 1;
        });
      }, lineDuration);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentPoem, speechRate]);

  // Reset current line when poem changes
  useEffect(() => {
    setCurrentLine(0);
  }, [currentPoem?.id]);

  const handlePlayPause = () => {
    if (isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  const getRateValue = () => {
    switch (speechRate) {
      case 'slow': return 33;
      case 'fast': return 100;
      default: return 66;
    }
  };

  const handleSliderChange = (value: number[]) => {
    const val = value[0];
    if (val < 50) onChangeRate('slow');
    else if (val > 75) onChangeRate('fast');
    else onChangeRate('normal');
  };

  if (!currentPoem) return null;

  return (
    <section className="py-16 bg-gradient-to-br from-mint to-mint-dark rounded-t-[2rem]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-kai text-2xl sm:text-3xl font-bold text-white mb-2">
            跟我一起读
          </h2>
          <p className="text-white/70">
            {currentPoem.title} · {currentPoem.author}
          </p>
        </div>

        {/* Poem display with highlighting */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 mb-8">
          <div className="space-y-3 text-center">
            {currentPoem.content.map((line, index) => (
              <p
                key={index}
                className={`font-song text-xl sm:text-2xl leading-relaxed transition-all duration-300 ${
                  isPlaying && index === currentLine
                    ? 'text-white font-bold scale-105'
                    : isPlaying && index < currentLine
                    ? 'text-white/60'
                    : 'text-white/80'
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Rate control */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
            <Volume2 className="w-5 h-5 text-white/70" />
            <Slider
              value={[getRateValue()]}
              onValueChange={handleSliderChange}
              max={100}
              step={1}
              className="w-24"
            />
            <span className="text-white/70 text-sm w-12">
              {speechRate === 'slow' ? '慢速' : speechRate === 'fast' ? '快速' : '正常'}
            </span>
          </div>

          {/* Play/Pause button */}
          <Button
            onClick={handlePlayPause}
            className="relative w-16 h-16 rounded-full bg-coral hover:bg-coral-dark shadow-glow-coral transition-all duration-300 hover:scale-110"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 text-white" />
            ) : (
              <Play className="w-7 h-7 text-white ml-1" />
            )}
            {isPlaying && (
              <>
                <span className="absolute inset-0 rounded-full bg-coral animate-pulse-ring" />
                <span className="absolute inset-0 rounded-full bg-coral animate-pulse-ring" style={{ animationDelay: '0.5s' }} />
              </>
            )}
          </Button>

          {/* Stop/Reset button */}
          <Button
            onClick={onStop}
            variant="ghost"
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-300"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>

        {/* Progress indicator */}
        <div className="mt-8 flex justify-center gap-2">
          {currentPoem.content.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentLine
                  ? 'bg-white w-6'
                  : index < currentLine
                  ? 'bg-white/50'
                  : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

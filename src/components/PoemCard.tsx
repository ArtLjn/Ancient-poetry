import { Play, Pause, Heart, Volume2, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Poem, SpeechRate } from '@/types';

interface PoemCardProps {
  poem: Poem;
  isPlaying: boolean;
  onPlay: (poem: Poem) => void;
  onStop: () => void;
  onToggleFavorite: (id: string) => void;
  speechRate: SpeechRate;
  onChangeRate: (rate: SpeechRate) => void;
}

export function PoemCard({
  poem,
  isPlaying,
  onPlay,
  onStop,
  onToggleFavorite,
  speechRate,
  onChangeRate,
}: PoemCardProps) {
  const handlePlayClick = () => {
    if (isPlaying) {
      onStop();
    } else {
      onPlay(poem);
    }
  };

  const getRateLabel = (rate: SpeechRate) => {
    switch (rate) {
      case 'slow': return '慢速';
      case 'fast': return '快速';
      default: return '正常';
    }
  };

  return (
    <div
      className="group relative bg-white rounded-3xl p-6 sm:p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1.5"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-mint/10 text-mint text-sm font-medium mb-2">
            {poem.dynasty}
          </span>
          <h3 className="font-kai text-2xl sm:text-3xl font-bold text-ink">
            {poem.title}
          </h3>
        </div>
        <button
          onClick={() => onToggleFavorite(poem.id)}
          className={`p-2 rounded-full transition-all duration-300 ${
            poem.isFavorite
              ? 'bg-coral/10 text-coral scale-110'
              : 'bg-gray-100 text-gray-400 hover:bg-coral/10 hover:text-coral'
          }`}
        >
          <Heart className={`w-5 h-5 ${poem.isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Author */}
      <p className="text-ink/60 text-sm mb-4 flex items-center gap-1">
        <BookOpen className="w-4 h-4" />
        {poem.author}
      </p>

      {/* Content */}
      <div className="space-y-2 mb-8">
        {poem.content.map((line, index) => (
          <p
            key={index}
            className="font-song text-lg sm:text-xl text-ink/90 leading-relaxed tracking-wide"
          >
            {line}
          </p>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        {/* Rate selector */}
        <div className="flex items-center gap-1">
          <Volume2 className="w-4 h-4 text-ink/40 mr-1" />
          {(['slow', 'normal', 'fast'] as SpeechRate[]).map((rate) => (
            <button
              key={rate}
              onClick={() => onChangeRate(rate)}
              className={`px-2 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                speechRate === rate
                  ? 'bg-mint text-white'
                  : 'text-ink/50 hover:text-mint hover:bg-mint/10'
              }`}
            >
              {getRateLabel(rate)}
            </button>
          ))}
        </div>

        {/* Play button */}
        <Button
          onClick={handlePlayClick}
          className={`relative rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 ${
            isPlaying
              ? 'bg-coral hover:bg-coral-dark shadow-glow-coral'
              : 'bg-mint hover:bg-mint-dark shadow-glow'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
          
          {/* Pulse ring when playing */}
          {isPlaying && (
            <span className="absolute inset-0 rounded-full bg-coral animate-pulse-ring" />
          )}
        </Button>
      </div>
    </div>
  );
}

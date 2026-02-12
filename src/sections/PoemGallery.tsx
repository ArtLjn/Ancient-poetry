import { useState, useEffect, useRef } from 'react';
import { PoemCard } from '@/components/PoemCard';
import type { Poem, SpeechRate } from '@/types';

interface PoemGalleryProps {
  poems: Poem[];
  onToggleFavorite: (id: string) => void;
  currentPlayingId: string | null;
  onPlay: (poem: Poem) => void;
  onStop: () => void;
  speechRate: SpeechRate;
  onChangeRate: (rate: SpeechRate) => void;
}

export function PoemGallery({
  poems,
  onToggleFavorite,
  currentPlayingId,
  onPlay,
  onStop,
  speechRate,
  onChangeRate,
}: PoemGalleryProps) {
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-poem-id');
          if (id && entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, id]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px' }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [poems]);

  return (
    <section id="poems" ref={sectionRef} className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-kai text-3xl sm:text-4xl font-bold text-ink mb-4">
            古诗库
          </h2>
          <p className="text-ink/60 text-lg">
            精选经典古诗，点击播放跟读学习
          </p>
        </div>

        {poems.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-mint/10 flex items-center justify-center mx-auto mb-4">
              <span className="font-kai text-3xl text-mint">诗</span>
            </div>
            <p className="text-ink/60 text-lg">还没有古诗，快去上传一首吧！</p>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 column-gap-6 lg:column-gap-8">
            {poems.map((poem, index) => (
              <div
                key={poem.id}
                ref={(el) => {
                  if (el) cardRefs.current.set(poem.id, el);
                }}
                data-poem-id={poem.id}
                className={`break-inside-avoid mb-6 transition-all duration-600 ${
                  visibleCards.has(poem.id)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${Math.min(index * 100, 500)}ms`,
                }}
              >
                <PoemCard
                  poem={poem}
                  isPlaying={currentPlayingId === poem.id}
                  onPlay={onPlay}
                  onStop={onStop}
                  onToggleFavorite={onToggleFavorite}
                  speechRate={speechRate}
                  onChangeRate={onChangeRate}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

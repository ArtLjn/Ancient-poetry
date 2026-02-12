import { useState, useCallback, useRef, useEffect } from 'react';
import type { SpeechRate } from '@/types';

interface UseSpeechOptions {
  onStart?: () => void;
  onEnd?: () => void;
  onPause?: () => void;
  onResume?: () => void;
}

export function useSpeech(options: UseSpeechOptions = {}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [rate, setRate] = useState<SpeechRate>('normal');
  
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const synthRef = useRef<typeof window.speechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const getRateValue = useCallback((r: SpeechRate): number => {
    switch (r) {
      case 'slow': return 0.6;
      case 'fast': return 1.3;
      default: return 0.9;
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (!synthRef.current) return;

    // Cancel any ongoing speech
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = getRateValue(rate);
    utterance.pitch = 0.9; // 降低音调，使声音更浑厚
    utterance.volume = 1; // 保持最大音量
    
    // Try to find a Chinese voice
    const voices = synthRef.current.getVoices();
    const chineseVoice = voices.find(v => v.lang.includes('zh'));
    if (chineseVoice) {
      utterance.voice = chineseVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
      options.onStart?.();
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      options.onEnd?.();
    };

    utterance.onpause = () => {
      setIsPaused(true);
      options.onPause?.();
    };

    utterance.onresume = () => {
      setIsPaused(false);
      options.onResume?.();
    };

    utteranceRef.current = utterance;
    setCurrentText(text);
    synthRef.current.speak(utterance);
  }, [rate, getRateValue, options]);

  const pause = useCallback(() => {
    if (synthRef.current && isPlaying) {
      synthRef.current.pause();
    }
  }, [isPlaying]);

  const resume = useCallback(() => {
    if (synthRef.current && isPaused) {
      synthRef.current.resume();
    }
  }, [isPaused]);

  const stop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  }, []);

  const changeRate = useCallback((newRate: SpeechRate) => {
    setRate(newRate);
    // If currently playing, restart with new rate
    if (isPlaying && currentText) {
      speak(currentText);
    }
  }, [isPlaying, currentText, speak]);

  return {
    isPlaying,
    isPaused,
    rate,
    speak,
    pause,
    resume,
    stop,
    changeRate,
  };
}

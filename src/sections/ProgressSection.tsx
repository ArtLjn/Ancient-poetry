import { useState, useEffect, useRef } from 'react';
import { BookOpen, Volume2, Flame, Trophy } from 'lucide-react';
import type { LearningProgress } from '@/types';

interface ProgressSectionProps {
  progress: LearningProgress;
  totalPoems: number;
}

interface StatCardProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  color: string;
  delay: number;
}

function StatCard({ icon, value, label, color, delay }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div
      ref={cardRef}
      className={`bg-white rounded-2xl p-6 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <div className="font-round text-4xl font-bold text-ink mb-1">
        {displayValue}
      </div>
      <div className="text-ink/60 text-sm">{label}</div>
    </div>
  );
}

export function ProgressSection({ progress, totalPoems }: ProgressSectionProps) {
  const [encouragement, setEncouragement] = useState('');

  useEffect(() => {
    const messages = [
      '太棒了！继续加油！',
      '你正在进步！',
      '坚持就是胜利！',
      '古诗小达人！',
      '越来越棒了！',
    ];

    const index = Math.min(
      Math.floor(progress.totalLearned / 2),
      messages.length - 1
    );
    setEncouragement(messages[index]);
  }, [progress.totalLearned]);

  return (
    <section id="progress" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-kai text-3xl sm:text-4xl font-bold text-ink mb-4">
            学习进度
          </h2>
          <p className="text-ink/60 text-lg">
            {encouragement}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard
            icon={<BookOpen className="w-6 h-6 text-mint" />}
            value={progress.totalLearned}
            label="已学古诗"
            color="bg-mint/10"
            delay={0}
          />
          <StatCard
            icon={<Volume2 className="w-6 h-6 text-coral" />}
            value={progress.totalReadAloud}
            label="朗读次数"
            color="bg-coral/10"
            delay={100}
          />
          <StatCard
            icon={<Flame className="w-6 h-6 text-orange-500" />}
            value={progress.streakDays}
            label="连续学习(天)"
            color="bg-orange-100"
            delay={200}
          />
          <StatCard
            icon={<Trophy className="w-6 h-6 text-warm" />}
            value={totalPoems}
            label="古诗总数"
            color="bg-warm/10"
            delay={300}
          />
        </div>

        {/* Progress ring visualization */}
        <div className="mt-12 flex justify-center">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#5A8A7F"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(progress.totalLearned / Math.max(totalPoems, 1)) * 264} 264`}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-round text-3xl font-bold text-ink">
                {Math.round((progress.totalLearned / Math.max(totalPoems, 1)) * 100)}%
              </span>
              <span className="text-ink/60 text-sm">学习进度</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { Sparkles, Cloud, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    // Add animation classes after mount
    const elements = hero.querySelectorAll('.animate-on-mount');
    elements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('animate-slide-up');
        el.classList.remove('opacity-0');
      }, 300 + i * 200);
    });
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(90,138,127,0.08) 0%, rgba(217,165,124,0.08) 100%)',
      }}
    >
      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Cloud className="absolute top-20 left-[10%] w-12 h-12 text-mint/20 animate-float" style={{ animationDelay: '0s' }} />
        <Star className="absolute top-40 right-[15%] w-8 h-8 text-warm/30 animate-float" style={{ animationDelay: '1s' }} />
        <Cloud className="absolute bottom-40 left-[5%] w-16 h-16 text-mint/15 animate-float" style={{ animationDelay: '2s' }} />
        <Sparkles className="absolute top-32 left-[30%] w-6 h-6 text-coral/25 animate-float" style={{ animationDelay: '0.5s' }} />
        <Star className="absolute bottom-32 right-[20%] w-10 h-10 text-warm/20 animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            <div className="animate-on-mount opacity-0">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint/10 text-mint font-medium text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                让古诗成为童年的好朋友
              </span>
            </div>

            <h1 className="animate-on-mount opacity-0 font-kai text-5xl sm:text-6xl lg:text-7xl font-bold text-ink mb-6 leading-tight">
              小诗童
            </h1>

            <p className="animate-on-mount opacity-0 text-lg sm:text-xl text-ink/70 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              上传你喜欢的古诗，跟着朗读学习，在优美的诗词中感受中华文化的魅力
            </p>

            <div className="animate-on-mount opacity-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="rounded-full px-8 py-6 text-lg bg-mint hover:bg-mint-dark text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => document.getElementById('poems')?.scrollIntoView({ behavior: 'smooth' })}
              >
                开始探索
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 py-6 text-lg border-2 border-mint text-mint hover:bg-mint/10 transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
              >
                上传古诗
              </Button>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="animate-on-mount opacity-0 relative hidden lg:flex justify-center">
            <div className="relative w-80 h-80">
              {/* Main circle background */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-mint/20 to-warm/20 animate-float" />
              
              {/* Inner decorative elements */}
              <div className="absolute inset-4 rounded-full bg-cream/80 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <div className="font-kai text-6xl text-mint mb-4">诗</div>
                  <div className="text-ink/60 text-sm">中华经典</div>
                </div>
              </div>

              {/* Orbiting elements */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-coral/20 flex items-center justify-center animate-bounce-soft">
                <span className="font-kai text-coral text-lg">唐</span>
              </div>
              <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-10 h-10 rounded-full bg-warm/30 flex items-center justify-center animate-bounce-soft" style={{ animationDelay: '0.5s' }}>
                <span className="font-kai text-warm-dark text-sm">宋</span>
              </div>
              <div className="absolute -bottom-2 left-1/4 w-8 h-8 rounded-full bg-mint/30 flex items-center justify-center animate-bounce-soft" style={{ animationDelay: '1s' }}>
                <span className="font-kai text-mint-dark text-xs">词</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#FDF8F0"
          />
        </svg>
      </div>
    </section>
  );
}

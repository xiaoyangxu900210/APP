import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Plane, MapPin, Users } from 'lucide-react';
import LazyImage from '@/components/LazyImage';

export default function Hero() {
  const phoneRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (phoneRef.current) {
      phoneRef.current.style.transform = `
        perspective(1000px)
        rotateY(${mousePosition.x * 10}deg)
        rotateX(${-mousePosition.y * 10}deg)
        translateZ(20px)
      `;
    }
  }, [mousePosition]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-sky" />
      
      {/* Animated Clouds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/40 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-[#e6f1fa]/60 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-white/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(#005eb8 1px, transparent 1px),
            linear-gradient(90deg, #005eb8 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-[10%] animate-float" style={{ animationDelay: '0.5s' }}>
          <div className="w-12 h-12 rounded-xl bg-white/80 shadow-lg flex items-center justify-center">
            <Plane className="w-6 h-6 text-[#005eb8]" />
          </div>
        </div>
        <div className="absolute top-1/3 right-[15%] animate-float" style={{ animationDelay: '1.5s' }}>
          <div className="w-10 h-10 rounded-lg bg-[#f4a261]/20 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-[#f4a261]" />
          </div>
        </div>
        <div className="absolute bottom-1/3 left-[20%] animate-float" style={{ animationDelay: '2.5s' }}>
          <div className="w-14 h-14 rounded-2xl bg-[#005eb8]/10 flex items-center justify-center">
            <Users className="w-7 h-7 text-[#005eb8]" />
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-sm border border-[#e4e4e4] dark:border-gray-700">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
              <span className="text-sm font-medium text-[#666666] dark:text-gray-300">
                已有 <span className="text-[#005eb8] dark:text-[#3b9eff] font-bold">100,000+</span> 飞友加入
              </span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1a1a1a] dark:text-white leading-tight">
                连接
                <span className="text-gradient"> 天空 </span>
                与地面
              </h1>
              <p className="text-lg sm:text-xl text-[#666666] dark:text-gray-300 max-w-lg leading-relaxed">
                加入全球航空爱好者的终极社区。追踪航班、分享体验、与天空爱好者交流，让每一次飞行都充满意义。
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="gradient-primary text-white px-8 py-6 text-base font-semibold rounded-xl hover:shadow-xl hover:shadow-[#005eb8]/30 hover:scale-105 transition-all duration-300 group"
                onClick={() => scrollToSection('#feed')}
              >
                加入社区
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 text-base font-semibold rounded-xl border-2 border-[#e4e4e4] hover:border-[#005eb8] hover:text-[#005eb8] transition-all duration-300 group"
                onClick={() => scrollToSection('#about')}
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                了解更多
              </Button>
            </div>

            {/* Stats Preview */}
            <div className="flex items-center gap-8 pt-4">
              {[
                { value: '100K+', label: '注册用户' },
                { value: '50K+', label: '日活跃用户' },
                { value: '1M+', label: '航空照片' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-[#005eb8]">{stat.value}</div>
                  <div className="text-sm text-[#999999]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div
              ref={phoneRef}
              className="relative transition-transform duration-200 ease-out will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Phone Image */}
              <div className="relative w-[280px] sm:w-[320px] lg:w-[380px]">
                <LazyImage
                  src="/images/hero-phone.png"
                  alt="飞友社区App界面展示"
                  className="w-full h-auto drop-shadow-2xl"
                />
                
                {/* Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#005eb8]/20 to-[#f4a261]/20 rounded-[3rem] blur-2xl -z-10" />
              </div>

              {/* Floating Cards */}
              <div className="absolute -left-8 top-1/4 bg-white rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#e6f1fa] flex items-center justify-center">
                    <Plane className="w-5 h-5 text-[#005eb8]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">航班追踪</p>
                    <p className="text-xs text-[#999999]">实时更新</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/3 bg-white rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f4a261]/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#f4a261]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">新消息</p>
                    <p className="text-xs text-[#999999]">3条未读</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

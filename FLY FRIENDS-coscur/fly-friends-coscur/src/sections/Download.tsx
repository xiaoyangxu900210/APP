import { useEffect, useRef, useState } from 'react';
import { Apple, Smartphone, Download as DownloadIcon, Cloud, Plane } from 'lucide-react';

const downloadOptions = [
  {
    name: 'App Store',
    icon: Apple,
    description: 'iPhone 和 iPad',
    href: '#',
  },
  {
    name: 'Google Play',
    icon: Smartphone,
    description: 'Android 设备',
    href: '#',
  },
  {
    name: '华为应用市场',
    icon: DownloadIcon,
    description: '华为设备',
    href: '#',
  },
];

export default function Download() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="download" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-sky" />
      
      {/* Floating Clouds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/40 rounded-full blur-2xl animate-float" />
        <div className="absolute top-20 right-20 w-48 h-48 bg-white/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-white/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 right-1/3 w-36 h-36 bg-[#f4a261]/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Phone Mockup */}
          <div className={`relative flex justify-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="relative">
              {/* Phone */}
              <div className="relative w-[280px] sm:w-[320px]">
                <img
                  src="/images/download-phone.png"
                  alt="Download App"
                  className="w-full h-auto drop-shadow-2xl"
                />
                
                {/* Glow */}
                <div className="absolute -inset-8 bg-gradient-to-r from-[#005eb8]/20 to-[#f4a261]/20 rounded-[4rem] blur-3xl -z-10" />
              </div>

              {/* Floating Elements */}
              <div className="absolute -left-4 top-1/4 bg-white rounded-2xl shadow-xl p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <Cloud className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">云端同步</p>
                    <p className="text-xs text-[#999999]">数据永不丢失</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/3 bg-white rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e6f1fa] flex items-center justify-center">
                    <Plane className="w-5 h-5 text-[#005eb8]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">离线模式</p>
                    <p className="text-xs text-[#999999]">无网也能用</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className={`space-y-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#005eb8]/10 text-[#005eb8] text-sm font-semibold mb-4">
                下载应用
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4">
                随时随地，<br />
                <span className="text-gradient">连接天空</span>
              </h2>
              <p className="text-lg text-[#666666] max-w-md">
                下载飞友社区APP，随时随地追踪航班、分享动态、参与活动，让航空爱好触手可及。
              </p>
            </div>

            {/* Download Buttons */}
            <div className="space-y-4">
              {downloadOptions.map((option, index) => {
                const Icon = option.icon;
                
                return (
                  <button
                    key={option.name}
                    className={`w-full flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${(index + 3) * 100}ms` }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#f6f6f6] group-hover:bg-[#e6f1fa] flex items-center justify-center transition-colors">
                      <Icon className="w-7 h-7 text-[#666666] group-hover:text-[#005eb8] transition-colors" />
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="font-semibold text-[#1a1a1a] group-hover:text-[#005eb8] transition-colors">
                        {option.name}
                      </h4>
                      <p className="text-sm text-[#999999]">{option.description}</p>
                    </div>
                    <svg className="w-5 h-5 text-[#999999] group-hover:text-[#005eb8] group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                );
              })}
            </div>

            {/* Stats */}
            <div className={`flex items-center gap-8 pt-4 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div>
                <div className="text-2xl font-bold text-[#005eb8]">4.9</div>
                <div className="text-sm text-[#999999]">用户评分</div>
              </div>
              <div className="w-px h-10 bg-[#e4e4e4]" />
              <div>
                <div className="text-2xl font-bold text-[#005eb8]">100K+</div>
                <div className="text-sm text-[#999999]">下载量</div>
              </div>
              <div className="w-px h-10 bg-[#e4e4e4]" />
              <div>
                <div className="text-2xl font-bold text-[#005eb8]">50MB</div>
                <div className="text-sm text-[#999999]">应用大小</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

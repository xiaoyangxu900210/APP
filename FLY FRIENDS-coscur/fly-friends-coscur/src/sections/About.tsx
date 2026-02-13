import { useEffect, useRef, useState } from 'react';
import { Radar, Users, Camera, Calendar } from 'lucide-react';
import LazyImage from '@/components/LazyImage';

const features = [
  {
    icon: Radar,
    title: '实时航班追踪',
    description: '全球航班实时追踪，掌握每一架飞机的动态',
    image: '/images/about-1.jpg',
    color: 'from-[#005eb8] to-[#004c94]',
  },
  {
    icon: Users,
    title: '飞友社交网络',
    description: '连接全球航空爱好者，分享飞行故事',
    image: '/images/about-2.jpg',
    color: 'from-[#f4a261] to-[#e76f51]',
  },
  {
    icon: Camera,
    title: '航空摄影分享',
    description: '展示你的航空摄影作品，发现精彩瞬间',
    image: '/images/about-3.jpg',
    color: 'from-[#2a9d8f] to-[#264653]',
  },
  {
    icon: Calendar,
    title: '飞行活动组织',
    description: '参与或组织飞友聚会、拍机活动',
    image: '/images/about-4.jpg',
    color: 'from-[#e9c46a] to-[#f4a261]',
  },
];

export default function About() {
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
    <section id="about" ref={sectionRef} className="relative py-24 bg-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#e6f1fa]/50 to-transparent pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
            关于我们
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4">
            关于飞友社区
          </h2>
          <p className="text-lg text-[#666666]">
            全球航空爱好者的家园，连接每一个热爱天空的灵魂
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative overflow-hidden rounded-3xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <LazyImage
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${feature.color} opacity-80 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="relative p-8 lg:p-10 min-h-[320px] flex flex-col justify-end">
                <div className="transform transition-all duration-500 group-hover:-translate-y-2">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Text */}
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { label: '覆盖国家', value: '150+' },
            { label: '合作航司', value: '500+' },
            { label: '每日航班', value: '100K+' },
            { label: '社区话题', value: '10K+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-[#f6f6f6] hover:bg-[#e6f1fa] transition-colors duration-300">
              <div className="text-3xl font-bold text-[#005eb8] mb-1">{stat.value}</div>
              <div className="text-sm text-[#666666]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { 
  Radar, 
  Users, 
  Camera, 
  BookOpen, 
  Calendar, 
  Newspaper,
  Check,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';

const features = [
  {
    icon: Radar,
    title: '实时航班追踪',
    description: '全球航班实时追踪，掌握每一架飞机的动态，支持多种筛选条件。',
    highlights: ['全球覆盖', '实时更新', '历史轨迹'],
  },
  {
    icon: Users,
    title: '飞友社交圈',
    description: '连接全球航空爱好者，分享飞行故事，结识志同道合的朋友。',
    highlights: ['兴趣匹配', '私信聊天', '群组讨论'],
  },
  {
    icon: Camera,
    title: '航空摄影库',
    description: '展示你的航空摄影作品，发现来自全球飞友的精彩瞬间。',
    highlights: ['高清上传', '智能分类', '作品展示'],
  },
  {
    icon: BookOpen,
    title: '智能飞行日志',
    description: '自动记录你的每一次飞行，生成个性化的飞行统计报告。',
    highlights: ['自动记录', '数据统计', '成就系统'],
  },
  {
    icon: Calendar,
    title: '活动组织工具',
    description: '轻松创建和参与飞友活动，拍机聚会、航空展一应俱全。',
    highlights: ['活动创建', '报名管理', '提醒通知'],
  },
  {
    icon: Newspaper,
    title: '专业航空资讯',
    description: '最新航空新闻、航线动态、机型介绍，一站式获取。',
    highlights: ['实时新闻', '深度分析', '行业动态'],
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="relative py-24 bg-[#f6f6f6] overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#005eb8]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#f4a261]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
            功能特性
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4">
            强大功能，为飞友打造
          </h2>
          <p className="text-lg text-[#666666]">
            全方位的航空社区功能，满足你的所有需求
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Feature List */}
          <div className="space-y-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = activeFeature === index;
              
              return (
                <div
                  key={feature.title}
                  onClick={() => setActiveFeature(index)}
                  className={`group p-5 rounded-2xl cursor-pointer transition-all duration-500 ${
                    isActive 
                      ? 'bg-white shadow-lg border-l-4 border-[#005eb8]' 
                      : 'bg-transparent hover:bg-white/50 border-l-4 border-transparent'
                  } ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isActive ? 'gradient-primary' : 'bg-[#e6f1fa] group-hover:bg-[#005eb8]'
                    }`}>
                      <Icon className={`w-6 h-6 transition-colors ${isActive ? 'text-white' : 'text-[#005eb8] group-hover:text-white'}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold mb-1 transition-colors ${isActive ? 'text-[#005eb8]' : 'text-[#1a1a1a]'}`}>
                        {feature.title}
                      </h3>
                      <p className="text-sm text-[#666666] leading-relaxed">
                        {feature.description}
                      </p>
                      
                      {/* Highlights */}
                      {isActive && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {feature.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-[#e6f1fa] text-[#005eb8] rounded-full"
                            >
                              <Check className="w-3 h-3" />
                              {highlight}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right - Phone Mockup */}
          <div className={`relative flex justify-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="relative">
              {/* Phone */}
              <div className="relative w-[300px] sm:w-[340px]">
                <LazyImage
                  src="/images/feature-phone.png"
                  alt="应用功能展示"
                  className="w-full h-auto drop-shadow-2xl"
                />
                
                {/* Glow */}
                <div className="absolute -inset-8 bg-gradient-to-r from-[#005eb8]/10 to-[#f4a261]/10 rounded-[4rem] blur-3xl -z-10" />
              </div>

              {/* Floating Feature Cards */}
              <div className="absolute -left-8 top-1/4 bg-white rounded-2xl shadow-xl p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e6f1fa] flex items-center justify-center">
                    <Check className="w-5 h-5 text-[#005eb8]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">功能已解锁</p>
                    <p className="text-xs text-[#999999]">{features[activeFeature].title}</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/3 bg-white rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f4a261]/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#f4a261]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">在线用户</p>
                    <p className="text-xs text-[#999999]">12,345 人</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Button size="lg" className="gradient-primary text-white px-8 py-6 text-base font-semibold rounded-xl hover:shadow-xl hover:shadow-[#005eb8]/30 transition-all duration-300 group">
            探索全部功能
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}

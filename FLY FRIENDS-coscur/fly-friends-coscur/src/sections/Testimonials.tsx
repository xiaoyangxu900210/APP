import { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: '张宇航',
    avatar: '/images/avatar-1.jpg',
    role: '资深飞友',
    content: '飞友社区是我用过最好的航空社交平台。在这里认识了很多志同道合的朋友，大家一起拍机、分享飞行体验，让我的生活更加丰富多彩。',
    rating: 5,
  },
  {
    id: 2,
    name: '李飞翔',
    avatar: '/images/avatar-3.jpg',
    role: '民航飞行员',
    content: '作为一名飞行员，飞友社区让我能够与普通航空爱好者交流，解答他们的疑问，同时也能够从他们那里了解到乘客的真实想法。这种互动非常有意义。',
    rating: 5,
  },
  {
    id: 3,
    name: '王蓝天',
    avatar: '/images/avatar-6.jpg',
    role: '航空摄影师',
    content: '社区里的航空摄影板块太棒了！可以展示自己的作品，也能学习到其他摄影师的技巧。每次活动都能认识新的朋友，一起拍出更好的作品。',
    rating: 5,
  },
  {
    id: 4,
    name: '陈云端',
    avatar: '/images/avatar-2.jpg',
    role: '空乘人员',
    content: '飞友社区让我看到了乘客眼中的飞行世界。通过大家的分享，我更加热爱自己的工作，也更加理解乘客的需求。',
    rating: 5,
  },
  {
    id: 5,
    name: '刘机长',
    avatar: '/images/avatar-8.jpg',
    role: '退役飞行员',
    content: '退休后在飞友社区找到了新的乐趣。和年轻人分享飞行故事，听他们讲述对航空的热爱，让我感觉自己依然年轻。',
    rating: 5,
  },
  {
    id: 6,
    name: '赵小飞',
    avatar: '/images/avatar-7.jpg',
    role: '航空爱好者',
    content: '从第一次递飞行日志开始，我就爱上了这个社区。大家互相帮助、分享经验，让我这个新手也能快速成长。',
    rating: 5,
  },
  {
    id: 7,
    name: '孙空姐',
    avatar: '/images/avatar-4.jpg',
    role: '空乘人员',
    content: '飞友社区的航班追踪功能太好用了！可以实时了解航班动态，也能和乘客更好地沟通。强烈推荐给所有航空从业者！',
    rating: 5,
  },
  {
    id: 8,
    name: '周航迷',
    avatar: '/images/avatar-5.jpg',
    role: '航空博主',
    content: '作为一个航空博主，飞友社区是我获取灵感的重要来源。社区里的内容质量很高，用户也很活跃，是航空爱好者的天堂。',
    rating: 5,
  },
];

export default function Testimonials() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Split testimonials into two columns
  const leftColumn = testimonials.filter((_, i) => i % 2 === 0);
  const rightColumn = testimonials.filter((_, i) => i % 2 === 1);

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-24 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#e6f1fa]/30 to-transparent" />
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-t from-[#f4a261]/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
            用户评价
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4">
            听听飞友怎么说
          </h2>
          <p className="text-lg text-[#666666]">
            来自全球飞友的真实评价
          </p>
        </div>

        {/* Testimonials Grid - Two Columns */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {leftColumn.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                isVisible={isVisible}
                delay={index * 100}
              />
            ))}
          </div>

          {/* Right Column - Offset */}
          <div className="space-y-6 md:mt-12">
            {rightColumn.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                isVisible={isVisible}
                delay={(index + 0.5) * 100}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: typeof testimonials[0];
  isVisible: boolean;
  delay: number;
}

function TestimonialCard({ testimonial, isVisible, delay }: TestimonialCardProps) {
  return (
    <div
      className={`group relative bg-white rounded-2xl p-6 shadow-sm border border-[#e4e4e4] hover:shadow-lg hover:border-[#005eb8]/20 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Quote Icon */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#e6f1fa] flex items-center justify-center group-hover:bg-[#005eb8] transition-colors duration-300">
        <Quote className="w-5 h-5 text-[#005eb8] group-hover:text-white transition-colors" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#f4a261] text-[#f4a261]" />
        ))}
      </div>

      {/* Content */}
      <p className="text-[#333333] leading-relaxed mb-6">
        "{testimonial.content}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold text-[#1a1a1a]">{testimonial.name}</h4>
          <p className="text-sm text-[#999999]">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

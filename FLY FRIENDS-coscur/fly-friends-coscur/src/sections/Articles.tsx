import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const articles = [
  {
    id: 1,
    title: 'C919商业运营一周年：国产大飞机的辉煌历程',
    excerpt: '从首飞到商业运营，C919用一年时间证明了中国航空工业的实力。本文回顾C919一年来的重要里程碑。',
    image: '/images/article-1.jpg',
    category: '行业动态',
    author: '飞友社区编辑部',
    date: '2024年2月1日',
    readTime: '8分钟',
    featured: true,
  },
  {
    id: 2,
    title: '2024年全球最佳机场排名揭晓',
    excerpt: '新加坡樟宜机场再次蝉联榜首，中国多家机场进入前20名。看看你家附近的机场排第几？',
    image: '/images/article-2.jpg',
    category: '航空资讯',
    author: '航空观察员',
    date: '2024年1月28日',
    readTime: '5分钟',
    featured: false,
  },
  {
    id: 3,
    title: '飞友必看：全球十大拍机圣地',
    excerpt: '从阿姆斯特丹史基浦到东京羽田，盘点全球最适合航空摄影的机场和观景点。',
    image: '/images/article-3.jpg',
    category: '拍机攻略',
    author: '航拍摄影师',
    date: '2024年1月25日',
    readTime: '10分钟',
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  '行业动态': 'bg-[#005eb8] text-white',
  '航空资讯': 'bg-[#f4a261] text-white',
  '拍机攻略': 'bg-[#2a9d8f] text-white',
};

export default function Articles() {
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

  const featuredArticle = articles.find(a => a.featured);
  const regularArticles = articles.filter(a => !a.featured);

  return (
    <section id="articles" ref={sectionRef} className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
              航空资讯
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] mb-4">
              最新航空资讯
            </h2>
            <p className="text-lg text-[#666666] max-w-xl">
              掌握行业动态，了解航空世界的最新资讯
            </p>
          </div>
          
          <button className="inline-flex items-center gap-2 text-[#005eb8] font-medium hover:gap-3 transition-all">
            查看全部文章
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Articles Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Article */}
          {featuredArticle && (
            <article
              className={`group relative bg-white rounded-3xl overflow-hidden border border-[#e4e4e4] hover:shadow-xl hover:border-[#005eb8]/20 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={`${categoryColors[featuredArticle.category]} font-medium`}>
                    {featuredArticle.category}
                  </Badge>
                </div>

                {/* Featured Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/90 text-[#1a1a1a] font-medium">
                    精选
                  </Badge>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3 group-hover:text-[#005eb8] transition-colors line-clamp-2">
                  {featuredArticle.title}
                </h3>
                <p className="text-[#666666] mb-4 line-clamp-2">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-[#999999]">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {featuredArticle.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredArticle.date}
                    </span>
                  </div>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featuredArticle.readTime}
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* Regular Articles */}
          <div className="space-y-6">
            {regularArticles.map((article, index) => (
              <article
                key={article.id}
                className={`group flex gap-4 p-4 bg-white rounded-2xl border border-[#e4e4e4] hover:shadow-lg hover:border-[#005eb8]/20 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                {/* Thumbnail */}
                <div className="relative w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <Badge className={`${categoryColors[article.category]} text-xs mb-2`}>
                    {article.category}
                  </Badge>
                  <h3 className="font-bold text-[#1a1a1a] group-hover:text-[#005eb8] transition-colors line-clamp-2 mb-2">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-[#999999]">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

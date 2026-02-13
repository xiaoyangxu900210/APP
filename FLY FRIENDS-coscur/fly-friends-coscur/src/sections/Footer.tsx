import { Plane, Heart, ArrowUp } from 'lucide-react';

const footerLinks = {
  product: {
    title: '产品',
    links: [
      { name: '航班追踪', href: '#' },
      { name: '社交动态', href: '#feed' },
      { name: '活动中心', href: '#events' },
      { name: '航空资讯', href: '#articles' },
    ],
  },
  support: {
    title: '支持',
    links: [
      { name: '帮助中心', href: '#faq' },
      { name: '联系我们', href: '#contact' },
      { name: '用户协议', href: '#' },
      { name: '隐私政策', href: '#' },
    ],
  },
  company: {
    title: '关于',
    links: [
      { name: '关于我们', href: '#about' },
      { name: '加入我们', href: '#' },
      { name: '合作伙伴', href: '#' },
      { name: '媒体报道', href: '#' },
    ],
  },
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-[#1a1a1a] dark:bg-[#0a0a0a] text-white overflow-hidden">
      {/* Runway Lights Animation */}
      <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden">
        <div className="absolute inset-0 flex">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-full mx-8 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }} className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">飞友社区</span>
            </a>
            <p className="text-white/60 leading-relaxed mb-6 max-w-sm">
              连接全球航空爱好者，分享飞行体验，追踪航班动态，让每一次飞行都充满意义。
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {['微信', '微博', '抖音', 'B站'].map((platform) => (
                <button
                  key={platform}
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-colors text-sm"
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }
                      }}
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by 飞友社区团队
          </p>
          <p className="text-white/40 text-sm">
            &copy; 2024 飞友社区. All rights reserved.
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full gradient-primary text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-40 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        aria-label="回到顶部"
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>
    </footer>
  );
}

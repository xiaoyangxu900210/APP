import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plane, Search, Bell, User, Menu, X, ChevronDown, Home, Newspaper, Calendar, Users, Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

interface NavbarProps {
  scrolled: boolean;
}

const navLinks = [
  { name: '首页', href: '#hero', icon: Home },
  { name: '动态', href: '#feed', icon: Newspaper },
  { name: '活动', href: '#events', icon: Calendar },
  { name: '小组', href: '#features', icon: Users },
];

export default function Navbar({ scrolled }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationCount] = useState(3);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-2'
            : 'py-4'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? 'max-w-6xl mx-4 lg:mx-auto rounded-full glass shadow-lg border border-white/20'
              : 'max-w-7xl px-4 sm:px-6 lg:px-8'
          }`}
        >
          <nav className={`flex items-center justify-between ${scrolled ? 'px-6 py-2' : 'py-2'}`}>
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="flex items-center gap-2 group"
              aria-label="返回首页"
            >
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Plane className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-xl text-[#1a1a1a] dark:text-white hidden sm:block">
                飞友社区
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="relative px-4 py-2 text-sm font-medium text-[#666666] dark:text-gray-300 hover:text-[#005eb8] dark:hover:text-[#3b9eff] transition-colors duration-300 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005eb8] rounded-lg"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#005eb8] dark:bg-[#3b9eff] group-hover:w-1/2 transition-all duration-300" />
                </a>
              ))}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-[#666666] hover:text-[#005eb8] transition-colors duration-300">
                    更多
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => scrollToSection('#stats')}>
                    数据统计
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection('#testimonials')}>
                    用户评价
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection('#articles')}>
                    航空资讯
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection('#faq')}>
                    常见问题
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection('#contact')}>
                    联系我们
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[#666666] dark:text-gray-300 hover:text-[#005eb8] dark:hover:text-[#3b9eff] hover:bg-[#e6f1fa] dark:hover:bg-gray-800 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005eb8]"
                    aria-label="切换主题"
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-5 h-5" />
                    ) : theme === 'light' ? (
                      <Moon className="w-5 h-5" />
                    ) : (
                      <Monitor className="w-5 h-5" />
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem onClick={() => setTheme('light')}>
                    <Sun className="w-4 h-4 mr-2" />
                    浅色模式
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme('dark')}>
                    <Moon className="w-4 h-4 mr-2" />
                    深色模式
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme('system')}>
                    <Monitor className="w-4 h-4 mr-2" />
                    跟随系统
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Search */}
              <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
                <DialogTrigger asChild>
                  <button 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[#666666] dark:text-gray-300 hover:text-[#005eb8] dark:hover:text-[#3b9eff] hover:bg-[#e6f1fa] dark:hover:bg-gray-800 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005eb8]"
                    aria-label="搜索"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle>搜索</DialogTitle>
                  </DialogHeader>
                  <div className="flex items-center gap-2 mt-4">
                    <Input
                      placeholder="搜索航班、用户、话题..."
                      className="flex-1"
                      autoFocus
                    />
                    <Button>搜索</Button>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-[#999999] mb-2">热门搜索</p>
                    <div className="flex flex-wrap gap-2">
                      {['波音787', 'C919', '拍机攻略', '飞行日志', '航空展'].map((tag) => (
                        <button
                          key={tag}
                          className="px-3 py-1 text-sm bg-[#f6f6f6] hover:bg-[#e6f1fa] text-[#666666] hover:text-[#005eb8] rounded-full transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Notifications */}
              <button 
                className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#666666] dark:text-gray-300 hover:text-[#005eb8] dark:hover:text-[#3b9eff] hover:bg-[#e6f1fa] dark:hover:bg-gray-800 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005eb8]"
                aria-label={`通知${notificationCount > 0 ? ` (${notificationCount}条未读)` : ''}`}
              >
                <Bell className="w-5 h-5" />
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-[#f4a261] text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse" aria-hidden="true">
                    {notificationCount}
                  </span>
                )}
              </button>

              {/* User */}
              <button 
                className="hidden sm:flex w-10 h-10 rounded-full bg-gradient-to-br from-[#005eb8] to-[#004c94] dark:from-[#3b9eff] dark:to-[#005eb8] items-center justify-center text-white hover:shadow-lg hover:shadow-[#005eb8]/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005eb8]"
                aria-label="用户菜单"
              >
                <User className="w-5 h-5" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#666666] dark:text-gray-300 hover:text-[#005eb8] dark:hover:text-[#3b9eff] hover:bg-[#e6f1fa] dark:hover:bg-gray-800 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005eb8]"
                aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="移动端导航菜单"
      >
        <div 
          className="absolute inset-0 bg-black/20 backdrop-blur-sm" 
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`absolute top-20 left-4 right-4 bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-2xl p-6 transition-all duration-500 ${
            mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <nav className="space-y-2" aria-label="移动端导航">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#666666] dark:text-gray-300 hover:text-[#005eb8] dark:hover:text-[#3b9eff] hover:bg-[#e6f1fa] dark:hover:bg-gray-800 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005eb8]"
              >
                <link.icon className="w-5 h-5" aria-hidden="true" />
                <span className="font-medium">{link.name}</span>
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#e4e4e4] dark:border-gray-700">
            <Button className="w-full gradient-primary text-white">
              <User className="w-4 h-4 mr-2" />
              登录 / 注册
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

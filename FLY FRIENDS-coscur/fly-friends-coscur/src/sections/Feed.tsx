import { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  MoreHorizontal,
  Plane,
  MapPin,
  Image as ImageIcon,
  Send
} from 'lucide-react';
import LazyImage from '@/components/LazyImage';

interface Post {
  id: number;
  author: {
    name: string;
    avatar: string;
    handle: string;
  };
  content: string;
  images: string[];
  flightInfo?: {
    flightNumber: string;
    route: string;
    aircraft: string;
  };
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  isLiked: boolean;
  isBookmarked: boolean;
}

const mockPosts: Post[] = [
  {
    id: 1,
    author: {
      name: '张宇航',
      avatar: '/images/avatar-1.jpg',
      handle: '@zhangyuhang',
    },
    content: '今天在北京首都机场拍到了国航的C919！国产大飞机真的太帅了，涂装也很漂亮。作为飞友能看到这一幕真的很激动！✈️🇨🇳 #C919 #国产大飞机 #飞友日常',
    images: ['/images/article-1.jpg'],
    flightInfo: {
      flightNumber: 'CA1234',
      route: 'PEK-SHA',
      aircraft: 'COMAC C919',
    },
    likes: 328,
    comments: 56,
    shares: 42,
    timestamp: '2小时前',
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 2,
    author: {
      name: '李飞翔',
      avatar: '/images/avatar-3.jpg',
      handle: '@lifaxian',
    },
    content: '分享一下今天的飞行日志，从上海浦东飞往东京成田，波音787-9执飞。巡航高度FL390，全程平稳，餐食也不错。最开心的是递交了飞行日志，机长还签了名！📝',
    images: ['/images/about-3.jpg', '/images/article-3.jpg'],
    flightInfo: {
      flightNumber: 'JL876',
      route: 'PVG-NRT',
      aircraft: 'Boeing 787-9',
    },
    likes: 512,
    comments: 89,
    shares: 67,
    timestamp: '4小时前',
    isLiked: true,
    isBookmarked: true,
  },
  {
    id: 3,
    author: {
      name: '王蓝天',
      avatar: '/images/avatar-6.jpg',
      handle: '@wanglantian',
    },
    content: '周末和飞友们一起去机场拍机，天气完美，收获满满！感谢大家的陪伴，下次活动再见～📸',
    images: ['/images/about-4.jpg'],
    likes: 245,
    comments: 34,
    shares: 18,
    timestamp: '6小时前',
    isLiked: false,
    isBookmarked: false,
  },
];

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [newPostContent, setNewPostContent] = useState('');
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

  const handleLike = useCallback((postId: number) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked,
        };
      }
      return post;
    }));
  }, []);

  const handleBookmark = useCallback((postId: number) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isBookmarked: !post.isBookmarked,
        };
      }
      return post;
    }));
  }, []);

  const handleSubmitPost = () => {
    if (!newPostContent.trim()) return;
    
    const newPost: Post = {
      id: posts.length + 1,
      author: {
        name: '我',
        avatar: '/images/avatar-1.jpg',
        handle: '@me',
      },
      content: newPostContent,
      images: [],
      likes: 0,
      comments: 0,
      shares: 0,
      timestamp: '刚刚',
      isLiked: false,
      isBookmarked: false,
    };
    
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  return (
    <section id="feed" ref={sectionRef} className="relative py-24 bg-[#f6f6f6]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
            实时动态
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] mb-4">
            飞友实时分享
          </h2>
          <p className="text-lg text-[#666666]">
            看看社区里的飞友们都在分享什么
          </p>
        </div>

        {/* New Post Input */}
        <div className={`bg-white rounded-2xl shadow-sm p-4 mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex gap-4">
            <Avatar className="w-10 h-10">
              <AvatarImage src="/images/avatar-1.jpg" />
              <AvatarFallback>我</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Input
                placeholder="分享你的飞行体验..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="border-0 bg-[#f6f6f6] focus-visible:ring-[#005eb8] resize-none"
              />
              <div className="flex items-center justify-between mt-3">
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg hover:bg-[#e6f1fa] text-[#666666] hover:text-[#005eb8] transition-colors">
                    <ImageIcon className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-[#e6f1fa] text-[#666666] hover:text-[#005eb8] transition-colors">
                    <Plane className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-[#e6f1fa] text-[#666666] hover:text-[#005eb8] transition-colors">
                    <MapPin className="w-5 h-5" />
                  </button>
                </div>
                <Button 
                  onClick={handleSubmitPost}
                  disabled={!newPostContent.trim()}
                  className="gradient-primary text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  发布
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all duration-700 hover:shadow-lg ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 2) * 100}ms` }}
            >
              {/* Post Header */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={post.author.avatar} />
                    <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a]">{post.author.name}</h4>
                    <p className="text-sm text-[#999999]">{post.author.handle} · {post.timestamp}</p>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-[#f6f6f6] text-[#999999] transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              {/* Post Content */}
              <div className="px-4 pb-3">
                <p className="text-[#333333] leading-relaxed whitespace-pre-wrap">{post.content}</p>
              </div>

              {/* Flight Info Card */}
              {post.flightInfo && (
                <div className="mx-4 mb-3 p-3 bg-[#e6f1fa] rounded-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#005eb8] flex items-center justify-center">
                    <Plane className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#1a1a1a]">{post.flightInfo.flightNumber}</span>
                      <span className="text-[#999999]">·</span>
                      <span className="text-[#666666]">{post.flightInfo.aircraft}</span>
                    </div>
                    <div className="text-sm text-[#005eb8] font-medium">{post.flightInfo.route}</div>
                  </div>
                </div>
              )}

              {/* Post Images */}
              {post.images.length > 0 && (
                <div className={`grid gap-1 ${post.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {post.images.map((image, imgIndex) => (
                    <LazyImage
                      key={imgIndex}
                      src={image}
                      alt={`${post.author.name}的图片 ${imgIndex + 1}`}
                      className="w-full h-64 hover:opacity-95 transition-opacity cursor-pointer"
                    />
                  ))}
                </div>
              )}

              {/* Post Actions */}
              <div className="p-4 flex items-center justify-between border-t border-[#f6f6f6]">
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 transition-colors ${
                      post.isLiked ? 'text-red-500' : 'text-[#666666] hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-[#666666] hover:text-[#005eb8] transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-[#666666] hover:text-[#005eb8] transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.shares}</span>
                  </button>
                </div>
                <button
                  onClick={() => handleBookmark(post.id)}
                  className={`transition-colors ${
                    post.isBookmarked ? 'text-[#005eb8]' : 'text-[#666666] hover:text-[#005eb8]'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${post.isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className={`mt-8 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Button 
            variant="outline" 
            className="px-8"
            onClick={() => {
              // In a real app, this would load more posts from an API
              console.log('Load more posts');
            }}
          >
            加载更多
          </Button>
        </div>
      </div>
    </section>
  );
}

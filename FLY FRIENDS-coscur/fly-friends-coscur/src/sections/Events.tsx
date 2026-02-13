import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  ChevronRight,
  Plane,
  Camera,
  MessageCircle,
  Plus
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import LazyImage from '@/components/LazyImage';

interface Event {
  id: number;
  title: string;
  description: string;
  type: 'spotting' | 'meetup' | 'online';
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees: number;
  image: string;
  organizer: {
    name: string;
    avatar: string;
  };
  isJoined: boolean;
}

const mockEvents: Event[] = [
  {
    id: 1,
    title: '首都机场拍机聚会',
    description: '周末一起去PEK拍机，预计会有多家航司的宽体机。带上你的长焦镜头，一起捕捉精彩瞬间！',
    type: 'spotting',
    date: '2024年2月10日',
    time: '08:00 - 18:00',
    location: '北京首都国际机场',
    attendees: 24,
    maxAttendees: 30,
    image: '/images/about-1.jpg',
    organizer: {
      name: '张机长',
      avatar: '/images/avatar-3.jpg',
    },
    isJoined: false,
  },
  {
    id: 2,
    title: 'C919首航纪念活动',
    description: '庆祝国产大飞机C919商业首航一周年，分享你的C919乘坐体验，赢取精美周边！',
    type: 'online',
    date: '2024年2月15日',
    time: '20:00 - 22:00',
    location: '线上活动',
    attendees: 156,
    maxAttendees: 500,
    image: '/images/article-1.jpg',
    organizer: {
      name: '飞友社区官方',
      avatar: '/images/avatar-1.jpg',
    },
    isJoined: true,
  },
  {
    id: 3,
    title: '上海飞友新年聚会',
    description: '新年第一场飞友聚会，地点选在虹桥机场附近的观景台，欢迎新老飞友参加！',
    type: 'meetup',
    date: '2024年2月20日',
    time: '14:00 - 17:00',
    location: '上海虹桥机场',
    attendees: 42,
    maxAttendees: 50,
    image: '/images/article-2.jpg',
    organizer: {
      name: '李飞翔',
      avatar: '/images/avatar-6.jpg',
    },
    isJoined: false,
  },
];

const eventTypeConfig = {
  spotting: {
    label: '拍机活动',
    icon: Camera,
    color: 'bg-[#005eb8]',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  meetup: {
    label: '线下聚会',
    icon: Users,
    color: 'bg-[#f4a261]',
    badgeColor: 'bg-orange-100 text-orange-700',
  },
  online: {
    label: '线上活动',
    icon: MessageCircle,
    color: 'bg-[#2a9d8f]',
    badgeColor: 'bg-green-100 text-green-700',
  },
};

export default function Events() {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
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

  const handleJoinEvent = (eventId: number) => {
    setEvents(events.map(event => {
      if (event.id === eventId) {
        return {
          ...event,
          attendees: event.isJoined ? event.attendees - 1 : event.attendees + 1,
          isJoined: !event.isJoined,
        };
      }
      return event;
    }));
  };

  return (
    <section id="events" ref={sectionRef} className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
              活动组织
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] mb-4">
              飞友活动
            </h2>
            <p className="text-lg text-[#666666] max-w-xl">
              参与或组织各种飞友活动，结识志同道合的朋友
            </p>
          </div>
          
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gradient-primary text-white">
                <Plus className="w-4 h-4 mr-2" />
                创建活动
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>创建新活动</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label>活动名称</Label>
                  <Input placeholder="输入活动名称" />
                </div>
                <div>
                  <Label>活动类型</Label>
                  <div className="flex gap-2 mt-2">
                    {Object.entries(eventTypeConfig).map(([type, config]) => (
                      <button
                        key={type}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#e4e4e4] hover:border-[#005eb8] hover:text-[#005eb8] transition-colors"
                      >
                        <config.icon className="w-4 h-4" />
                        {config.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>日期</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>时间</Label>
                    <Input type="time" />
                  </div>
                </div>
                <div>
                  <Label>地点</Label>
                  <Input placeholder="输入活动地点" />
                </div>
                <div>
                  <Label>活动描述</Label>
                  <Textarea placeholder="描述一下活动内容..." />
                </div>
                <Button className="w-full gradient-primary text-white">
                  创建活动
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => {
            const typeConfig = eventTypeConfig[event.type];
            const TypeIcon = typeConfig.icon;
            
            return (
              <div
                key={event.id}
                className={`group bg-white rounded-2xl border border-[#e4e4e4] overflow-hidden hover:shadow-xl hover:border-[#005eb8]/30 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden">
                  <LazyImage
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {/* Type Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className={`${typeConfig.badgeColor} font-medium`}>
                      <TypeIcon className="w-3 h-3 mr-1" />
                      {typeConfig.label}
                    </Badge>
                  </div>

                  {/* Organizer */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <Avatar className="w-8 h-8 border-2 border-white">
                      <AvatarImage src={event.organizer.avatar} />
                      <AvatarFallback>{event.organizer.name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-white text-sm font-medium">{event.organizer.name}</span>
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#1a1a1a] mb-2 line-clamp-1 group-hover:text-[#005eb8] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-[#666666] mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[#666666]">
                      <Calendar className="w-4 h-4 text-[#005eb8]" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#666666]">
                      <Clock className="w-4 h-4 text-[#005eb8]" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#666666]">
                      <MapPin className="w-4 h-4 text-[#005eb8]" />
                      {event.location}
                    </div>
                  </div>

                  {/* Attendees & Action */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#f6f6f6]">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="w-7 h-7 rounded-full bg-[#e6f1fa] border-2 border-white flex items-center justify-center"
                          >
                            <Plane className="w-3 h-3 text-[#005eb8]" />
                          </div>
                        ))}
                      </div>
                      <span className="text-sm text-[#666666]">
                        {event.attendees}/{event.maxAttendees} 人
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleJoinEvent(event.id)}
                      className={event.isJoined 
                        ? 'bg-[#f6f6f6] text-[#666666] hover:bg-[#e4e4e4]' 
                        : 'gradient-primary text-white'
                      }
                    >
                      {event.isJoined ? '已参加' : '参加'}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Link */}
        <div className={`mt-10 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button className="inline-flex items-center gap-2 text-[#005eb8] font-medium hover:gap-3 transition-all">
            查看全部活动
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

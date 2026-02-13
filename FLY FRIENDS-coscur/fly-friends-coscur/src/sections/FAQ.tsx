import { useState, useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    question: '飞友社区是什么？',
    answer: '飞友社区是一个专为航空爱好者打造的社交平台。在这里，你可以追踪全球航班动态、分享飞行体验、结识志同道合的飞友、参与各种航空主题活动，以及获取最新的航空资讯。',
  },
  {
    question: '如何开始追踪航班？',
    answer: '注册账号后，你可以在首页的航班追踪功能中输入航班号或选择航线，即可实时查看航班动态。我们还支持设置关注列表，让你随时掌握感兴趣航班的最新状态。',
  },
  {
    question: '飞行日志是什么？怎么递交？',
    answer: '飞行日志是飞友记录飞行经历的一种方式。你可以在乘坐航班时向机组人员递交日志本，请机长或乘务员填写飞行信息并签名。社区内有详细的递交流程指南和模板下载。',
  },
  {
    question: '如何参加飞友活动？',
    answer: '在活动页面浏览即将举行的活动，点击"参加"按钮即可报名。我们会通过站内信和推送通知提醒你活动信息。你也可以自己创建活动，邀请其他飞友参加。',
  },
  {
    question: '航空摄影作品如何上传？',
    answer: '在动态发布页面，点击相机图标选择照片即可上传。建议上传高清原图，并添加相关标签如#航空摄影 #拍机，让更多人看到你的作品。',
  },
  {
    question: '飞友社区是免费的吗？',
    answer: '是的，飞友社区的基础功能完全免费。未来可能会推出高级会员服务，提供更多专属功能，但核心社交功能将始终保持免费。',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" ref={sectionRef} className="relative py-24 bg-[#f6f6f6]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
            帮助中心
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] mb-4">
            常见问题
          </h2>
          <p className="text-lg text-[#666666]">
            找不到答案？请联系我们的客服团队
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl overflow-hidden transition-all duration-500 ${
                  isOpen ? 'shadow-lg' : 'shadow-sm hover:shadow-md'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className={`font-semibold pr-4 transition-colors ${isOpen ? 'text-[#005eb8]' : 'text-[#1a1a1a]'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    isOpen ? 'bg-[#005eb8] rotate-45' : 'bg-[#f6f6f6]'
                  }`}>
                    <Plus className={`w-4 h-4 transition-colors ${isOpen ? 'text-white' : 'text-[#666666]'}`} />
                  </div>
                </button>
                
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5 text-[#666666] leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className={`mt-12 text-center p-8 bg-white rounded-2xl shadow-sm transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
            还有其他问题？
          </h3>
          <p className="text-[#666666] mb-4">
            我们的客服团队随时为您解答
          </p>
          <button 
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              contactSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#005eb8] text-white font-semibold rounded-xl hover:bg-[#004c94] transition-colors"
          >
            联系我们
          </button>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useFormValidation } from '@/hooks/useFormValidation';

const contactInfo = [
  {
    icon: Mail,
    label: '邮箱',
    value: 'contact@feiyou.community',
    href: 'mailto:contact@feiyou.community',
  },
  {
    icon: Phone,
    label: '电话',
    value: '+86 400-888-8888',
    href: 'tel:+864008888888',
  },
  {
    icon: MapPin,
    label: '地址',
    value: '北京市朝阳区航空大厦',
    href: '#',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    resetForm,
  } = useFormValidation(
    {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    {
      name: { required: true, minLength: 2, maxLength: 50 },
      email: { required: true, email: true },
      subject: { required: true, minLength: 3, maxLength: 100 },
      message: { required: true, minLength: 10, maxLength: 1000 },
    }
  );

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
      resetForm();
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(#005eb8 1px, transparent 1px),
              linear-gradient(90deg, #005eb8 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f1fa] text-[#005eb8] text-sm font-semibold mb-4">
            联系我们
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] mb-4">
            与我们联系
          </h2>
          <p className="text-lg text-[#666666]">
            有任何问题或建议？我们随时倾听
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Contact Info */}
          <div className={`space-y-8 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                联系方式
              </h3>
              <p className="text-[#666666] leading-relaxed">
                无论是产品建议、商务合作，还是技术支持，我们都期待听到你的声音。选择最方便的方式与我们联系。
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-[#f6f6f6] hover:bg-[#e6f1fa] transition-colors duration-300 group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center group-hover:bg-[#005eb8] transition-colors duration-300">
                      <Icon className="w-5 h-5 text-[#005eb8] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-[#999999]">{item.label}</p>
                      <p className="font-semibold text-[#1a1a1a] group-hover:text-[#005eb8] transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-[#1a1a1a] mb-4">关注我们</h4>
              <div className="flex gap-3">
                {['微信', '微博', '抖音', 'B站'].map((platform) => (
                  <button
                    key={platform}
                    className="px-4 py-2 rounded-xl bg-[#f6f6f6] text-[#666666] hover:bg-[#005eb8] hover:text-white transition-colors duration-300 text-sm font-medium"
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#e4e4e4]">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1a1a] mb-2">
                    发送成功！
                  </h3>
                  <p className="text-[#666666]">
                    我们会尽快回复您的消息
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        姓名 <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        placeholder="您的姓名"
                        className={`h-12 rounded-xl border-[#e4e4e4] dark:border-gray-700 focus-visible:ring-[#005eb8] ${
                          errors.name && touched.name ? 'border-red-500' : ''
                        }`}
                        aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                        aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                      />
                      {errors.name && touched.name && (
                        <p id="name-error" className="text-sm text-red-500 flex items-center gap-1" role="alert">
                          <AlertCircle className="w-4 h-4" />
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        邮箱 <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        placeholder="your@email.com"
                        className={`h-12 rounded-xl border-[#e4e4e4] dark:border-gray-700 focus-visible:ring-[#005eb8] ${
                          errors.email && touched.email ? 'border-red-500' : ''
                        }`}
                        aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                        aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                      />
                      {errors.email && touched.email && (
                        <p id="email-error" className="text-sm text-red-500 flex items-center gap-1" role="alert">
                          <AlertCircle className="w-4 h-4" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">
                      主题 <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      placeholder="消息主题"
                      className={`h-12 rounded-xl border-[#e4e4e4] dark:border-gray-700 focus-visible:ring-[#005eb8] ${
                        errors.subject && touched.subject ? 'border-red-500' : ''
                      }`}
                      aria-invalid={errors.subject && touched.subject ? 'true' : 'false'}
                      aria-describedby={errors.subject && touched.subject ? 'subject-error' : undefined}
                    />
                    {errors.subject && touched.subject && (
                      <p id="subject-error" className="text-sm text-red-500 flex items-center gap-1" role="alert">
                        <AlertCircle className="w-4 h-4" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      留言 <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      placeholder="请输入您的消息..."
                      rows={5}
                      className={`rounded-xl border-[#e4e4e4] dark:border-gray-700 focus-visible:ring-[#005eb8] resize-none ${
                        errors.message && touched.message ? 'border-red-500' : ''
                      }`}
                      aria-invalid={errors.message && touched.message ? 'true' : 'false'}
                      aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
                    />
                    <div className="flex items-center justify-between">
                      {errors.message && touched.message ? (
                        <p id="message-error" className="text-sm text-red-500 flex items-center gap-1" role="alert">
                          <AlertCircle className="w-4 h-4" />
                          {errors.message}
                        </p>
                      ) : (
                        <span className="text-xs text-[#999999] dark:text-gray-500">
                          {values.message.length}/1000
                        </span>
                      )}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || !validateForm()}
                    className="w-full h-12 gradient-primary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#005eb8]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        发送中...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        发送消息
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

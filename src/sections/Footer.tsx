import { BookOpen, Mail, MessageCircle, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: '首页', href: '#home' },
    { label: '古诗库', href: '#poems' },
    { label: '上传古诗', href: '#upload' },
    { label: '学习进度', href: '#progress' },
  ];

  return (
    <footer className="bg-ink text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-mint flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-kai text-xl font-bold">小诗童</span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed">
              让古诗成为童年的好朋友，在优美的诗词中感受中华文化的魅力。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-medium text-white mb-4">快速链接</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-medium text-white mb-4">联系我们</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@xiaoshitong.com"
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  hello@xiaoshitong.com
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  微信公众号：小诗童
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {currentYear} 小诗童 保留所有权利
            </p>
            <p className="text-white/40 text-sm flex items-center gap-1">
              用
              <Heart className="w-4 h-4 text-coral fill-coral" />
              打造
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

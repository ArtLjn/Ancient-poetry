import { useState, useRef } from 'react';
import { Upload, FileText, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Poem } from '@/types';

interface UploadSectionProps {
  onUpload: (poem: Omit<Poem, 'id' | 'createdAt'>) => void;
}

export function UploadSection({ onUpload }: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    dynasty: '',
    content: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/') || file.type === 'application/pdf') {
      setUploadedFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    setIsSubmitting(true);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 500));

    const lines = formData.content.split('\n').filter(line => line.trim());
    
    onUpload({
      title: formData.title,
      author: formData.author || '佚名',
      dynasty: formData.dynasty || '未知',
      content: lines,
      isFavorite: false,
    });

    // Reset form
    setFormData({ title: '', author: '', dynasty: '', content: '' });
    setUploadedFile(null);
    setIsSubmitting(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <section id="upload" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-kai text-3xl sm:text-4xl font-bold text-ink mb-4">
            上传古诗
          </h2>
          <p className="text-ink/60 text-lg">
            分享你喜欢的古诗，让更多人一起朗读
          </p>
        </div>

        <div className="bg-cream rounded-3xl p-6 sm:p-10 shadow-soft">
          {/* File Upload Area */}
          <div
            className={`relative border-2 border-dashed rounded-2xl p-8 mb-8 text-center transition-all duration-300 ${
              isDragging
                ? 'border-mint bg-mint/5 scale-[1.02]'
                : 'border-mint/30 hover:border-mint hover:bg-mint/5'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
            
            {uploadedFile ? (
              <div className="flex items-center justify-center gap-3 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-mint/10 flex items-center justify-center">
                  <Check className="w-6 h-6 text-mint" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-ink">{uploadedFile.name}</p>
                  <p className="text-sm text-ink/50">
                    {(uploadedFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setUploadedFile(null);
                  }}
                  className="p-2 hover:bg-red-50 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-red-400" />
                </button>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-mint/10 flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8 text-mint" />
                </div>
                <p className="text-ink font-medium mb-2">
                  拖拽文件到此处，或点击上传
                </p>
                <p className="text-ink/50 text-sm">
                  支持图片或 PDF 格式
                </p>
              </>
            )}
          </div>

          {/* Manual Input Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-ink/80">
                  <FileText className="w-4 h-4 inline mr-1" />
                  诗名 *
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="如：静夜思"
                  className="rounded-xl border-mint/20 focus:border-mint focus:ring-mint/20"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="author" className="text-ink/80">作者</Label>
                <Input
                  id="author"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  placeholder="如：李白"
                  className="rounded-xl border-mint/20 focus:border-mint focus:ring-mint/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dynasty" className="text-ink/80">朝代</Label>
                <Input
                  id="dynasty"
                  value={formData.dynasty}
                  onChange={(e) => setFormData({ ...formData, dynasty: e.target.value })}
                  placeholder="如：唐"
                  className="rounded-xl border-mint/20 focus:border-mint focus:ring-mint/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content" className="text-ink/80">古诗内容 *</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="每行一句诗&#10;床前明月光，&#10;疑是地上霜。"
                className="rounded-xl border-mint/20 focus:border-mint focus:ring-mint/20 min-h-[150px] font-song text-lg leading-relaxed"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || !formData.title || !formData.content}
              className="w-full rounded-full py-6 text-lg bg-mint hover:bg-mint-dark text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  添加中...
                </span>
              ) : showSuccess ? (
                <span className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  添加成功！
                </span>
              ) : (
                '添加古诗'
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Import screenshots
import screenshot1 from '../assets/screenshot/截屏2025-11-26 09.08.33.jpg';
import screenshot2 from '../assets/screenshot/截屏2025-11-26 09.09.02.jpg';
import screenshot3 from '../assets/screenshot/截屏2025-11-26 09.10.48.jpg';
import screenshot4 from '../assets/screenshot/截屏2025-11-26 09.11.11.jpg';
import screenshot5 from '../assets/screenshot/截屏2025-11-26 09.11.21.jpg';
import screenshot6 from '../assets/screenshot/截屏2025-11-26 09.15.30.jpg';

const screenshots = [
  { src: screenshot1, title: '日历视图' },
  { src: screenshot2, title: '日记编辑' },
  { src: screenshot3, title: '主题设置' },
  { src: screenshot4, title: '搜索功能' },
  { src: screenshot5, title: '数据统计' },
  { src: screenshot6, title: '更多功能' },
];

interface ScreenshotGalleryProps {
  className?: string;
}

const ScreenshotGallery = ({ className = '' }: ScreenshotGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openModal = (index: number) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const goNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % screenshots.length);
    }
  };

  const goPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + screenshots.length) % screenshots.length);
    }
  };

  return (
    <div className={className}>
      <h2 className="text-3xl font-bold text-center mb-8">
        <span className="text-gradient">应用截图</span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {screenshots.map((screenshot, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            className="relative cursor-pointer overflow-hidden rounded-xl glass-effect"
            onClick={() => openModal(index)}
          >
            <img
              src={screenshot.src}
              alt={screenshot.title}
              className="w-full h-40 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-3">
              <span className="text-white font-medium text-sm">{screenshot.title}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={closeModal}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={closeModal}
              title="关闭"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous button */}
            <button
              className="absolute left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              title="上一张"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Image */}
            <motion.img
              key={selectedIndex}
              src={screenshots[selectedIndex].src}
              alt={screenshots[selectedIndex].title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next button */}
            <button
              className="absolute right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              title="下一张"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Caption */}
            <div className="absolute bottom-8 text-center">
              <p className="text-white font-medium">{screenshots[selectedIndex].title}</p>
              <p className="text-gray-400 text-sm mt-1">
                {selectedIndex + 1} / {screenshots.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ScreenshotGallery;

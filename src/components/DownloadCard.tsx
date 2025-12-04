import { motion } from 'framer-motion';
import { Download as DownloadIcon, Star } from 'lucide-react';
import type { Download } from '../types';
import { formatBytes } from '../utils/helpers';

interface DownloadCardProps {
  download: Download;
  index: number;
  isRecommended?: boolean;
}

const DownloadCard = ({ download, index, isRecommended }: DownloadCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`glass-effect rounded-xl p-6 relative ${
        isRecommended ? 'ring-2 ring-blue-400 glow-effect' : ''
      }`}
    >
      {isRecommended && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <Star className="w-4 h-4" />
            推荐
          </div>
        </div>
      )}
      
      <div className="text-center mb-4">
        <div className="text-5xl mb-3">{download.icon}</div>
        <h3 className="text-lg font-semibold mb-1">{download.description}</h3>
        <p className="text-gray-400 text-sm">{download.format}</p>
      </div>

      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between text-gray-300">
          <span>平台:</span>
          <span className="font-medium">{download.platform}</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>架构:</span>
          <span className="font-medium">{download.arch}</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>大小:</span>
          <span className="font-medium">{formatBytes(download.size)}</span>
        </div>
      </div>

      <a
        href={download.url}
        download
        className="w-full bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all"
      >
        <DownloadIcon className="w-4 h-4" />
        下载
      </a>
    </motion.div>
  );
};

export default DownloadCard;

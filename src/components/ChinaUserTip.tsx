import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudDownload, X, ChevronDown } from 'lucide-react';

const ChinaUserTip = () => {
  const [isVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    // 检查用户是否之前关闭过提示
    const dismissed = localStorage.getItem('china-tip-dismissed');
    if (dismissed) {
      setIsMinimized(true);
    }
  }, []);

  const scrollToCloudDownload = () => {
    const element = document.getElementById('cloud-download');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // 添加高亮效果
      element.classList.add('highlight-pulse');
      setTimeout(() => {
        element.classList.remove('highlight-pulse');
      }, 2000);
    }
  };

  const handleDismiss = () => {
    setIsMinimized(true);
    localStorage.setItem('china-tip-dismissed', 'true');
  };

  const handleRestore = () => {
    setIsMinimized(false);
    localStorage.removeItem('china-tip-dismissed');
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isMinimized ? (
        <motion.button
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          onClick={handleRestore}
          className="fixed right-4 top-24 z-50 bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer"
          title="显示国内下载提示"
        >
          <CloudDownload className="w-6 h-6 text-white" />
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed right-4 top-24 z-50 max-w-xs"
        >
          <div className="relative">
            {/* 背景动画 */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl animate-pulse" />
            
            {/* 主卡片 */}
            <div className="relative glass-effect rounded-2xl p-5 border border-blue-400/30 shadow-2xl">
              {/* 关闭按钮 */}
              <button
                onClick={handleDismiss}
                className="absolute -top-2 -right-2 bg-gray-800 hover:bg-gray-700 rounded-full p-1.5 transition-colors"
                title="关闭提示"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>

              {/* 图标和标题 */}
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-xl">
                  <CloudDownload className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">🇨🇳 国内用户</h3>
                  <p className="text-xs text-gray-400">推荐使用网盘下载</p>
                </div>
              </div>

              {/* 描述 */}
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                如果 GitHub 下载速度较慢，可以通过
                <span className="text-blue-400 font-medium"> 百度网盘 </span>
                或
                <span className="text-cyan-400 font-medium"> 蓝奏云 </span>
                获取安装包
              </p>

              {/* 跳转按钮 */}
              <motion.button
                onClick={scrollToCloudDownload}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <span>前往网盘下载</span>
                <motion.div
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </motion.button>

              {/* 装饰性元素 */}
              <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-400 rounded-full opacity-50" />
              <div className="absolute -top-1 -left-1 w-2 h-2 bg-cyan-400 rounded-full opacity-50" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChinaUserTip;

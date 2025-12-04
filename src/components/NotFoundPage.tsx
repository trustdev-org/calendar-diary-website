import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="text-center relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl font-bold mb-4">
            <span className="text-gradient">404</span>
          </h1>
          <h2 className="text-3xl font-semibold mb-6">页面未找到</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            抱歉，您访问的页面不存在或已被移除。
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-lg hover:bg-white/20 transition-all"
            >
              <Home className="w-5 h-5" />
              返回首页
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-lg hover:bg-white/20 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              返回上页
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFoundPage;

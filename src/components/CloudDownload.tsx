import { motion } from 'framer-motion';
import { Cloud, ExternalLink, Lock } from 'lucide-react';

interface CloudDrive {
  name: string;
  url: string;
  password?: string;
  icon: string;
  platforms: string;
  color: string;
}

const cloudDrives: CloudDrive[] = [
  {
    name: '百度网盘',
    url: 'https://pan.baidu.com/s/1R4bwSX87Ed5dT6Xn3-Z7fg?pwd=xaxa',
    password: 'xaxa',
    icon: '💿',
    platforms: 'macOS + Windows + Linux 全版本',
    color: '#2196f3',
  },
  {
    name: '蓝奏云',
    url: 'https://apkz.lanzoue.com/b00odhjfbg',
    password: '3des',
    icon: '☁️',
    platforms: '仅 Windows',
    color: '#4fc3f7',
  },
];

interface CloudDownloadProps {
  className?: string;
}

const CloudDownload = ({ className = '' }: CloudDownloadProps) => {
  const copyPassword = (password: string) => {
    navigator.clipboard.writeText(password);
  };

  return (
    <div id="cloud-download" className={className}>
      <div className="flex items-center gap-3 mb-6">
        <Cloud className="w-6 h-6 text-cyan-400" />
        <h2 className="text-2xl font-bold">国内网盘下载</h2>
      </div>
      <p className="text-gray-400 mb-6 text-sm">
        为中国用户提供更快的下载速度，版本与 GitHub 同步更新
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cloudDrives.map((drive, index) => (
          <motion.a
            key={drive.name}
            href={drive.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className="glass-effect rounded-xl p-5 block group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{drive.icon}</span>
                <div>
                  <h3 className="font-semibold text-lg group-hover:text-cyan-400 transition-colors">
                    {drive.name}
                  </h3>
                  <p className="text-sm text-gray-400">{drive.platforms}</p>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </div>
            
            {drive.password && (
              <div 
                className="flex items-center gap-2 mt-3 bg-white/5 rounded-lg px-3 py-2 cursor-pointer hover:bg-white/10 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  copyPassword(drive.password!);
                }}
                title="点击复制密码"
              >
                <Lock className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-gray-300">
                  提取码: <code className="text-yellow-400 font-mono">{drive.password}</code>
                </span>
                <span className="text-xs text-gray-500 ml-auto">点击复制</span>
              </div>
            )}
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default CloudDownload;

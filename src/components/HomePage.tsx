import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download as DownloadIcon, Monitor, CheckCircle, Github, History } from 'lucide-react';
import { getLatestRelease } from '../services/github';
import type { GitHubRelease, Download, SystemInfo } from '../types';
import { detectSystem, formatBytes, formatDate } from '../utils/helpers';
import DownloadCard from './DownloadCard';
import CloudDownload from './CloudDownload';
import ScreenshotGallery from './ScreenshotGallery';
import BlurText from './effects/BlurText';
import SplashCursor from './effects/SplashCursor';
import GitHubCard from './GitHubCard';
import ChinaUserTip from './ChinaUserTip';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.webp';

const HomePage = () => {
  const [release, setRelease] = useState<GitHubRelease | null>(null);
  const [downloads, setDownloads] = useState<Download[]>([]);
  const [systemInfo, setSystemInfo] = useState<SystemInfo>({ os: 'Unknown', arch: 'unknown' });
  const [loading, setLoading] = useState(true);
  const [recommendedDownload, setRecommendedDownload] = useState<Download | null>(null);

  useEffect(() => {
    const system = detectSystem();
    setSystemInfo(system);

    const fetchRelease = async () => {
      try {
        const data = await getLatestRelease();
        setRelease(data);
        
        const processedDownloads = processAssets(data);
        setDownloads(processedDownloads);
        
        const recommended = getRecommendedDownload(processedDownloads, system);
        setRecommendedDownload(recommended);
      } catch (error) {
        console.error('Failed to fetch release:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRelease();
  }, []);

  const processAssets = (release: GitHubRelease): Download[] => {
    const downloads: Download[] = [];
    
    release.assets.forEach(asset => {
      const name = asset.name.toLowerCase();
      
      if (name.endsWith('.exe') && !name.includes('blockmap')) {
        downloads.push({
          platform: 'Windows',
          arch: 'x64',
          format: name.includes('setup') ? 'Installer' : 'Portable',
          url: asset.browser_download_url,
          size: asset.size,
          filename: asset.name,
          icon: '🪟',
          description: name.includes('setup') ? 'Windows 安装程序' : 'Windows 便携版'
        });
      } else if (name.endsWith('.dmg')) {
        downloads.push({
          platform: 'macOS',
          arch: name.includes('arm64') ? 'arm64' : 'x64',
          format: 'DMG',
          url: asset.browser_download_url,
          size: asset.size,
          filename: asset.name,
          icon: '🍎',
          description: `macOS ${name.includes('arm64') ? 'Apple Silicon' : 'Intel'} 磁盘映像`
        });
      } else if (name.endsWith('.deb')) {
        downloads.push({
          platform: 'Linux',
          arch: name.includes('arm64') ? 'arm64' : 'x64',
          format: 'DEB',
          url: asset.browser_download_url,
          size: asset.size,
          filename: asset.name,
          icon: '🐧',
          description: 'Debian/Ubuntu 安装包'
        });
      } else if (name.endsWith('.appimage')) {
        downloads.push({
          platform: 'Linux',
          arch: name.includes('arm64') ? 'arm64' : 'x64',
          format: 'AppImage',
          url: asset.browser_download_url,
          size: asset.size,
          filename: asset.name,
          icon: '🐧',
          description: 'Linux 通用格式'
        });
      }
    });
    
    return downloads;
  };

  const getRecommendedDownload = (downloads: Download[], system: SystemInfo): Download | null => {
    const matches = downloads.filter(d => {
      const platformMatch = d.platform === system.os;
      const archMatch = system.arch === 'unknown' || d.arch === system.arch || d.arch === 'x64';
      return platformMatch && archMatch;
    });

    if (matches.length === 0) return null;
    
    // Prefer installer for Windows, DMG for macOS, AppImage for Linux
    if (system.os === 'Windows') {
      return matches.find(d => d.format === 'Installer') || matches[0];
    } else if (system.os === 'macOS') {
      return matches.find(d => d.format === 'DMG') || matches[0];
    } else if (system.os === 'Linux') {
      return matches.find(d => d.format === 'AppImage') || matches.find(d => d.format === 'DEB') || matches[0];
    }
    
    return matches[0];
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Splash Cursor Effect */}
      <SplashCursor />

      {/* China User Floating Tip */}
      <ChinaUserTip />

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <motion.img
              src={logo}
              alt="Calendar Diary"
              className="w-24 h-24 rounded-2xl shadow-2xl"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          </div>
          
          <BlurText
            text="Calendar Diary"
            className="text-6xl font-bold mb-4 text-gradient"
          />
          
          <BlurText
            text="简洁优雅的日历日记应用"
            delay={0.3}
            className="text-xl text-gray-300 mb-8"
          />

          {release && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-full"
            >
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>最新版本: {release.tag_name}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-400">{formatDate(release.published_at)}</span>
            </motion.div>
          )}

          <div className="flex justify-center gap-4 mt-8">
            <a
              href="https://github.com/trustdev-org/calendar-diary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-lg hover:bg-white/20 transition-all"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <Link
              to="/releases"
              className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-lg hover:bg-white/20 transition-all"
            >
              <History className="w-5 h-5" />
              历史版本
            </Link>
          </div>
        </motion.div>

        {/* System Detection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Monitor className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-semibold">检测到您的系统</h2>
            </div>
            <div className="flex items-center gap-6 text-gray-300">
              <div>
                <span className="text-gray-400">操作系统:</span>{' '}
                <span className="text-white font-medium">{systemInfo.os}</span>
              </div>
              <div>
                <span className="text-gray-400">架构:</span>{' '}
                <span className="text-white font-medium">{systemInfo.arch}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recommended Download */}
        {recommendedDownload && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-center mb-6">
              <span className="text-gradient">推荐下载</span>
            </h2>
            <div className="max-w-2xl mx-auto">
              <div className="glass-effect rounded-2xl p-8 glow-effect">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{recommendedDownload.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{recommendedDownload.description}</h3>
                      <p className="text-gray-400 text-sm">{recommendedDownload.filename}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-sm">大小</p>
                    <p className="text-white font-medium">{formatBytes(recommendedDownload.size)}</p>
                  </div>
                </div>
                <a
                  href={recommendedDownload.url}
                  download
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105"
                >
                  <DownloadIcon className="w-5 h-5" />
                  立即下载
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* All Downloads */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-center mb-8">所有下载选项</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {downloads.map((download, index) => (
              <DownloadCard
                key={`${download.filename}-${index}`}
                download={download}
                index={index}
                isRecommended={download.filename === recommendedDownload?.filename}
              />
            ))}
          </div>
        </motion.div>

        {/* Release Notes */}
        {release && release.body && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-16 max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-6 text-center">
              <span className="text-gradient">更新说明</span>
            </h2>
            <div className="glass-effect rounded-2xl p-8">
              <div className="prose prose-invert max-w-none">
                {release.body.split('\n').map((line, index) => (
                  <p key={index} className="text-gray-300 mb-2">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Cloud Download for China Users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <CloudDownload className="glass-effect rounded-2xl p-8" />
        </motion.div>

        {/* Screenshot Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16 max-w-6xl mx-auto"
        >
          <ScreenshotGallery />
        </motion.div>

        {/* GitHub Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-16 max-w-2xl mx-auto"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            <span className="text-gradient">关于开发者</span>
          </h2>
          <div className="space-y-4">
            <GitHubCard type="org" username="trustdev-org" />
            <GitHubCard type="user" username="tap6" />
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-20 text-center text-gray-400 text-sm"
        >
          <p>© 2024-2025 Calendar Diary. All rights reserved.</p>
          <p className="mt-2">
            Made with ❤️ by{' '}
            <a
              href="https://github.com/trustdev-org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              TrustDev
            </a>
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default HomePage;

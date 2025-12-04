import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Download, ExternalLink, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAllReleases } from '../services/github';
import type { GitHubRelease } from '../types';
import { formatDate } from '../utils/helpers';

const ReleasesPage = () => {
  const [releases, setReleases] = useState<GitHubRelease[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReleases = async () => {
      try {
        const data = await getAllReleases();
        setReleases(data);
      } catch (error) {
        console.error('Failed to fetch releases:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReleases();
  }, []);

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
      {/* Background */}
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
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            返回首页
          </Link>

          <h1 className="text-5xl font-bold mb-4">
            <span className="text-gradient">历史版本</span>
          </h1>
          <p className="text-xl text-gray-300">
            查看 Calendar Diary 的所有发布版本和更新日志
          </p>
        </motion.div>

        {/* Releases Timeline */}
        <div className="max-w-4xl mx-auto">
          {releases.map((release, index) => (
            <motion.div
              key={release.tag_name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-8"
            >
              {/* Timeline Line */}
              {index < releases.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-transparent" />
              )}

              <div className="glass-effect rounded-2xl p-8 ml-16 relative">
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="absolute -left-16 top-8 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Calendar className="w-6 h-6 text-white" />
                </motion.div>

                {/* Release Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold">{release.name || release.tag_name}</h2>
                      {index === 0 && (
                        <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                          最新
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatDate(release.published_at)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        {release.assets.filter(a => 
                          a.name.endsWith('.exe') || 
                          a.name.endsWith('.dmg') || 
                          a.name.endsWith('.deb') || 
                          a.name.endsWith('.AppImage')
                        ).reduce((sum, a) => sum + a.download_count, 0)} 次下载
                      </div>
                    </div>
                  </div>
                  <a
                    href={release.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                {/* Release Body */}
                {release.body && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3 text-blue-400">更新内容</h3>
                    <div className="space-y-2">
                      {release.body.split('\n').filter(line => line.trim()).map((line, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + 0.3 + i * 0.05 }}
                          className="text-gray-300 pl-4 border-l-2 border-blue-500/30"
                        >
                          {line}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Downloads */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-purple-400">下载文件</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {release.assets
                      .filter(asset => 
                        asset.name.endsWith('.exe') && !asset.name.includes('blockmap') ||
                        asset.name.endsWith('.dmg') ||
                        asset.name.endsWith('.deb') ||
                        asset.name.endsWith('.AppImage')
                      )
                      .map((asset) => (
                        <a
                          key={asset.name}
                          href={asset.browser_download_url}
                          download
                          title={`下载 ${asset.name}`}
                          className="glass-effect p-4 rounded-lg hover:bg-white/20 transition-all flex items-center justify-between group"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <Download className="w-5 h-5 text-blue-400 flex-shrink-0" />
                            <span className="text-sm font-medium truncate">{asset.name}</span>
                          </div>
                          <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                            {(asset.size / 1024 / 1024).toFixed(1)} MB
                          </span>
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReleasesPage;

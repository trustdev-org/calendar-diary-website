import { motion } from 'framer-motion';
import { Github, Users, BookOpen, Star, GitFork } from 'lucide-react';

interface GitHubCardProps {
  type: 'org' | 'user';
  username: string;
}

const GitHubCard = ({ type, username }: GitHubCardProps) => {
  const profileUrl = `https://github.com/${username}`;
  const avatarUrl = `https://github.com/${username}.png`;
  
  const isOrg = type === 'org';
  
  return (
    <motion.a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="block glass-effect rounded-2xl p-6 hover:bg-white/15 transition-all cursor-pointer"
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative">
          <img
            src={avatarUrl}
            alt={username}
            className="w-16 h-16 rounded-full border-2 border-white/20"
          />
          <div className="absolute -bottom-1 -right-1 bg-gray-800 rounded-full p-1">
            {isOrg ? (
              <Users className="w-4 h-4 text-blue-400" />
            ) : (
              <Github className="w-4 h-4 text-white" />
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">{username}</h3>
            {isOrg && (
              <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-0.5 rounded-full">
                组织
              </span>
            )}
          </div>
          <p className="text-gray-400 text-sm mt-1">
            {isOrg ? 'GitHub 组织' : 'GitHub 用户'}
          </p>
        </div>

        {/* GitHub Icon */}
        <Github className="w-8 h-8 text-gray-500" />
      </div>

      {/* Stats hint */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
        <div className="flex items-center gap-1.5 text-gray-400 text-sm">
          <BookOpen className="w-4 h-4" />
          <span>仓库</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400 text-sm">
          <Star className="w-4 h-4" />
          <span>Stars</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400 text-sm">
          <GitFork className="w-4 h-4" />
          <span>Forks</span>
        </div>
        <span className="ml-auto text-blue-400 text-sm">查看详情 →</span>
      </div>
    </motion.a>
  );
};

export default GitHubCard;

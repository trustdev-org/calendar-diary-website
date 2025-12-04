import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LanyardData {
  discord_user: {
    id: string;
    username: string;
    avatar: string;
    discriminator: string;
    global_name: string;
  };
  discord_status: 'online' | 'idle' | 'dnd' | 'offline';
  activities: Array<{
    name: string;
    type: number;
    state?: string;
    details?: string;
    timestamps?: {
      start?: number;
      end?: number;
    };
    assets?: {
      large_image?: string;
      large_text?: string;
      small_image?: string;
      small_text?: string;
    };
  }>;
  listening_to_spotify: boolean;
  spotify?: {
    song: string;
    artist: string;
    album: string;
    album_art_url: string;
    timestamps: {
      start: number;
      end: number;
    };
  };
}

interface LanyardProps {
  userId: string;
  className?: string;
}

const statusColors = {
  online: '#22c55e',
  idle: '#eab308',
  dnd: '#ef4444',
  offline: '#6b7280',
};

const Lanyard = ({ userId, className = '' }: LanyardProps) => {
  const [data, setData] = useState<LanyardData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const ws = new WebSocket('wss://api.lanyard.rest/socket');

    ws.onopen = () => {
      ws.send(JSON.stringify({
        op: 2,
        d: {
          subscribe_to_id: userId,
        },
      }));
    };

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      
      if (message.op === 1) {
        // Heartbeat
        setInterval(() => {
          ws.send(JSON.stringify({ op: 3 }));
        }, message.d.heartbeat_interval);
      }
      
      if (message.t === 'INIT_STATE' || message.t === 'PRESENCE_UPDATE') {
        setData(message.d);
      }
    };

    ws.onerror = () => {
      setError(true);
    };

    return () => {
      ws.close();
    };
  }, [userId]);

  if (error || !data) {
    return null;
  }

  const { discord_user, discord_status, spotify, activities } = data;
  const activity = activities.find(a => a.type === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-effect rounded-2xl p-4 ${className}`}
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative">
          <img
            src={`https://cdn.discordapp.com/avatars/${discord_user.id}/${discord_user.avatar}.png?size=64`}
            alt={discord_user.username}
            className="w-16 h-16 rounded-full"
          />
          <div
            className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-slate-900"
            style={{ backgroundColor: statusColors[discord_status] }}
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate">
            {discord_user.global_name || discord_user.username}
          </h3>
          <p className="text-sm text-gray-400">@{discord_user.username}</p>
        </div>
      </div>

      {/* Spotify */}
      {spotify && (
        <div className="mt-4 flex items-center gap-3 bg-green-500/10 rounded-lg p-3">
          <img
            src={spotify.album_art_url}
            alt={spotify.album}
            className="w-12 h-12 rounded"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              🎵 {spotify.song}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {spotify.artist}
            </p>
          </div>
        </div>
      )}

      {/* Activity */}
      {activity && !spotify && (
        <div className="mt-4 bg-blue-500/10 rounded-lg p-3">
          <p className="text-sm font-medium text-white">
            🎮 正在玩 {activity.name}
          </p>
          {activity.details && (
            <p className="text-xs text-gray-400 mt-1">{activity.details}</p>
          )}
          {activity.state && (
            <p className="text-xs text-gray-400">{activity.state}</p>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default Lanyard;

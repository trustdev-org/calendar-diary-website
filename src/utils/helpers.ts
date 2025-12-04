import type { SystemInfo } from '../types';

export const detectSystem = (): SystemInfo => {
  const userAgent = window.navigator.userAgent.toLowerCase();
  const platform = window.navigator.platform.toLowerCase();
  
  let os: SystemInfo['os'] = 'Unknown';
  let arch: SystemInfo['arch'] = 'unknown';

  // Detect OS
  if (userAgent.includes('win')) {
    os = 'Windows';
  } else if (userAgent.includes('mac')) {
    os = 'macOS';
  } else if (userAgent.includes('linux')) {
    os = 'Linux';
  }

  // Detect Architecture
  if (platform.includes('arm') || userAgent.includes('arm')) {
    arch = 'arm64';
  } else if (platform.includes('64') || userAgent.includes('x64') || userAgent.includes('x86_64')) {
    arch = 'x64';
  } else if (window.navigator.userAgent.includes('Win64') || window.navigator.userAgent.includes('x64')) {
    arch = 'x64';
  }

  return { os, arch };
};

export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

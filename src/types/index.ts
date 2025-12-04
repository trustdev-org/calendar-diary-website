export interface GitHubRelease {
  tag_name: string;
  name: string;
  body: string;
  published_at: string;
  assets: GitHubAsset[];
  html_url: string;
}

export interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
  content_type: string;
}

export interface Download {
  platform: string;
  arch: string;
  format: string;
  url: string;
  size: number;
  filename: string;
  icon: string;
  description: string;
}

export interface SystemInfo {
  os: 'Windows' | 'macOS' | 'Linux' | 'Unknown';
  arch: 'x64' | 'arm64' | 'unknown';
}

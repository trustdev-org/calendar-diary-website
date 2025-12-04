import axios from 'axios';
import type { GitHubRelease } from '../types';

const GITHUB_API_BASE = 'https://api.github.com/repos/trustdev-org/calendar-diary';

export const getLatestRelease = async (): Promise<GitHubRelease> => {
  const response = await axios.get(`${GITHUB_API_BASE}/releases/latest`);
  return response.data;
};

export const getAllReleases = async (): Promise<GitHubRelease[]> => {
  const response = await axios.get(`${GITHUB_API_BASE}/releases`);
  return response.data;
};

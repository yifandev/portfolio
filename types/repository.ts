export interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  fork: boolean;
  topics: string[];
  archived: boolean;
  updated_at: string;
  created_at: string;
}

export interface LanguageStat {
  name: string;
  count: number;
}

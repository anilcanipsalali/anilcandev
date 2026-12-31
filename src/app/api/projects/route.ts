import { NextResponse } from 'next/server';
import config from '../../../../config.json';
import type { Project } from '@/utils/api';

interface GitHubRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
}

export async function GET() {
  try {
    // GitHub allows 60 anonymous requests an hour, so the answer is cached.
    const res = await fetch(
      `https://api.github.com/users/${config.social.github}/repos?per_page=100&sort=pushed`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);

    const repos: GitHubRepo[] = await res.json();
    return NextResponse.json(
      repos.map(
        (repo): Project => ({
          name: repo.name,
          url: repo.html_url,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          fork: repo.fork,
          updated: repo.pushed_at.slice(0, 10),
        }),
      ),
    );
  } catch {
    return NextResponse.json(
      { error: 'GitHub is unavailable' },
      { status: 502 },
    );
  }
}

import axios from 'axios';
import {
    CRIO_PROJECTS,
    FALLBACK_GITHUB_PROJECTS,
    PROFILE,
    type FeaturedProject,
} from '../data/portfolioData';

const API_URL = `https://api.github.com/users/${PROFILE.handle}/repos`;

export type Project = FeaturedProject;

interface GitHubRepoResponse {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    language: string | null;
    stargazers_count: number;
    topics?: string[];
    fork: boolean;
    updated_at: string;
}

const inferCategory = (repo: GitHubRepoResponse): FeaturedProject['category'] => {
    const lang = (repo.language ?? '').toLowerCase();
    const topics = (repo.topics ?? []).join(' ').toLowerCase();
    const text = `${repo.name} ${repo.description ?? ''} ${topics}`.toLowerCase();

    if (
        lang === 'java' ||
        text.includes('spring') ||
        text.includes('kafka') ||
        text.includes('backend') ||
        text.includes('microservice') ||
        text.includes('api') ||
        text.includes('redis')
    ) {
        return 'Systems';
    }
    return 'Frontend';
};

export const fetchGitHubProjects = async (): Promise<{
    projects: Project[];
    isLive: boolean;
}> => {
    try {
        const response = await axios.get<GitHubRepoResponse[]>(
            `${API_URL}?sort=updated&per_page=12`,
            { timeout: 6000 }
        );

        const repos: Project[] = response.data
            .filter((repo) => !repo.fork)
            .map((repo) => ({
                id: repo.id,
                name: repo.name,
                description:
                    repo.description ||
                    'Engineering repository hosted on GitHub — inspect source code and commit history.',
                html_url: repo.html_url,
                homepage: repo.homepage || '',
                language: repo.language || 'Code',
                stargazers_count: repo.stargazers_count,
                topics: repo.topics ?? [],
                category: inferCategory(repo),
                updated_at: repo.updated_at,
            }));

        return {
            projects: [...repos, ...CRIO_PROJECTS],
            isLive: true,
        };
    } catch (error) {
        console.error('Error fetching GitHub projects:', error);
        return {
            projects: [...FALLBACK_GITHUB_PROJECTS, ...CRIO_PROJECTS],
            isLive: false,
        };
    }
};

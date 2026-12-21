import type { Picture } from "@sveltejs/enhanced-img";

export interface Post {
  title: string;
  seoTitle?: string;
  slug: string;
  description: string;
  image?: string;
  imageAlt?: string;
  cover: Picture | null;
  coverLight: Picture | null;
  seoDescription?: string;
  seoKeywords?: string[];
  date: string;
  updatedAt?: string;
  tags: string[];
  published: boolean;
  postNumber: string;
  wordCount: number;
  relatedPosts?: string[];
  relatedProjects?: string[];
}

export interface PostMetadata {
  title: string;
  seoTitle?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  date: string;
  updatedAt?: string;
  tags: string[];
  published: boolean;
  relatedPosts?: string[];
  relatedProjects?: string[];
}

export interface ContributionData {
  cal: {
    [key: string]: {
      github: number;
    };
  };
  totalGH: number;
}

export interface GitHubGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              contributionCount: number;
              date: string;
            }>;
          }>;
        };
      };
    };
  };
}

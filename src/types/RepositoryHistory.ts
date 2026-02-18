export type Platform = "Github" | "Gitlab" | "Azure DevOps" | "";
export type Language =
  | "JavaScript"
  | "Python"
  | "Java"
  | "Go"
  | "TypeScript"
  | "";
export type ProjectType =
  | "Web"
  | "Mobile"
  | "Data Science"
  | "DevOps"
  | "Library"
  | "";

export interface RepoFile {
  id: number | string;
  name: string;
  type: "blob" | "tree";
  size: string | null;
  sha?: string;
}

export interface Repository {
  id: number;
  name: string;
  owner: string;
  avatar_url: string;
  url: string;
  platform: Platform;
  language: Language;
  type: ProjectType;
  branch: string;
  stars: number;
  forks: number;
  last_update: string;
  quality_score: number;
  last_analysis: string;
  files: RepoFile[];
  primary_language: Language;
  languages: {
    name: Language;
    percentage: number;
  }[];
}

export interface DatabaseSchema {
  repositories: Repository[];
}

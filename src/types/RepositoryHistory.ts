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

export interface Repository {
  id: number;
  name: string;
  url: string;
  platform: Platform;
  language: Language;
  type: ProjectType;
  quality_score: number;
  last_analysis: string;
}

export interface DatabaseSchema {
  repositories: Repository[];
}

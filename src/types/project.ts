export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  highlights: string[];
  links?: {
    live?: string;
    github?: string;
  };
  featured: boolean;
  confidential?: boolean;
  image?: string;
  imageAlt?: string;
};

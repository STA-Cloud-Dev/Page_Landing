export type DocSection = {
  id: string; title: string; paragraphs?: string[]; bullets?: string[]; steps?: string[];
  code?: { language: string; value: string; label?: string }[];
  table?: { headers: string[]; rows: string[][] };
  links?: { label: string; href: string }[];
};
export type DocArticle = { title: string; description: string; category: string; sections: DocSection[] };
export const docSlugs = ['mcp', 'mcp-api', 'python', 'nodejs', 'eggs'] as const;
export type DocSlug = typeof docSlugs[number];

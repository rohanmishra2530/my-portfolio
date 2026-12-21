import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export interface WorkItem {
  slug: string;
  title: string;
  genericTitle: string;
  category: 'Android apps' | 'Platforms' | 'Founder projects';
  platform: string;
  scale: string;
  problem: string;
  context: string;
  role: string;
  whatIDid: string[];
  tradeOffs: string;
  outcome: string;
  differently: string;
  artefactLabel: string;
  tags: string[];
  order: number;
  externalUrl?: string;
}

const WORK_DIR = path.join(process.cwd(), 'content', 'work');

export function getAllWork(): WorkItem[] {
  const files = fs.readdirSync(WORK_DIR).filter((f) => f.endsWith('.mdx'));
  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const raw = fs.readFileSync(path.join(WORK_DIR, file), 'utf8');
      const { data } = matter(raw);
      return {
        slug,
        ...(data as Omit<WorkItem, 'slug'>),
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return getAllWork().find((item) => item.slug === slug);
}

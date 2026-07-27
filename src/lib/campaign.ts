import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { marked } from 'marked';

const MD_DIR = join(process.cwd(), 'public/orig/md');
const HOME_FILE = 'Home.md';

marked.setOptions({ gfm: true, breaks: true });

export function slugify(filename: string): string {
  return filename
    .replace(/\.md$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function displayTitle(filename: string): string {
  return filename.replace(/\.md$/i, '');
}

export async function listCampaignFiles(): Promise<string[]> {
  const entries = await readdir(MD_DIR);
  return entries.filter((name) => name.endsWith('.md')).sort();
}

export async function listCampaignPages(): Promise<{ filename: string; slug: string; title: string }[]> {
  const files = await listCampaignFiles();
  return files
    .filter((filename) => filename !== HOME_FILE)
    .map((filename) => ({
      filename,
      slug: slugify(filename),
      title: displayTitle(filename),
    }));
}

export async function readCampaignMarkdown(filename: string): Promise<string> {
  return readFile(join(MD_DIR, filename), 'utf-8');
}

export async function renderCampaignMarkdown(markdown: string): Promise<string> {
  return marked.parse(markdown) as string;
}

export async function getCampaignPageBySlug(slug: string) {
  const pages = await listCampaignPages();
  return pages.find((page) => page.slug === slug) ?? null;
}

/**
 * Home.md line number → campaign document filename.
 * Order and labels come from Home.md; only mapping is maintained here.
 */
export const HOME_LINE_TO_FILE: Record<number, string> = {
  3: 'The Reformation.md',
  7: 'The Reformation.md',
  9: 'The Will of God.md',
  11: 'Awakening Campaign.md',
  13: 'The New Horizon of Faith.md',
  15: 'Religion for the Future.md',
  17: 'Core Factors.md',
  19: 'Operating System of Universal World.md',
  21: 'Addendum.md',
  23: 'Operating System of Human.md',
  25: 'Faith on the Relation.md',
  27: 'Operating System of Every Entity.md',
  29: 'One Together_1.md',
  31: 'Invitation as Guide and Advisor.md',
  33: 'Invitation as Explorer and Collaborator.md',
  35: 'Campaign.md',
  38: 'Registering the book The World with God.md',
  39: 'Scholarly experimental collaboration.md',
};

function campaignHref(filename: string): string {
  return `/wwg-campaign/${slugify(filename)}/`;
}

function linkLine(line: string, filename: string): string {
  const href = campaignHref(filename);
  const h2 = line.match(/^##\s+(.+)$/);
  const quoted = line.match(/^>\s*(.+)$/);
  const text = (h2?.[1] ?? quoted?.[1] ?? line).trim();
  return `[${text}](${href})`;
}

/** "The World with God [Korean]" → English title + [Korean] each linked separately. */
function linkWorldWithGodLine(): string {
  const english = campaignHref('The World with God.md');
  const korean = campaignHref('Korean The World with God.md');
  return `[The World with God](${english}) [[Korean]](${korean})`;
}

/** Home.md with each listed topic linked to its document, in file order. */
export async function getHomeIndexMarkdown(): Promise<string> {
  const raw = await readCampaignMarkdown(HOME_FILE);
  const lines = raw.split('\n');
  const out: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const line = lines[i];
    const filename = HOME_LINE_TO_FILE[lineNum];

    if (lineNum === 1 || line.trim() === '') {
      out.push(line);
      continue;
    }

    if (lineNum === 37 || (line.startsWith('>') && !filename)) {
      continue;
    }

    if (lineNum === 5) {
      if (out.length > 0 && out[out.length - 1].trim() !== '') {
        out.push('');
      }
      out.push(linkWorldWithGodLine());
      continue;
    }

    if (filename) {
      if (out.length > 0 && out[out.length - 1].trim() !== '') {
        out.push('');
      }
      out.push(linkLine(line, filename));
    }
  }

  out.push('');
  out.push(`[British Library Donation](${campaignHref('British Library Donation.md')})`);

  return out.join('\n').trimEnd();
}

export async function getHomeIndexHtml(): Promise<string> {
  return renderCampaignMarkdown(await getHomeIndexMarkdown());
}

/** Filenames listed on Home.md in order (for validation / nav). */
export function getHomeOrderedFilenames(): string[] {
  return [
    ...Object.keys(HOME_LINE_TO_FILE)
      .map(Number)
      .sort((a, b) => a - b)
      .map((line) => HOME_LINE_TO_FILE[line]),
    'British Library Donation.md',
  ];
}

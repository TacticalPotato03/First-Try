import { getCollection } from 'astro:content';
import { profile } from '../data/profile';

// llms.txt: a plain-text index that tells AI tools what this site is about.
// Proposed standard: https://llmstxt.org
export async function GET() {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const lines = [
    `# ${profile.name}`,
    '',
    `> ${profile.headline} Currently ${profile.currentTitle} at ${profile.currentCompany}.`,
    '',
    'Personal site and blog. Writing about go-to-market, partner channels and building with AI.',
    '',
    '## Profile',
    '',
    `- [Career profile (markdown)](${profile.url}/profile.md): career history, focus areas and languages in plain text`,
    `- [Career profile (web)](${profile.url}/profile/)`,
    `- [What I do](${profile.url}/projects/capability-map/): five capability areas with proof points`,
    `- [About](${profile.url}/about/)`,
    `- [LinkedIn](${profile.linkedin})`,
    '',
    '## Writing',
    '',
    ...posts.map((p) => `- [${p.data.title}](${profile.url}/posts/${p.slug}/): ${p.data.description}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

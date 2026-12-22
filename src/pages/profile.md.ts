import { profileMarkdown } from '../data/profile';

export function GET() {
  return new Response(profileMarkdown(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}

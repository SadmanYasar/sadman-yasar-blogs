import { buildSitemapMarkdown } from '@/utils/site-index';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildSitemapMarkdown(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}

import { docsLlms, visualLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const [docsFull, visualFull] = await Promise.all([docsLlms.full(), visualLlms.full()]);

  return new Response(`${docsFull}\n\n${visualFull}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

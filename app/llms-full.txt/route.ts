import { docsLlms, photoLlms, visualLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const [docsFull, visualFull, photoFull] = await Promise.all([
    docsLlms.full(),
    visualLlms.full(),
    photoLlms.full(),
  ]);

  return new Response(`${docsFull}\n\n${visualFull}\n\n${photoFull}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

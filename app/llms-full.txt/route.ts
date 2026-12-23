import { docsLlms, photoLlms, referenceLlms, visualLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const [docsFull, visualFull, photoFull, refFull] = await Promise.all([
    docsLlms.full(),
    visualLlms.full(),
    photoLlms.full(),
    referenceLlms.full(),
  ]);

  return new Response(`${docsFull}\n\n${visualFull}\n\n${photoFull}\n\n${refFull}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

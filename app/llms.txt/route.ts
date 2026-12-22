import { docsLlms, photoLlms, visualLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const [docsRes, visualRes, photoRes] = await Promise.all([
    docsLlms.serve('/llms.txt'),
    visualLlms.serve('/llms.txt'),
    photoLlms.serve('/llms.txt'),
  ]);

  const parts = [
    docsRes ? await docsRes.text() : '',
    visualRes ? await visualRes.text() : '',
    photoRes ? await photoRes.text() : '',
  ].filter(Boolean);

  return new Response(parts.join('\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

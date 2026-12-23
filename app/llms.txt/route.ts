import { docsLlms, photoLlms, referenceLlms, visualLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const [docsRes, visualRes, photoRes, refRes] = await Promise.all([
    docsLlms.serve('/llms.txt'),
    visualLlms.serve('/llms.txt'),
    photoLlms.serve('/llms.txt'),
    referenceLlms.serve('/llms.txt'),
  ]);

  const parts = [
    docsRes ? await docsRes.text() : '',
    visualRes ? await visualRes.text() : '',
    photoRes ? await photoRes.text() : '',
    refRes ? await refRes.text() : '',
  ].filter(Boolean);

  return new Response(parts.join('\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

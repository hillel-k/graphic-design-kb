import { docsLlms, photoLlms, referenceLlms, visualLlms } from '@/lib/source';

export const revalidate = false;
// other paths are 404s, never cached responses
export const dynamicParams = false;

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/[...path]'>) {
  const { path } = await params;
  const target = `/${path.join('/')}`;
  return (
    (await docsLlms.serve(target)) ??
    (await visualLlms.serve(target)) ??
    (await photoLlms.serve(target)) ??
    (await referenceLlms.serve(target)) ??
    new Response(null, { status: 404 })
  );
}

export async function generateStaticParams() {
  const seen = new Set<string>();
  const params: { path: string[] }[] = [];
  const allFiles = [...(await docsLlms.files()), ...(await visualLlms.files()), ...(await photoLlms.files()), ...(await referenceLlms.files())];

  for (const file of allFiles) {
    // `/llms.txt` and `/llms-full.txt` have their own routes
    if (!/^\/llms(-full)?\.txt$/.test(file) && !seen.has(file)) {
      seen.add(file);
      params.push({ path: decodeURI(file).slice(1).split('/') });
    }
  }
  return params;
}

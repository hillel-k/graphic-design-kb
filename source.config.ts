import { defineConfig } from 'fumadocs-mdx/config';
import { rehypeGlossary } from './lib/rehype-glossary';

export default defineConfig({
  mdxOptions: {
    rehypePlugins: (v) => [...v, rehypeGlossary],
  },
});

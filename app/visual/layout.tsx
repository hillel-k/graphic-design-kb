import { visualSource } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/visual'>) {
  return (
    <DocsLayout tree={visualSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}

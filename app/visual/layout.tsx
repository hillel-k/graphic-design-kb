import { visualSource } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { VersionBadge } from '@/components/version-badge';

export default function Layout({ children }: LayoutProps<'/visual'>) {
  return (
    <DocsLayout tree={visualSource.getPageTree()} {...baseOptions()} sidebar={{ footer: <VersionBadge /> }}>
      {children}
    </DocsLayout>
  );
}

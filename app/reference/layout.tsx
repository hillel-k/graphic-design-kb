import { referenceSource } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { VersionBadge } from '@/components/version-badge';

export default function Layout({ children }: LayoutProps<'/reference'>) {
  return (
    <DocsLayout tree={referenceSource.getPageTree()} {...baseOptions()} sidebar={{ footer: <VersionBadge /> }}>
      {children}
    </DocsLayout>
  );
}

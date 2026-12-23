'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  TagsList,
  TagsListItem,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { useI18n } from 'fumadocs-ui/contexts/i18n';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

function resolveTrackTag(pathname: string | null): string | undefined {
  if (!pathname) return undefined;
  if (pathname.startsWith('/visual')) return 'visual';
  if (pathname.startsWith('/photography')) return 'photo';
  if (pathname.startsWith('/docs')) return 'print';
  if (pathname.startsWith('/reference')) return 'ref';
  return undefined;
}

export default function DefaultSearchDialog(props: SharedProps) {
  const { locale } = useI18n();
  const pathname = usePathname();
  const [tag, setTag] = useState<string | undefined>(() => resolveTrackTag(pathname));

  useEffect(() => {
    setTag(resolveTrackTag(pathname));
  }, [pathname]);

  const search = useStaticSearch({
    locale,
    from: `${basePath}/api/search`,
    tag,
  });

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
        <SearchDialogFooter className="flex flex-row items-center justify-between gap-2">
          <TagsList tag={tag} onTagChange={setTag} allowClear>
            <TagsListItem value="print">Print &amp; Prepress</TagsListItem>
            <TagsListItem value="visual">Visual Direction</TagsListItem>
            <TagsListItem value="photo">Photography</TagsListItem>
            <TagsListItem value="ref">Reference</TagsListItem>
          </TagsList>
          <span className="text-[11px] text-fd-muted-foreground">
            {tag ? 'Click active tag to search all' : 'Searching all tracks'}
          </span>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}

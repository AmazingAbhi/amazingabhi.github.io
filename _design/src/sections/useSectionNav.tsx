import {useCallback, useEffect, useRef} from 'react';
import {VStack} from '@astryxdesign/core/Layout';

export type SectionRef = React.RefObject<HTMLDivElement | null>;

/**
 * Scrolls a section into view, keeping the sticky header clear and the URL
 * hash in sync so sections stay linkable.
 */
export function useSectionNav() {
  const about = useRef<HTMLDivElement | null>(null);
  const experience = useRef<HTMLDivElement | null>(null);
  const work = useRef<HTMLDivElement | null>(null);
  const reviews = useRef<HTMLDivElement | null>(null);
  const contact = useRef<HTMLDivElement | null>(null);

  const refs = {about, experience, work, reviews, contact};

  const scrollTo = useCallback((id: keyof typeof refs) => {
    const node = refs[id].current;
    if (!node) return;
    node.scrollIntoView({behavior: 'smooth', block: 'start'});
    window.history.replaceState(null, '', `#${id}`);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && hash in refs) {
      const node = (refs as Record<string, SectionRef>)[hash].current;
      node?.scrollIntoView({block: 'start'});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {refs, scrollTo};
}

export function SectionStack({children}: {children: React.ReactNode}) {
  return (
    <VStack
      gap={0}
      style={{
        width: '100%',
        scrollPaddingTop: 'var(--spacing-8)',
      }}>
      {children}
    </VStack>
  );
}

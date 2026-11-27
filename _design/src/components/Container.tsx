import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import type {ReactNode, Ref} from 'react';

/**
 * A centred content column. Every section uses it so the page keeps one
 * content line from top to bottom.
 */
export function Container({
  children,
  gap = 0,
  maxWidth = 1120,
  sectionRef,
}: {
  children: ReactNode;
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10;
  maxWidth?: number;
  sectionRef?: Ref<HTMLDivElement>;
}) {
  return (
    <VStack
      ref={sectionRef}
      gap={gap}
      style={{
        width: '100%',
        maxWidth,
        marginInline: 'auto',
        paddingInline: 'var(--spacing-5)',
        scrollMarginTop: 76,
      }}>
      {children}
    </VStack>
  );
}

/** Section eyebrow: a numbered, monospaced label over a heading. */
export function Eyebrow({index, children}: {index: string; children: ReactNode}) {
  return (
    <HStack gap={2} align="center">
      <Text
        type="code"
        size="xsm"
        weight="medium"
        color="accent"
        style={{letterSpacing: '0.14em', textTransform: 'uppercase'}}>
        {index}
      </Text>
      <Text
        type="code"
        size="xsm"
        weight="medium"
        color="secondary"
        style={{letterSpacing: '0.14em', textTransform: 'uppercase'}}>
        {children}
      </Text>
    </HStack>
  );
}

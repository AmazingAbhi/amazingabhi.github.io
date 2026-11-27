import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Card} from '@astryxdesign/core/Card';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Blockquote} from '@astryxdesign/core/Blockquote';
import {Divider} from '@astryxdesign/core/Divider';
import type {Ref} from 'react';
import {Container, Eyebrow} from '../components/Container';
import {reviews} from '../data';

export function Recommendations({
  sectionRef,
}: {
  sectionRef?: Ref<HTMLDivElement>;
}) {
  const years = reviews.map(review => Number(review.year));
  const span = `${Math.min(...years)} – ${Math.max(...years)}`;

  return (
    <VStack
      style={{
        paddingBlock: 'var(--spacing-10)',
        width: '100%',
        borderTop: '1px solid var(--color-border)',
      }}>
      <Container sectionRef={sectionRef} gap={8}>
        <HStack gap={4} wrap="wrap" hAlign="between" align="end">
          <VStack gap={3}>
            <Eyebrow index="04">Recommendations</Eyebrow>
            <Heading level={2} textWrap="balance">
              Clients, in their own words.
            </Heading>
          </VStack>
          <Text type="code" color="secondary">
            {reviews.length} reviews · {span}
          </Text>
        </HStack>

        <Carousel
          aria-label="Client recommendations"
          gap={4}
          hasSnap
          hasLoop
          hasEdgeFade>
          {reviews.map(review => (
            <Card
              key={`${review.client}-${review.year}`}
              padding={5}
              elevation="low"
              style={{
                width: 340,
                maxWidth: '82vw',
                height: 360,
                flexShrink: 0,
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
              }}>
              <VStack gap={4} style={{height: '100%'}}>
                <Text
                  type="display-3"
                  color="accent"
                  style={{lineHeight: 1, opacity: 0.45}}
                  aria-hidden="true">
                  “
                </Text>
                <VStack style={{flexGrow: 1}}>
                  <Blockquote cite={review.client}>{review.quote}</Blockquote>
                </VStack>
                <VStack gap={2}>
                  <Divider />
                  <VStack gap={0.5}>
                    <Text type="code" size="xsm" color="secondary">
                      {review.project}
                    </Text>
                    <Text type="code" size="xsm" color="secondary">
                      {review.month} {review.year}
                    </Text>
                  </VStack>
                </VStack>
              </VStack>
            </Card>
          ))}
        </Carousel>

        <Text type="supporting" color="secondary">
          Collected from clients after consulting engagements, reproduced as
          written.
        </Text>
      </Container>
    </VStack>
  );
}

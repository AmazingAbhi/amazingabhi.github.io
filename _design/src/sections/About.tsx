import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Card} from '@astryxdesign/core/Card';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import type {Ref} from 'react';
import {Container, Eyebrow} from '../components/Container';
import {facts, links} from '../data';

export function About({sectionRef}: {sectionRef?: Ref<HTMLDivElement>}) {
  return (
    <VStack
      gap={8}
      style={{paddingBlock: 'var(--spacing-10)', width: '100%'}}>
      <Container sectionRef={sectionRef} gap={8}>
        <Grid columns={{minWidth: 300, repeat: 'fit'}} gap={8} align="start">
          <VStack gap={5}>
            <Eyebrow index="01">About</Eyebrow>
            <Heading level={2} textWrap="balance">
              I have spent my career between the model and the market.
            </Heading>
            <VStack gap={4} style={{maxWidth: '58ch'}}>
              <Text color="secondary">
                I started in 2010 writing C++ at Infosys, spent four years
                modelling wholesale credit risk at RBS, then moved to
                counterparty risk and CVA exposure at CRISIL in Poland. Since
                2019 I have worked independently: building options strategies,
                automated execution and the analytics layers around them.
              </Text>
              <Text color="secondary">
                The work I enjoy most sits where research has to survive
                contact with production — a strategy that has to fill, a model
                that has to retrain, a dashboard a desk will actually read.
              </Text>
              <Text color="secondary">
                Outside of that: I teach, I write, and I play a fair amount of
                sport and guitar.
              </Text>
            </VStack>
            <HStack gap={4} wrap="wrap">
              <Link href={links.linkedin} isExternalLink type="body">
                LinkedIn
              </Link>
              <Link href={links.github} isExternalLink type="body">
                GitHub
              </Link>
              <Link href={links.medium} isExternalLink type="body">
                Writing
              </Link>
            </HStack>
          </VStack>

          <VStack gap={5}>
            <HStack gap={3} align="center">
              <Avatar
                src="/hero-portrait.jpg"
                name="Abhishek Gupta"
                alt="Abhishek Gupta"
                size="lg"
              />
              <VStack gap={0.5}>
                <Text weight="semibold">Abhishek Gupta</Text>
                <Text type="supporting" color="secondary">
                  Quant · New Delhi
                </Text>
              </VStack>
            </HStack>
            <Card padding={5} variant="muted">
              <VStack gap={4}>
                {facts.map((fact, i) => (
                  <VStack key={fact.label} gap={3}>
                    {i > 0 ? <Divider /> : null}
                    <VStack gap={1}>
                      <Text
                        type="code"
                        color="secondary"
                        style={{
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                        }}>
                        {fact.label}
                      </Text>
                      <Text>{fact.value}</Text>
                    </VStack>
                  </VStack>
                ))}
              </VStack>
            </Card>
          </VStack>
        </Grid>
      </Container>
    </VStack>
  );
}

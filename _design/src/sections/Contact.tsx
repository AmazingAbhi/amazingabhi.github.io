import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Link} from '@astryxdesign/core/Link';
import {Icon} from '@astryxdesign/core/Icon';
import {Calendar, Download, Mail} from 'lucide-react';
import type {Ref} from 'react';
import {Container, Eyebrow} from '../components/Container';
import {GithubMark} from '../components/BrandIcons';
import {credentials, identity, links} from '../data';

export function Contact({sectionRef}: {sectionRef?: Ref<HTMLDivElement>}) {
  return (
    <VStack style={{paddingBlock: 'var(--spacing-10)', width: '100%'}}>
      <Container sectionRef={sectionRef} gap={6}>
        <Card
          padding={8}
          elevation="low"
          style={{
            background:
              'linear-gradient(140deg, color-mix(in srgb, var(--color-accent) 8%, var(--color-background-card)), var(--color-background-card) 62%)',
          }}>
          <Grid columns={{minWidth: 320, repeat: 'fit'}} gap={8} align="center">
            <VStack gap={4}>
              <Eyebrow index="04">Contact</Eyebrow>
              <Heading level={2} textWrap="balance">
                Bring me the part that has to work in production.
              </Heading>
              <Text color="secondary" style={{maxWidth: '46ch'}}>
                Strategy research, model deployment, or an analytics layer your
                desk will actually use. Tell me what you are building and I will
                tell you honestly whether I can help.
              </Text>
              <VStack gap={1}>
                <Link href={links.mailto} type="large">
                  {links.email}
                </Link>
                <Text type="supporting" color="secondary">
                  {identity.location} · {identity.timezone}
                </Text>
                <Text type="code" color="secondary">
                  {credentials.sebi.label} · {credentials.sebi.number}
                </Text>
              </VStack>
            </VStack>

            <VStack gap={2} align="stretch">
              <Button
                label="Book a 20-min call"
                variant="primary"
                size="lg"
                width="100%"
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
                icon={<Icon icon={Calendar} size="sm" />}
              />
              <Button
                label="Email"
                variant="secondary"
                size="lg"
                width="100%"
                href={links.mailto}
                icon={<Icon icon={Mail} size="sm" />}
              />
              <Button
                label="Download résumé"
                variant="ghost"
                size="lg"
                width="100%"
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                icon={<Icon icon={Download} size="sm" />}
              />
              <HStack gap={2} justify="center" paddingBlockStart={2}>
                <Link href={links.github} isExternalLink type="supporting">
                  <GithubMark size={14} /> GitHub
                </Link>
                <Text type="supporting" color="secondary">
                  ·
                </Text>
                <Link href={links.linkedin} isExternalLink type="supporting">
                  LinkedIn
                </Link>
              </HStack>
            </VStack>
          </Grid>
        </Card>
      </Container>
    </VStack>
  );
}

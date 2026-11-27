import {useState} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Card} from '@astryxdesign/core/Card';
import {Badge} from '@astryxdesign/core/Badge';
import {Link} from '@astryxdesign/core/Link';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Icon} from '@astryxdesign/core/Icon';
import {ArrowUpRight} from 'lucide-react';
import type {Ref} from 'react';
import {Container, Eyebrow} from '../components/Container';
import {ProjectArt} from '../components/ProjectArt';
import {projects, projectTracks, type ProjectTrack} from '../data';

export function Projects({sectionRef}: {sectionRef?: Ref<HTMLDivElement>}) {
  const [track, setTrack] = useState<ProjectTrack>('all');
  const visible =
    track === 'all' ? projects : projects.filter(p => p.kind === track);

  return (
    <VStack style={{paddingBlock: 'var(--spacing-10)', width: '100%'}}>
      <Container sectionRef={sectionRef} gap={8}>
        <VStack gap={6}>
          <VStack gap={3}>
            <Eyebrow index="03">Selected work</Eyebrow>
            <Heading level={2} textWrap="balance">
              Systems built to trade, and the research behind them.
            </Heading>
          </VStack>
          <HStack gap={2} wrap="wrap">
            <TabList
              value={track}
              onChange={value => setTrack(value as ProjectTrack)}>
              {projectTracks.map(item => (
                <Tab key={item.value} value={item.value} label={item.label} />
              ))}
            </TabList>
          </HStack>
        </VStack>

        <Grid columns={{minWidth: 300, repeat: 'fit'}} gap={5} align="stretch">
          {visible.map(project => (
            <Card
              key={project.id}
              padding={0}
              elevation="low"
              style={{overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
              <VStack
                style={{
                  background:
                    'linear-gradient(160deg, color-mix(in srgb, var(--color-accent) 10%, var(--color-background-card)), var(--color-background-card))',
                  aspectRatio: '16 / 9',
                }}>
                <ProjectArt kind={project.kind} />
              </VStack>
              <VStack gap={3} padding={5} style={{flexGrow: 1}}>
                <HStack gap={2} align="center" wrap="wrap">
                  <Badge label={project.year} variant="neutral" />
                  <Text type="code" color="secondary">
                    {project.track}
                  </Text>
                </HStack>
                <VStack gap={2} style={{flexGrow: 1}}>
                  <Heading level={3}>{project.title}</Heading>
                  <Text color="secondary">{project.summary}</Text>
                </VStack>
                <VStack gap={3}>
                  <Text type="code" color="secondary">
                    {project.tech.join(' · ')}
                  </Text>
                  {project.href ? (
                    <Link href={project.href} isExternalLink type="label">
                      View on GitHub <Icon icon={ArrowUpRight} size="sm" />
                    </Link>
                  ) : null}
                </VStack>
              </VStack>
            </Card>
          ))}
        </Grid>

        <Text type="supporting" color="secondary">
          Earlier project write-ups, from 2017 onwards, live in the archive on{' '}
          <Link href="https://github.com/AmazingAbhi" isExternalLink type="supporting">
            GitHub
          </Link>
          .
        </Text>
      </Container>
    </VStack>
  );
}

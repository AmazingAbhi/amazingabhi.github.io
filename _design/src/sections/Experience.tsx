import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Divider} from '@astryxdesign/core/Divider';
import type {Ref} from 'react';
import {Container, Eyebrow} from '../components/Container';
import {education, roles} from '../data';

function Label({children}: {children: string}) {
  return (
    <Text
      type="code"
      size="xsm"
      color="secondary"
      style={{
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        paddingBlockEnd: 'var(--spacing-3)',
      }}>
      {children}
    </Text>
  );
}

export function Experience({sectionRef}: {sectionRef?: Ref<HTMLDivElement>}) {
  return (
    <VStack style={{background: 'var(--color-background-muted)'}}>
      <VStack style={{paddingBlock: 'var(--spacing-10)', width: '100%'}}>
        <Container sectionRef={sectionRef} gap={8}>
          <VStack gap={3}>
            <Eyebrow index="02">Experience</Eyebrow>
            <Heading level={2} textWrap="balance">
              Sixteen years of models, three of them on my own account.
            </Heading>
          </VStack>

          <VStack gap={0}>
            <Label>Work</Label>
            <Divider variant="strong" />
            {roles.map(role => (
              <VStack key={role.title + role.company} gap={0}>
                <HStack gap={6} align="start" wrap="wrap" paddingBlock={5}>
                  <Text
                    type="code"
                    color="secondary"
                    style={{minWidth: 146, flexShrink: 0}}>
                    {role.period}
                  </Text>
                  <VStack gap={1} style={{flex: '1 1 240px', minWidth: 220}}>
                    <Text weight="semibold">{role.title}</Text>
                    <Text type="supporting" color="secondary">
                      {role.company} · {role.place}
                    </Text>
                  </VStack>
                  <VStack gap={2} style={{flex: '2 1 320px', maxWidth: '58ch'}}>
                    <Text color="secondary">{role.summary}</Text>
                    {role.points?.length ? (
                      <VStack gap={1.5}>
                        {role.points.map(point => (
                          <Text
                            key={point}
                            type="supporting"
                            color="secondary">
                            — {point}
                          </Text>
                        ))}
                      </VStack>
                    ) : null}
                  </VStack>
                </HStack>
                <Divider />
              </VStack>
            ))}
          </VStack>

          <VStack gap={0}>
            <Label>Education & credentials</Label>
            <Divider variant="strong" />
            <Grid
              columns={{minWidth: 230, repeat: 'fit'}}
              gap={6}
              style={{paddingBlockStart: 'var(--spacing-5)'}}>
              {education.map(item => (
                <VStack key={item.qualification + item.school} gap={1}>
                  <Text type="code" color="secondary">
                    {item.period}
                  </Text>
                  <Text weight="semibold">{item.qualification}</Text>
                  <Text type="supporting" color="secondary">
                    {item.school}
                  </Text>
                  <Text type="supporting" color="secondary">
                    {item.detail}
                  </Text>
                </VStack>
              ))}
            </Grid>
          </VStack>
        </Container>
      </VStack>
    </VStack>
  );
}

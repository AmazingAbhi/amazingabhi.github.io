import {HStack, Stack, VStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Card} from '@astryxdesign/core/Card';
import {Icon} from '@astryxdesign/core/Icon';
import {Calendar, Mail} from 'lucide-react';
import type {Ref} from 'react';
import {credentials, identity, links} from '../data';

export function Hero({sectionRef}: {sectionRef?: Ref<HTMLDivElement>}) {
  return (
    <Stack
      style={{
        background:
          'radial-gradient(1100px 480px at 82% -12%, color-mix(in srgb, var(--color-accent) 14%, transparent), transparent 68%)',
      }}>
      <VStack
        ref={sectionRef}
        gap={8}
        style={{
          maxWidth: 1120,
          width: '100%',
          marginInline: 'auto',
          paddingInline: 'var(--spacing-5)',
          paddingBlockStart: 'var(--spacing-10)',
          paddingBlockEnd: 'var(--spacing-10)',
        }}>
        <Grid columns={{minWidth: 340, repeat: 'fit'}} gap={8} align="center">
          <VStack gap={5}>
            <HStack gap={3} align="center" wrap="wrap">
              <Badge label="Open to consulting" variant="green" />
              <Badge label="SEBI-registered adviser" variant="neutral" />
              <Text type="code" color="secondary">
                {identity.location}
              </Text>
            </HStack>

            <VStack gap={3}>
              <Heading level={1} type="display-1">
                {identity.name}
              </Heading>
              <Heading
                level={2}
                color="secondary"
                weight="medium"
                textWrap="pretty"
                style={{maxWidth: '24ch'}}>
                Systematic trading systems, volatility research and the models
                that support them.
              </Heading>
            </VStack>

            <Text type="large" color="secondary" style={{maxWidth: '46ch'}}>
              {identity.summary} Independent consultant, fifteen years in
              quantitative modelling and data science, IIT Delhi and WorldQuant
              University.
            </Text>

            <HStack gap={2} wrap="wrap">
              <Button
                label="Book a 20-min call"
                variant="primary"
                size="lg"
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
                icon={<Icon icon={Calendar} size="sm" />}
              />
              <Button
                label="Email me"
                variant="secondary"
                size="lg"
                href={links.mailto}
                icon={<Icon icon={Mail} size="sm" />}
              />
            </HStack>

            <HStack gap={4} wrap="wrap">
              {[
                'MBA · IIT Delhi',
                'MFE · WorldQuant University',
                'Quant modelling since 2010',
              ].map(item => (
                <Text key={item} type="code" color="secondary">
                  {item}
                </Text>
              ))}
            </HStack>
          </VStack>

          <Card
            padding={0}
            elevation="med"
            style={{
              overflow: 'hidden',
              aspectRatio: '7 / 8',
              border: '1px solid var(--color-border)',
              background: 'var(--color-background-card)',
              maxWidth: 400,
              width: '100%',
              marginInline: 'auto',
            }}>
            <VStack gap={0} style={{height: '100%'}}>
              <img
                src="/hero-portrait.jpg"
                alt="Abhishek Gupta"
                width={640}
                height={731}
                style={{
                  flex: 1,
                  minHeight: 0,
                  width: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 16%',
                  display: 'block',
                }}
              />
              <HStack
                gap={2}
                paddingBlock={3}
                paddingInline={3}
                justify="between"
                align="center"
                wrap="wrap"
                style={{
                  borderTop: '1px solid var(--color-border)',
                  background: 'var(--color-background-muted)',
                }}>
                <Text type="code" size="xsm" color="secondary">
                  {credentials.sebi.label}
                </Text>
                <Text type="code" size="xsm" color="accent">
                  {credentials.sebi.number}
                </Text>
              </HStack>
            </VStack>
          </Card>
        </Grid>
      </VStack>
    </Stack>
  );
}

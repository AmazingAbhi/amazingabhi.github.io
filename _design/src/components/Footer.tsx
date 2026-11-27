import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {Mail} from 'lucide-react';
import {GithubMark, LinkedinMark, MediumMark} from './BrandIcons';
import {links} from '../data';

export function Footer({onContact}: {onContact: () => void}) {
  return (
    <VStack
      gap={6}
      style={{
        maxWidth: 1120,
        width: '100%',
        marginInline: 'auto',
        paddingInline: 'var(--spacing-5)',
        paddingBlock: 'var(--spacing-10)',
      }}>
      <Divider />
      <HStack gap={4} wrap="wrap" hAlign="between" align="center">
        <VStack gap={2}>
          <Text type="code" color="secondary">
            Open to consulting and collaboration.
          </Text>
          <Text type="supporting" color="secondary">
            New Delhi, India · {new Date().getFullYear()}
          </Text>
        </VStack>
        <Button
          label="Start a conversation"
          variant="primary"
          onClick={onContact}
        />
      </HStack>
      <Divider />
      <HStack gap={4} wrap="wrap" hAlign="between" align="center">
        <Text type="supporting" color="secondary">
          © {new Date().getFullYear()} Abhishek Gupta
        </Text>
        <HStack gap={4} wrap="wrap" align="center">
          <Link href={links.github} isExternalLink type="supporting" color="secondary">
            <GithubMark size={14} /> GitHub
          </Link>
          <Link href={links.linkedin} isExternalLink type="supporting" color="secondary">
            <LinkedinMark size={14} /> LinkedIn
          </Link>
          <Link href={links.medium} isExternalLink type="supporting" color="secondary">
            <MediumMark size={14} /> Writing
          </Link>
          <Link href={links.mailto} type="supporting" color="secondary">
            <Icon icon={Mail} size="sm" /> Email
          </Link>
        </HStack>
      </HStack>
    </VStack>
  );
}

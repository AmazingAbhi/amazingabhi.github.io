import {useState} from 'react';
import {HStack, Stack, VStack} from '@astryxdesign/core/Layout';
import {TopNav} from '@astryxdesign/core/TopNav';
import {Button} from '@astryxdesign/core/Button';
import {Text} from '@astryxdesign/core/Text';
import {Divider} from '@astryxdesign/core/Divider';
import {MobileNav} from '@astryxdesign/core/MobileNav';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Icon} from '@astryxdesign/core/Icon';
import {FileText, Menu, Moon, Sun} from 'lucide-react';
import {links} from '../data';

const NAV = [
  {id: 'about', label: 'About'},
  {id: 'experience', label: 'Experience'},
  {id: 'work', label: 'Work'},
  {id: 'reviews', label: 'Reviews'},
  {id: 'contact', label: 'Contact'},
] as const;

export type SectionId = (typeof NAV)[number]['id'];

export function Nav({
  mode,
  onToggleMode,
  onNavigate,
}: {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
  onNavigate: (id: SectionId) => void;
}) {
  const isNarrow = useMediaQuery('(max-width: 860px)');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const themeToggle = (
    <Button
      isIconOnly
      variant="ghost"
      size="sm"
      label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      icon={mode === 'dark' ? <Icon icon={Sun} size="sm" /> : <Icon icon={Moon} size="sm" />}
      onClick={onToggleMode}
    />
  );

  const resumeButton = (
    <Button
      label="Résumé"
      variant="secondary"
      size="sm"
      href={links.resume}
      target="_blank"
      rel="noopener noreferrer"
      icon={<FileText size={15} />}
    />
  );

  return (
    <>
      <Stack
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          borderBottom: '1px solid var(--color-border)',
          background:
            'color-mix(in srgb, var(--color-background-body) 92%, transparent)',
          backdropFilter: 'blur(14px)',
        }}>
        <Stack
          paddingBlock={1.5}
          style={{
            maxWidth: 1120,
            marginInline: 'auto',
            width: '100%',
            paddingInline: 'var(--spacing-5)',
          }}>
          <TopNav
            heading={
              <HStack gap={2} align="center">
                <Stack
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 30,
                    height: 30,
                    borderRadius: 'var(--radius-inner)',
                    background: 'var(--color-text-primary)',
                  }}>
                  <Text
                    type="code"
                    style={{
                      color: 'var(--color-background-body)',
                      fontSize: 'var(--font-size-3xs)',
                      letterSpacing: '0.04em',
                    }}>
                    AG
                  </Text>
                </Stack>
                <Text weight="semibold">Abhishek Gupta</Text>
              </HStack>
            }
            centerContent={
              isNarrow ? undefined : (
                <HStack gap={1} align="center">
                  {NAV.map(item => (
                    <Button
                      key={item.id}
                      label={item.label}
                      variant="ghost"
                      size="sm"
                      onClick={() => onNavigate(item.id)}
                    />
                  ))}
                </HStack>
              )
            }
            endContent={
              <HStack gap={1.5} align="center">
                {themeToggle}
                {isNarrow ? (
                  <Button
                    isIconOnly
                    variant="ghost"
                    size="sm"
                    label="Open navigation"
                    icon={<Icon icon={Menu} size="sm" />}
                    onClick={() => setIsMenuOpen(true)}
                  />
                ) : (
                  resumeButton
                )}
              </HStack>
            }
          />
        </Stack>
      </Stack>

      <MobileNav
        isOpen={isMenuOpen}
        onOpenChange={setIsMenuOpen}
        header="Abhishek Gupta"
        label="Site navigation">
        <VStack gap={1} padding={4}>
          {NAV.map(item => (
            <Button
              key={item.id}
              label={item.label}
              variant="ghost"
              onClick={() => {
                setIsMenuOpen(false);
                onNavigate(item.id);
              }}
            />
          ))}
          <Divider />
          <Button
            label="Résumé"
            variant="secondary"
            href={links.resume}
            target="_blank"
            icon={<FileText size={15} />}
          />
        </VStack>
      </MobileNav>
    </>
  );
}

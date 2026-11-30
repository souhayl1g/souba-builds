import {useEffect} from 'react';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {ArrowUpRightIcon, MoonIcon, SunIcon} from '@heroicons/react/24/outline';
import {gridPaper, modeVars, PAGE_GLOW, Kicker, tapTarget, type Mode} from './ui';
import {groups, NAME_LATIN, NAME_ARABIC, TAGLINE} from './links';

const COLUMN = 560;

export default function LinksPage({mode, onToggleMode}: {mode: Mode; onToggleMode: () => void}) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${NAME_LATIN} · Links`;
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <VStack minHeight="100vh" style={{...gridPaper, ...modeVars(mode), background: PAGE_GLOW}}>
      <Layout
        content={
          <LayoutContent role="main" padding={6}>
            <VStack gap={8} hAlign="center" maxWidth={COLUMN} width="100%" style={{marginInline: 'auto', paddingBlock: 'var(--spacing-8)'}}>
              <VStack gap={4} hAlign="center">
                <Avatar src="/media/souhayl-pro-720.webp" alt={NAME_LATIN} size={144} />
                <VStack gap={1} hAlign="center">
                  <VStack hAlign="center" gap={1}>
                    <Heading level={1} type="display-3" justify="center">
                      {NAME_LATIN}
                    </Heading>
                    <VStack style={{letterSpacing: 0}}>
                      <Heading level={2} accessibilityLevel={1} type="display-3" justify="center" color="secondary">
                        {NAME_ARABIC}
                      </Heading>
                    </VStack>
                  </VStack>
                  <VStack maxWidth={420}>
                    <Text type="body" color="secondary" justify="center" textWrap="balance">
                      {TAGLINE}
                    </Text>
                  </VStack>
                </VStack>
              </VStack>

              {groups.map(group => (
                <VStack key={group.title} gap={3} width="100%">
                  <Kicker tone="plain">{group.title}</Kicker>
                  <VStack gap={3} width="100%">
                    {group.rows.map(row => (
                      <Button
                        key={row.href}
                        label={row.label}
                        href={row.href}
                        variant={row.isPrimary ? 'primary' : 'secondary'}
                        size="lg"
                        width="100%"
                        endContent={<Icon icon={ArrowUpRightIcon} size="sm" color="inherit" />}
                      />
                    ))}
                  </VStack>
                </VStack>
              ))}

              <HStack gap={4} vAlign="center" hAlign="center" wrap="wrap">
                <Link href="/" type="label" color="secondary" style={tapTarget}>
                  Souba Builds
                </Link>
                <Button
                  isIconOnly
                  variant="ghost"
                  label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  icon={<Icon icon={mode === 'dark' ? SunIcon : MoonIcon} size="sm" color="inherit" />}
                  onClick={onToggleMode}
                />
              </HStack>
            </VStack>
          </LayoutContent>
        }
      />
    </VStack>
  );
}

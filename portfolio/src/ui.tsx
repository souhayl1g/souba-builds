// Small shared pieces for the Souba look: spaced red kickers and the faint paper grid.
import type {CSSProperties, ReactNode} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';

// Night palette: mint and gold glints on navy (they match the 3D ring).
export const MINT = '#2ef2b1';
export const GOLD = '#ffd166';
export const INK = 'var(--color-accent)';

// Shared night surfaces, so App and Sections stop repeating raw hex values.
export const PAGE_GLOW = 'radial-gradient(ellipse at 50% 30%, #13204a 0%, #070b1a 60%)';
export const BAND_GRADIENT = 'linear-gradient(120deg, #241a8f, #4b3cf0 45%, #8a4dff)';

// Wide tracking on desktop, tighter on phones so kickers do not orphan a word.
export const KICKER_TRACKING = 'clamp(0.18em, 0.6vw, 0.42em)';

// Standalone links and buttons get a 44px tap area; inline prose links stay as they are.
export const tapTarget: CSSProperties = {display: 'inline-flex', alignItems: 'center', minHeight: '2.75rem'};

export const gridPaper: CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, color-mix(in srgb, white 5%, transparent) 1px, transparent 1px),' +
    'linear-gradient(to bottom, color-mix(in srgb, white 5%, transparent) 1px, transparent 1px)',
  backgroundSize: '8rem 8rem',
  backgroundPosition: 'center top',
};

export const hatch: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(135deg, color-mix(in srgb, white 7%, transparent) 0 1px, transparent 1px 0.6rem)',
};

export function Kicker({children, tone = 'red', className}: {children: ReactNode; tone?: 'red' | 'ink' | 'plain'; className?: string}) {
  return (
    <VStack
      className={className}
      style={{color: tone === 'red' ? MINT : tone === 'ink' ? GOLD : 'inherit', letterSpacing: KICKER_TRACKING, textTransform: 'uppercase'}}>
      <Text type="label" color="inherit" weight="semibold" textWrap="balance" justify="center">
        {children}
      </Text>
    </VStack>
  );
}

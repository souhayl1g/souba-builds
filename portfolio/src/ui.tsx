// Small shared pieces for the Souba look: spaced red kickers and the faint paper grid.
import type {CSSProperties, ReactNode} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';

// Night palette: mint and gold glints on navy (they match the 3D ring).
export const MINT = '#2ef2b1';
export const GOLD = '#ffd166';
export const INK = 'var(--color-accent)';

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

export function Kicker({children, tone = 'red', className}: {children: ReactNode; tone?: 'red' | 'ink'; className?: string}) {
  return (
    <VStack
      className={className}
      style={{color: tone === 'red' ? MINT : GOLD, letterSpacing: '0.42em', textTransform: 'uppercase'}}>
      <Text type="label" color="inherit" weight="semibold">
        {children}
      </Text>
    </VStack>
  );
}

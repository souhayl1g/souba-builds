import {lazy, Suspense, useRef, useSyncExternalStore} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useGSAP} from '@gsap/react';
import Lenis from 'lenis';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {TopNav} from '@astryxdesign/core/TopNav';
import {rtlStyles} from '@astryxdesign/core/utils';
import {ArrowRightIcon} from '@heroicons/react/20/solid';
import {Kicker, gridPaper, MINT, GOLD, PAGE_GLOW, HERO_INK, modeVars, tapTarget, type Mode} from './ui';
import {MoonIcon, SunIcon} from '@heroicons/react/24/outline';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Below-the-fold sections and the 3D ring load after first paint, so the hero text shows fast.
const Sections = lazy(() => import('./Sections'));
const Ring3D = lazy(() => import('./Ring3D'));

const WIDE = '(min-width: 900px)';
function useIsWide() {
  return useSyncExternalStore(
    cb => {
      const m = window.matchMedia(WIDE);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}

// Static stand-in for the ring: shown before WebGL is ready, or if it never is.
const poster = {
  position: 'absolute',
  inset: '14%',
  borderRadius: 'var(--radius-full)',
  background: `conic-gradient(from 200deg, #241a8f, #4b3cf0, #8a4dff, ${MINT}, ${GOLD}, #241a8f)`,
  WebkitMask: 'radial-gradient(circle, transparent 52%, black 53%, black 70%, transparent 71%)',
  mask: 'radial-gradient(circle, transparent 52%, black 53%, black 70%, transparent 71%)',
  opacity: 0.55,
  filter: 'blur(0.125rem)',
} as const;

const RING = 'min(40rem, 92vw)';

export default function App({mode, onToggleMode}: {mode: Mode; onToggleMode: () => void}) {
  const root = useRef<HTMLElement>(null);
  const isWide = useIsWide();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const lenis = new Lenis({anchors: true, duration: 1.05});
        lenis.on('scroll', ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const tl = gsap.timeline({defaults: {ease: 'expo.out', duration: 1.1}});
        tl.from('.nav-in', {opacity: 0, y: -12, stagger: 0.06, duration: 0.8}, 0.1)
          .from('.hero-ring', {opacity: 0, scale: 0.9, duration: 1.6}, 0)
          .from('.hero-kicker', {opacity: 0, letterSpacing: '1.4em'}, 0.35)
          .from('.hero-title', {clipPath: 'inset(0 0 100% 0)', yPercent: 30}, 0.55)
          .from('.hero-sub', {opacity: 0, y: 16, stagger: 0.08}, 0.8)
          .from('.hero-side', {opacity: 0, x: -24, stagger: 0.1}, 0.9);

        gsap.to('.hero-ring', {yPercent: 14, scale: 0.92, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
        gsap.fromTo('.progress', {scaleX: 0}, {scaleX: 1, ease: 'none', scrollTrigger: {start: 0, end: 'max', scrub: 0.3}});

        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
    },
    {scope: root},
  );

  return (
    <VStack ref={root} style={{...gridPaper, ...modeVars(mode), background: PAGE_GLOW}}>
      <VStack
        className="progress"
        aria-hidden
        style={{position: 'fixed', insetInline: 0, top: 0, height: '0.2rem', background: `linear-gradient(90deg, ${MINT}, ${GOLD})`, transformOrigin: '0 50%', zIndex: 20}}
      />
      <Layout
        header={
          <TopNav
            heading={
              <HStack className="nav-in" gap={2}>
                <Heading level={2} color="accent">S/B</Heading>
              </HStack>
            }
            endContent={
              <HStack gap={isWide ? 6 : 3} wrap="wrap" className="nav-in" style={{letterSpacing: '0.2em', textTransform: 'uppercase'}}>
                <Link href="#about" type="label" color="primary" style={tapTarget}>About</Link>
                <Link href="#work" type="label" color="primary" style={tapTarget}>Work</Link>
                <Link href="#demo" type="label" color="primary" style={tapTarget}>Demo</Link>
                <Link href="#contact" type="label" color="primary" style={tapTarget}>Contact</Link>
                <Button
                  isIconOnly
                  variant="ghost"
                  label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  icon={<Icon icon={mode === 'dark' ? SunIcon : MoonIcon} size="sm" color="inherit" />}
                  onClick={onToggleMode}
                />
              </HStack>
            }
          />
        }
        content={
          <LayoutContent role="main" padding={6}>
            <VStack gap={10} hAlign="center">
              <VStack className="hero" gap={2} hAlign="center" width="100%" style={{position: 'relative', paddingBlock: 'var(--spacing-4)'}}>
                {isWide && (
                  <>
                    <HStack className="hero-side" gap={3} vAlign="center" style={{position: 'absolute', insetInlineStart: 0, top: '42%'}} aria-hidden>
                      <Text type="label" color="primary">01</Text>
                      <VStack style={{width: '3.5rem', height: '1px', background: 'color-mix(in srgb, var(--color-text-primary) 40%, transparent)'}} />
                    </HStack>
                    <VStack className="hero-side" gap={4} hAlign="center" style={{position: 'absolute', insetInlineEnd: 0, top: '36%'}} aria-hidden>
                      <VStack style={{width: '0.375rem', aspectRatio: '1', borderRadius: 'var(--radius-full)', background: HERO_INK}} />
                      <VStack style={{width: '0.25rem', aspectRatio: '1', borderRadius: 'var(--radius-full)', background: 'color-mix(in srgb, var(--color-text-primary) 35%, transparent)'}} />
                      <VStack style={{width: '0.25rem', aspectRatio: '1', borderRadius: 'var(--radius-full)', background: 'color-mix(in srgb, var(--color-text-primary) 35%, transparent)'}} />
                      <VStack style={{width: '0.25rem', aspectRatio: '1', borderRadius: 'var(--radius-full)', background: 'color-mix(in srgb, var(--color-text-primary) 35%, transparent)'}} />
                    </VStack>
                  </>
                )}

                <VStack className="hero-ring" hAlign="center" vAlign="center" style={{position: 'relative', width: RING, aspectRatio: '1'}}>
                  <VStack aria-hidden style={poster} />
                  <Suspense fallback={null}>
                    <Ring3D />
                  </Suspense>
                </VStack>

                <VStack hAlign="center" gap={3} style={{marginTop: `calc(${RING} * -0.16)`, position: 'relative'}}>
                  <VStack className="hero-kicker" style={{color: HERO_INK, letterSpacing: isWide ? '0.7em' : '0.3em', textTransform: 'uppercase'}}>
                    <Text type="large" color="inherit">Claude Code</Text>
                  </VStack>
                  <Heading
                    level={1}
                    type="display-1"
                    justify="center"
                    className="hero-title"
                    style={{color: HERO_INK, fontSize: 'clamp(3.25rem, 9.5vw, 8rem)', lineHeight: 0.95, fontWeight: 600, letterSpacing: '-0.03em', textTransform: 'uppercase', textShadow: 'var(--hero-shadow)'}}>
                    Souba Builds
                  </Heading>
                  <VStack className="hero-sub" style={{color: HERO_INK}}>
                    <Text type="label" color="inherit">▲</Text>
                  </VStack>
                  <Kicker tone="ink" className="hero-sub">Apps&nbsp;· Automations&nbsp;· AI&nbsp;agents</Kicker>
                  <VStack className="hero-sub" maxWidth={560}>
                    <Text type="large" color="secondary" justify="center" textWrap="balance">
                      I build small systems that save real hours with Claude Code, and test them before they go live.
                    </Text>
                  </VStack>
                  <HStack gap={3} wrap="wrap" hAlign="center" className="hero-sub">
                    <Button
                      label="Discuss a custom workflow" size="lg"
                      variant="primary"
                      href="#contact"
                      endContent={<Icon icon={ArrowRightIcon} size="sm" color="inherit" xstyle={rtlStyles.mirror} />}
                    />
                    <Button label="Try the bot demo" variant="secondary" size="lg" href="#demo" />
                  </HStack>
                </VStack>
              </VStack>

              <Suspense fallback={<VStack minHeight="100vh" />}>
                <Sections />
              </Suspense>
            </VStack>
          </LayoutContent>
        }
      />
    </VStack>
  );
}

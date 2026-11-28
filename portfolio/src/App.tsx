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
import {Kicker, gridPaper, RED, INK} from './ui';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Everything below the hero loads after first paint, so the hero shows fast.
const Sections = lazy(() => import('./Sections'));

const RING = 2 * Math.PI * 236;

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

export default function App() {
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
        tl.from('.hero-arc', {strokeDashoffset: RING, duration: 1.6, ease: 'power3.inOut'})
          .from('.hero-dash', {rotate: -90, opacity: 0, transformOrigin: '50% 50%', duration: 1.4}, 0)
          .from('.hero-photo', {scale: 0.82, opacity: 0}, 0.25)
          .from('.hero-kicker', {opacity: 0, letterSpacing: '1.2em'}, 0.35)
          .from('.hero-title', {clipPath: 'inset(0 0 100% 0)', yPercent: 30}, 0.55)
          .from('.hero-sub', {opacity: 0, y: 16, stagger: 0.08}, 0.8)
          .from('.hero-side', {opacity: 0, x: -24, stagger: 0.1}, 0.9)
          .from('.nav-in', {opacity: 0, y: -12, stagger: 0.06, duration: 0.8}, 0.2);

        gsap.to('.hero-dash', {rotate: 120, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
        gsap.to('.hero-photo', {yPercent: 12, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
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
    <VStack ref={root} style={gridPaper}>
      <VStack
        className="progress"
        aria-hidden
        style={{position: 'fixed', insetInline: 0, top: 0, height: '0.2rem', background: RED, transformOrigin: '0 50%', zIndex: 20}}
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
                <Link href="#work" type="label" color="accent">Work</Link>
                <Link href="#demo" type="label" color="accent">Demo</Link>
                <Link href="#course" type="label" color="accent">Course</Link>
                <Link href="#contact" type="label" color="accent">Contact</Link>
              </HStack>
            }
          />
        }
        content={
          <LayoutContent role="main" padding={6}>
            <VStack gap={10} hAlign="center">
              <VStack className="hero" gap={4} hAlign="center" width="100%" style={{position: 'relative', paddingBlock: 'var(--spacing-6)'}}>
                {isWide && (<>
                <HStack className="hero-side" gap={2} style={{position: 'absolute', insetInlineStart: 0, top: '38%', color: RED}} aria-hidden>
                  <Text type="label" color="inherit">01</Text>
                  <Text type="label" color="inherit">———→</Text>
                </HStack>
                <VStack className="hero-side" gap={3} style={{position: 'absolute', insetInlineEnd: 0, top: '34%', color: RED}} aria-hidden>
                  <Text type="label" color="inherit">●</Text>
                  <Text type="label" color="inherit">·</Text>
                  <Text type="label" color="inherit">·</Text>
                  <Text type="label" color="inherit">·</Text>
                </VStack>
                </>)}

                <Kicker className="hero-kicker">Claude Code · بالدارجة</Kicker>

                <VStack hAlign="center" vAlign="center" style={{position: 'relative', width: 'min(30rem, 78vw)', aspectRatio: '1'}}>
                  <svg viewBox="0 0 500 500" width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}} aria-hidden>
                    <circle className="hero-dash" cx="250" cy="250" r="248" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 7" />
                    <circle
                      className="hero-arc"
                      cx="250"
                      cy="250"
                      r="236"
                      fill="none"
                      stroke={RED}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray={RING}
                      strokeDashoffset={RING * 0.42}
                      transform="rotate(160 250 250)"
                    />
                  </svg>
                  <img
                    className="hero-photo"
                    src="/media/souhayl-720.webp"
                    srcSet="/media/souhayl-720.webp 720w, /media/souhayl-1080.webp 1080w"
                    sizes="(max-width: 640px) 70vw, 26rem"
                    width={720}
                    height={720}
                    fetchPriority="high"
                    alt="Souhayl Guenichi, smiling"
                    style={{width: '86%', height: '86%', borderRadius: 'var(--radius-full)', objectFit: 'cover'}}
                  />
                </VStack>

                <VStack hAlign="center" gap={3} style={{marginTop: 'calc(var(--spacing-10) * -1)', position: 'relative'}}>
                  <Heading level={1} type="display-1" color="accent" justify="center" className="hero-title" style={{fontSize: 'clamp(3.25rem, 9vw, 7.5rem)', lineHeight: 0.95, fontWeight: 400}}>
                    Souba Builds
                  </Heading>
                  <VStack className="hero-sub" style={{color: RED}}>
                    <Text type="label" color="inherit">✦</Text>
                  </VStack>
                  <Kicker tone="ink" className="hero-sub">Apps · Automations · AI agents</Kicker>
                  <VStack className="hero-sub" maxWidth={560}>
                    <Text type="large" color="secondary" justify="center" textWrap="balance">
                      I’m Souhayl, a Tunisian engineer. I build small systems that save real hours with Claude Code, test them
                      before they go live, and teach every build in Darija.
                    </Text>
                  </VStack>
                  <HStack gap={3} wrap="wrap" hAlign="center" className="hero-sub">
                    <Button
                      label="Discuss a custom workflow"
                      variant="primary"
                      href="#contact"
                      endContent={<Icon icon={ArrowRightIcon} size="sm" color="inherit" xstyle={rtlStyles.mirror} />}
                    />
                    <Button label="Try the bot demo" variant="secondary" href="#demo" />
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

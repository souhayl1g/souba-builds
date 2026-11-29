import {useMemo, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useGSAP} from '@gsap/react';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Section} from '@astryxdesign/core/Section';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';
import {Badge} from '@astryxdesign/core/Badge';
import {Link} from '@astryxdesign/core/Link';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Table, pixel} from '@astryxdesign/core/Table';
import {Divider} from '@astryxdesign/core/Divider';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';
import {runRule, ENABLED_REEL, type DemoRow} from './demo';
import {Kicker, hatch, MINT, INK, BAND_GRADIENT, tapTarget} from './ui';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INSTAGRAM_HANDLE = 'souba.builds';
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
const DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
const GITHUB_URL = 'https://github.com/souhayl1g/souba-builds';
const EDITING_URL = 'https://souedits.vercel.app';
const PAGE = 1120;

const outcomeVariant: Record<DemoRow['outcome'], 'success' | 'neutral' | 'warning'> = {
  Draft: 'success',
  Duplicate: 'neutral',
  'Skip keyword': 'warning',
  'Skip reel': 'warning',
};

const services = [
  {n: '01', title: 'Automations', tag: 'Fixed rule', body: 'Same trigger, same response, every time. Comment-to-DM replies, form-to-sheet, lead routing. Cheap to run, easy to test.'},
  {n: '02', title: 'Apps', tag: 'Small tools', body: 'Internal tools and simple web apps for one job: a brief builder, a booking page, a dashboard your team actually opens.'},
  {n: '03', title: 'AI agents', tag: 'Model decides', body: 'Only when a model must choose. I document its tools, its choices, when it stops and hands off, and the tests it passes.'},
];

const lessons = [
  {n: '01', title: 'Give Claude your project’s context', status: 'Draft'},
  {n: '02', title: 'Ship a small app and test an edge case', status: 'Draft'},
  {n: '03', title: 'Route a comment and handle a duplicate', status: 'Built'},
  {n: '04', title: 'An agent that chooses a tool and stops when unsure', status: 'Draft'},
];

const rules = [
  {rule: 'Trigger', setting: 'Comment or message event from Meta’s webhook, checked by HMAC signature'},
  {rule: 'Which posts', setting: 'Only posts the owner adds to an allowlist. Empty list = off everywhere'},
  {rule: 'Which comments', setting: '* (any top-level comment) live; keyword filter such as FLOW in the teaching copy'},
  {rule: 'Welcome DM', setting: 'Once per conversation, then a human replies'},
  {rule: 'Safety', setting: 'Ignores own comments, thread replies, echoes; always returns 200 so Meta never double-sends'},
];

function SectionHead({kicker, title, id}: {kicker: string; title: string; id: string}) {
  return (
    <VStack gap={2} className="reveal">
      <Kicker>{kicker}</Kicker>
      <Heading level={2} type="display-2" color="accent" id={id} style={{fontWeight: 600, letterSpacing: '-0.02em'}}>
        {title}
      </Heading>
    </VStack>
  );
}

function BotDemo() {
  const [keyword, setKeyword] = useState('FLOW');
  const rows = useMemo(() => runRule(keyword), [keyword]);
  const drafts = rows.filter(r => r.outcome === 'Draft').length;

  return (
    <Card padding={6}>
      <VStack gap={4}>
        <HStack gap={2}>
          <Badge label="Local demo" variant="info" />
          <Badge label="No messages sent" variant="neutral" />
        </HStack>
        <Text type="body" color="secondary">
          Four fictional comments, one enabled Reel ({ENABLED_REEL}). Change the rule and watch which comments get a reply
          draft. Type * to answer any comment, the way the live bot runs.
        </Text>
        <HStack gap={2} vAlign="end" wrap="wrap">
          <TextInput label="Comment rule (keyword or *)" value={keyword} onChange={value => setKeyword(value)} width={260} />
          <Button label="FLOW" variant="secondary" onClick={() => setKeyword('FLOW')} />
          <Button label="*" variant="secondary" onClick={() => setKeyword('*')} />
        </HStack>
        <Table
          data={rows}
          idKey="row"
          density="compact"
          columns={[
            {key: 'id', header: 'Comment'},
            {key: 'reel', header: 'Reel'},
            {key: 'text', header: 'Text', renderCell: r => <Text type="code">{JSON.stringify(r.text)}</Text>},
            {key: 'outcome', header: 'Result', renderCell: r => <Badge label={r.outcome} variant={outcomeVariant[r.outcome]} />},
            {key: 'detail', header: 'Why'},
          ]}
        />
        <Text type="code">{`Drafts prepared: ${drafts}. Messages sent: 0.`}</Text>
      </VStack>
    </Card>
  );
}

export default function Sections() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => {
          gsap.from(el, {y: 56, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: {trigger: el, start: 'top 88%'}});
        });
        gsap.utils.toArray<HTMLElement>('.stagger').forEach(group => {
          gsap.from(group.querySelectorAll('.stagger-item'), {
            y: 64,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {trigger: group, start: 'top 85%'},
          });
        });
        gsap.from('.frame-offset', {x: 0, y: 0, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: {trigger: '.frame-offset', start: 'top 85%'}});
        gsap.from('.band-title', {clipPath: 'inset(0 0 100% 0)', yPercent: 25, duration: 1.1, ease: 'expo.out', scrollTrigger: {trigger: '.band-title', start: 'top 90%'}});
        ScrollTrigger.refresh();
      });
    },
    {scope: root},
  );

  return (
    <VStack ref={root} gap={10} width="100%" hAlign="center">
      <Section maxWidth={PAGE} width="100%" padding={6} variant="transparent">
        <Grid columns={{minWidth: 300}} gap={8} align="center">
          <VStack hAlign="center" className="reveal">
            <VStack hAlign="center" vAlign="center" style={{position: 'relative', width: 'min(22rem, 70vw)', aspectRatio: '1', borderRadius: 'var(--radius-full)', border: `1px solid ${MINT}`, padding: 'var(--spacing-3)'}}>
              <img
                src="/media/souhayl-pro-720.webp"
                width={720}
                height={720}
                loading="lazy"
                alt="Souhayl Guenichi, smiling"
                style={{width: '100%', height: '100%', borderRadius: 'var(--radius-full)', objectFit: 'cover'}}
              />
            </VStack>
          </VStack>
          <VStack gap={4} className="reveal">
            <Kicker>About</Kicker>
            <Heading level={2} type="display-2" color="accent" id="about" style={{fontWeight: 600, letterSpacing: '-0.02em'}}>
              Hi, I’m Souhayl
            </Heading>
            <Text type="large" color="secondary">
              A Tunisian engineer who builds with Claude Code every day. I make small apps, automations and agents for
              creators and businesses, test them before they touch a real customer, and share every step on Instagram.
            </Text>
          </VStack>
        </Grid>
      </Section>

      <Section maxWidth={PAGE} width="100%" padding={6} variant="transparent">
        <VStack gap={6}>
          <SectionHead kicker="What I build" title="Three kinds of builds" id="services" />
          <Grid columns={{minWidth: 260}} gap={4} className="stagger">
            {services.map(s => (
              <VStack key={s.n} className="stagger-item">
                <Card padding={6} elevation="low">
                  <VStack gap={3} hAlign="center">
                    <VStack hAlign="center" vAlign="center" style={{width: '4.5rem', aspectRatio: '1', borderRadius: 'var(--radius-full)', border: `1px solid ${MINT}`, color: MINT}}>
                      <Text type="label" color="inherit">{s.n}</Text>
                    </VStack>
                    <Kicker>{s.title}</Kicker>
                    <Badge label={s.tag} variant="neutral" />
                    <Text type="body" color="secondary" justify="center">{s.body}</Text>
                  </VStack>
                </Card>
              </VStack>
            ))}
          </Grid>
        </VStack>
      </Section>

      <Section maxWidth={PAGE} width="100%" padding={6} variant="transparent">
        <VStack gap={6}>
          <SectionHead kicker="Case study · 01" title="Comment → DM, on autopilot" id="work" />
          <Grid columns={{minWidth: 320}} gap={8} align="center">
            <VStack style={{position: 'relative'}} className="reveal">
              <VStack
                className="frame-offset"
                aria-hidden
                style={{position: 'absolute', inset: 0, transform: 'translate(1.25rem, 1.25rem)', border: `1px solid ${MINT}`}}
              />
              <VStack gap={2} padding={6} style={{...hatch, position: 'relative', background: 'var(--color-background-surface)', border: `1px solid ${INK}`}}>
                <Text type="code">{'$ node execution/comment-to-dm/preview.mjs'}</Text>
                <Text type="code">{'PREVIEW       example-01 | Here is your guide'}</Text>
                <Text type="code">{'DUPLICATE     example-01 | draft already prepared'}</Text>
                <Text type="code">{'SKIP KEYWORD  example-02 | workflow'}</Text>
                <Text type="code">{'SKIP REEL     example-03 | another-reel'}</Text>
                <Text type="code">{'Drafts prepared: 1. Messages sent: 0.'}</Text>
              </VStack>
            </VStack>
            <VStack gap={4} className="reveal">
              <Text type="body" color="secondary">
                A creator posts “comment and I’ll send you the details”. Replying by hand is slow and gets forgotten at night;
                a blanket bot answers where nobody asked. So I built a small webhook service (Node.js, zero dependencies, free
                hosting tier) on Meta’s official Instagram API. On posts the owner switches on, it posts a public reply and sends
                one private reply. New DMs get one welcome message, then a person takes over.
              </Text>
              <HStack gap={2} wrap="wrap">
                <Badge label="9 / 9 automated tests pass" variant="success" />
                <Badge label="Meta App Review pending" variant="warning" />
              </HStack>
              <Text type="supporting" color="secondary">
                Verified locally only. Live delivery numbers are not measured yet: until App Review, Meta only delivers events
                from accounts with a role on the app.
              </Text>
            </VStack>
          </Grid>
          <VStack className="reveal">
            <Table
              data={rules}
              idKey="rule"
              density="compact"
              columns={[
                {key: 'rule', header: 'Rule', width: pixel(160)},
                {key: 'setting', header: 'Setting'},
              ]}
            />
          </VStack>
        </VStack>
      </Section>

      <Section maxWidth={PAGE} width="100%" padding={6} variant="transparent">
        <VStack gap={6}>
          <SectionHead kicker="Live in your browser" title="Try the rule yourself" id="demo" />
          <VStack className="reveal">
            <BotDemo />
          </VStack>
          <VStack className="reveal">
            <Text type="supporting" color="secondary">
              Same logic as <Text type="code">execution/comment-to-dm/preview.mjs</Text> in the{' '}
              <Link href={GITHUB_URL} isExternalLink>public repo</Link>. Run it with Node 20:{' '}
              <Text type="code">node execution/comment-to-dm/preview.mjs</Text>
            </Text>
          </VStack>
        </VStack>
      </Section>

      <Section maxWidth={PAGE} width="100%" padding={6} variant="transparent">
        <VStack gap={6}>
          <SectionHead kicker="Course" title="Claude Code Foundations" id="course" />
          <VStack className="reveal" maxWidth={640}>
            <Text type="body" color="secondary">
              Four practical lessons, with exact commands on screen. Each one ends with something you can run and check.
            </Text>
          </VStack>
          <Grid columns={{minWidth: 220}} gap={4} className="stagger">
            {lessons.map(l => (
              <VStack key={l.n} className="stagger-item">
                <Card padding={5}>
                  <VStack gap={3}>
                    <Heading level={3} type="display-3" color="accent" style={{fontWeight: 600, letterSpacing: '-0.02em'}}>{l.n}</Heading>
                    <Text type="body">{l.title}</Text>
                    <HStack>
                      <Badge label={l.status} variant={l.status === 'Built' ? 'success' : 'neutral'} />
                    </HStack>
                  </VStack>
                </Card>
              </VStack>
            ))}
          </Grid>
        </VStack>
      </Section>

      {/* The band is always indigo, so its buttons keep the dark-mode tokens in both themes. */}
      <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <VStack width="100%" hAlign="center" gap={5} padding={10} style={{background: BAND_GRADIENT, color: 'white'}}>
        <Kicker tone="plain">Let’s build yours</Kicker>
        <Heading level={2} type="display-1" color="inherit" justify="center" id="contact" className="band-title" style={{fontWeight: 700, letterSpacing: '-0.03em', fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', lineHeight: 1}}>
          Discuss a custom workflow
        </Heading>
        <VStack maxWidth={620}>
          <Text type="large" color="inherit" justify="center" textWrap="balance">
            Send me a DM with three things: what you do by hand today, how often you repeat it, and where it happens
            (Instagram, WhatsApp, Excel…). I reply within 24 hours.
          </Text>
        </VStack>
        <HStack gap={3} wrap="wrap" hAlign="center">
          <Button label="DM @souba.builds" variant="primary" size="lg" href={DM_URL} />
          <Button label="Follow the builds" variant="secondary" size="lg" href={INSTAGRAM_URL} />
        </HStack>
      </VStack>
      </Theme>

      <VStack gap={3} hAlign="center" width="100%">
        <Divider />
        <HStack gap={6} wrap="wrap" hAlign="center" style={{letterSpacing: '0.2em', textTransform: 'uppercase'}}>
          <Link href={EDITING_URL} isExternalLink type="label" style={tapTarget}>Video editing / UGC</Link>
          <Link href={GITHUB_URL} isExternalLink type="label" style={tapTarget}>GitHub</Link>
          <Link href={INSTAGRAM_URL} isExternalLink type="label" style={tapTarget}>Instagram</Link>
        </HStack>
        <Text type="supporting" color="secondary">© 2026 Souba Builds · Tunis</Text>
      </VStack>
    </VStack>
  );
}

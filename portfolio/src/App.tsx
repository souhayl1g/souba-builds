import {useMemo, useState} from 'react';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Section} from '@astryxdesign/core/Section';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';
import {Badge} from '@astryxdesign/core/Badge';
import {Link} from '@astryxdesign/core/Link';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Table, pixel} from '@astryxdesign/core/Table';
import {Divider} from '@astryxdesign/core/Divider';
import {TopNav} from '@astryxdesign/core/TopNav';
import {rtlStyles} from '@astryxdesign/core/utils';
import {ArrowRightIcon} from '@heroicons/react/20/solid';
import {runRule, ENABLED_REEL, type DemoRow} from './demo';

const INSTAGRAM_HANDLE = 'souba.builds';
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
const DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
const GITHUB_URL = 'https://github.com/souhayl1g/souba-builds';
const EDITING_URL = 'https://souedits.vercel.app';

const PAGE_WIDTH = 1080;


const outcomeVariant: Record<DemoRow['outcome'], 'success' | 'neutral' | 'warning'> = {
  Draft: 'success',
  Duplicate: 'neutral',
  'Skip keyword': 'warning',
  'Skip reel': 'warning',
};

const services = [
  {
    title: 'Automations',
    badge: 'Fixed rule',
    body: 'Same trigger, same response, every time. Comment-to-DM replies, form-to-sheet, lead routing. Cheap to run, easy to test.',
  },
  {
    title: 'Apps',
    badge: 'Small tools',
    body: 'Internal tools and simple web apps for one job: a brief builder, a booking page, a dashboard your team actually opens.',
  },
  {
    title: 'AI agents',
    badge: 'Model decides',
    body: 'Only when a model must choose. I document its tools, its choices, when it stops and hands off, and the tests it passes.',
  },
];

const lessons = [
  {n: '1', title: 'Give Claude your project’s context', status: 'Draft'},
  {n: '2', title: 'Ship a small app and test an edge case', status: 'Draft'},
  {n: '3', title: 'Route a comment and handle a duplicate', status: 'Built'},
  {n: '4', title: 'An agent that chooses a tool and stops when unsure', status: 'Draft'},
];

const rules = [
  {rule: 'Trigger', setting: 'Comment or message event from Meta’s webhook, checked by HMAC signature'},
  {rule: 'Which posts', setting: 'Only posts the owner adds to an allowlist. Empty list = off everywhere'},
  {rule: 'Which comments', setting: '* (any top-level comment) live; keyword filter such as FLOW in the teaching copy'},
  {rule: 'Welcome DM', setting: 'Once per conversation, then a human replies'},
  {rule: 'Safety', setting: 'Ignores own comments, thread replies, echoes; always returns 200 so Meta never double-sends'},
];

function BotDemo() {
  const [keyword, setKeyword] = useState('FLOW');
  const rows = useMemo(() => runRule(keyword), [keyword]);
  const drafts = rows.filter(r => r.outcome === 'Draft').length;

  return (
    <Card padding={6}>
      <VStack gap={4}>
        <HStack gap={2}>
          <Badge label="Local demo · تجربة محلّية" variant="info" />
          <Badge label="No messages sent" variant="neutral" />
        </HStack>
        <Text type="body" color="secondary">
          Four fictional comments, one enabled Reel ({ENABLED_REEL}). Change the rule and watch
          which comments get a reply draft. Type * to answer any comment, the way the live bot runs.
        </Text>
        <HStack gap={2}>
          <TextInput
            label="Comment rule (keyword or *)"
            value={keyword}
            onChange={value => setKeyword(value)}
            width={260}
          />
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

export default function App() {
  return (
    <Layout
      header={
        <TopNav
          heading={<Heading level={2}>Souba Builds</Heading>}
          endContent={
            <HStack gap={4}>
              <Link href="#work">Work</Link>
              <Link href="#demo">Demo</Link>
              <Link href="#course">Course</Link>
              <Link href="#contact">Contact</Link>
            </HStack>
          }
        />
      }
      content={
        <LayoutContent role="main" padding={6}>
          <VStack gap={10} hAlign="center">
            <VStack gap={6} hAlign="center">
              <VStack gap={3} hAlign="center">
                <Badge label="Claude Code بالدارجة 🇹🇳" variant="neutral" />
                <Heading level={1} type="display-2" justify="center" textWrap="balance">
                  I build apps, automations and AI agents with Claude Code
                </Heading>
                <Text type="large" color="secondary" justify="center" textWrap="balance">
                  I’m Souhayl, a Tunisian engineer. I build small systems that save real hours, test them before
                  they go live, and teach every build in Darija.
                </Text>
              </VStack>
              <HStack gap={3}>
                <Button
                  label="Discuss a custom workflow"
                  variant="primary"
                  href="#contact"
                  endContent={<Icon icon={ArrowRightIcon} size="sm" color="inherit" xstyle={rtlStyles.mirror} />}
                />
                <Button label="Try the bot demo" variant="secondary" href="#demo" />
              </HStack>
            </VStack>

            <Section maxWidth={PAGE_WIDTH} padding={6} width="100%">
              <VStack gap={4}>
                <Heading level={2} type="display-3">What I build</Heading>
                <Grid columns={{minWidth: 260}} gap={4}>
                  {services.map(s => (
                    <Card key={s.title} padding={5}>
                      <VStack gap={2}>
                        <HStack gap={2}>
                          <Heading level={3}>{s.title}</Heading>
                          <Badge label={s.badge} variant="neutral" />
                        </HStack>
                        <Text type="body" color="secondary">{s.body}</Text>
                      </VStack>
                    </Card>
                  ))}
                </Grid>
              </VStack>
            </Section>

            <Section maxWidth={PAGE_WIDTH} padding={6} width="100%">
              <VStack gap={4}>
                <Heading level={2} type="display-3" id="work">Case study · Instagram comment-to-DM bot</Heading>
                <Text type="body" color="secondary">
                  A creator posts “comment and I’ll send you the details”. Replying by hand is slow and gets
                  forgotten at night; a blanket bot answers where nobody asked. So I built a small webhook service
                  (Node.js, zero dependencies, free hosting tier) on Meta’s official Instagram API. On posts the
                  owner switches on, it posts a public reply and sends one private reply. New DMs get one welcome
                  message, then a person takes over.
                </Text>
                <Table
                  data={rules}
                  idKey="rule"
                  density="compact"
                  columns={[
                    {key: 'rule', header: 'Rule', width: pixel(160)},
                    {key: 'setting', header: 'Setting'},
                  ]}
                />
                <HStack gap={2}>
                  <Badge label="9 / 9 automated tests pass" variant="success" />
                  <Badge label="Meta App Review pending" variant="warning" />
                </HStack>
                <Text type="supporting" color="secondary">
                  Verified locally only. Live delivery numbers are not measured yet: until App Review, Meta only
                  delivers events from accounts with a role on the app.
                </Text>
              </VStack>
            </Section>

            <Section maxWidth={PAGE_WIDTH} padding={6} width="100%">
              <VStack gap={4}>
                <Heading level={2} type="display-3" id="demo">Try the rule yourself</Heading>
                <BotDemo />
                <Text type="supporting" color="secondary">
                  Same logic as <Text type="code">execution/comment-to-dm/preview.mjs</Text> in the{' '}
                  <Link href={GITHUB_URL} isExternalLink>public repo</Link>. Run it with Node 20:{' '}
                  <Text type="code">node execution/comment-to-dm/preview.mjs</Text>
                </Text>
              </VStack>
            </Section>

            <Section maxWidth={PAGE_WIDTH} padding={6} width="100%">
              <VStack gap={4}>
                <Heading level={2} type="display-3" id="course">Course · Claude Code Foundations</Heading>
                <Text type="body" color="secondary">
                  Four practical lessons, taught in Darija with exact commands on screen. Each one ends with
                  something you can run and check.
                </Text>
                <Table
                  data={lessons}
                  idKey="n"
                  density="compact"
                  columns={[
                    {key: 'n', header: 'Lesson', width: pixel(90)},
                    {key: 'title', header: 'Topic'},
                    {
                      key: 'status',
                      header: 'Status',
                      width: pixel(120),
                      renderCell: l => <Badge label={l.status} variant={l.status === 'Built' ? 'success' : 'neutral'} />,
                    },
                  ]}
                />
              </VStack>
            </Section>

            <Section maxWidth={PAGE_WIDTH} padding={6} variant="muted" width="100%">
              <VStack gap={4} hAlign="center">
                <Heading level={2} type="display-3" justify="center" id="contact">Discuss a custom workflow</Heading>
                <Text type="body" color="secondary" justify="center" textWrap="balance">
                  Send me a DM with three things: what you do by hand today, how often you repeat it, and where it
                  happens (Instagram, WhatsApp, Excel…). I reply within 24 hours.
                </Text>
                <HStack gap={3}>
                  <Button label="DM @souba.builds" variant="primary" href={DM_URL} />
                  <Button label="Follow the builds" variant="secondary" href={INSTAGRAM_URL} />
                </HStack>
              </VStack>
            </Section>

            <VStack gap={3} hAlign="center">
              <Divider />
              <HStack gap={4}>
                <Link href={EDITING_URL} isExternalLink>Video editing / UGC</Link>
                <Link href={GITHUB_URL} isExternalLink>GitHub</Link>
                <Link href={INSTAGRAM_URL} isExternalLink>Instagram</Link>
              </HStack>
              <Text type="supporting" color="secondary">© 2026 Souba Builds</Text>
            </VStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}

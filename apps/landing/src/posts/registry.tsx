import type { ComponentType } from 'react';
import { HrBody } from './hr';
import { LlmSchedulingBody, LlmSchedulingFigure } from './llm-scheduling';
import { DeepStoreCompareBody, DeepStoreCompareFigure } from './deep-store-compare';
import { OneNightBody, OneNightFigure } from './one-night';
import { FlinkAlertsBody, FlinkAlertsFigure } from './flink-alerts';
import { EquipmentCheckBody, EquipmentCheckFigure } from './equipment-check';
import { ClickHouseHistoryBody, ClickHouseHistoryFigure } from './clickhouse-history';
import { FlowcoBody, FlowcoFigure } from './flowco';
import { OurNodeDesignBody, OurNodeDesignFigure } from './our-node-design';
import { NodeTestedBody, NodeTestedFigure } from './node-tested';
import { NodeAskLessBody, NodeAskLessFigure } from './node-ask-less';
import { HarnessWeakModelBody, HarnessWeakModelFigure } from './harness-weak-model';
import { SemanticFilterOnALiveStreamBody, SemanticFilterOnALiveStreamFigure } from './semantic-filter-on-a-live-stream';
import { SemanticOperatorsBody, SemanticOperatorsFigure } from './semantic-operators';
import { SqlOverLiveReadingsBody, SqlOverLiveReadingsFigure } from './sql-over-live-readings';
import { WriteTheRuleOnceBody, WriteTheRuleOnceFigure } from './write-the-rule-once';
import { SealedNetworkBody } from './sealed-network';
import { AirGapBody } from './air-gap';
import { AnsweringBody } from './answering';
import { OpenSourceBody } from './open-source';
import { BoxStackArt } from '../components/post-art';
import type { AreaId } from './taxonomy';

// One entry per blog post. Display order comes from `date` (see taxonomy.ts).
export type PostMeta = {
  slug: string;
  title: string;
  summary: string;
  Body: ComponentType;
  // Library metadata (see taxonomy.ts)
  area: AreaId;
  series: string;
  date: string; // ISO yyyy-mm-dd
  // Chapter number inside the series, for posts published on the same date (else they go by slug)
  part?: number;
  readingMinutes: number;
  author: string;
  video?: { src: string; poster: string };
  // A real figure from inside the post, shown in the blog's "Latest" slot
  Figure?: ComponentType;
};

export const POSTS: PostMeta[] = [
  {
    slug: 'agent-harness-weak-model',
    area: 'engineering',
    series: 'agents',
    part: 1,
    date: '2026-12-11',
    readingMinutes: 11,
    author: 'Dudaji AI team',
    title: 'Does a good harness make a weak model good? Four agent harnesses on a 7B model, nine rounds',
    summary:
      'A fab data agent from open source, run in opencode, pi, Claude Code and a 150-line loop with the same tools, prompt and skills on qwen2.5 7B. Checks in the harness fixed what they could see (wrong-language answers 13 to 0 in one run) but moved scores by 1 to 2 of 60. Reshaping the tools lifted most harnesses at once: apps 2 to 13 of 16, copying an app 10 to 21 of 24. One run moves by up to 4 of 20.',
    Body: HarnessWeakModelBody,
    Figure: HarnessWeakModelFigure,
    video: { src: '/blog/agents/fab-agent-demo.mp4', poster: '/blog/agents/fab-agent-demo-poster.jpg' },
  },
  {
    slug: 'node-ask-the-model-less',
    area: 'engineering',
    series: 'semantic-data',
    part: 8,
    date: '2026-11-23',
    readingMinutes: 7,
    author: 'Dudaji AI team',
    title: 'Ask the model one question: a semantic filter at F1 1.000, a database as a node source, and a self-test',
    summary:
      "The semantic filter misjudged notes inside right SQL. A rule now settles the part and the action, and the model answers one fixed question per note: F1 from about 0.8 to 1.000 on 400 held-out notes, with 9x fewer calls. Plus charts the user can edit, limits streamed from PostgreSQL by Debezium in 267 ms, and a self-test on eight written tasks.",
    Body: NodeAskLessBody,
    Figure: NodeAskLessFigure,
  },
  {
    slug: 'node-tested-rule-checks-feldera',
    area: 'engineering',
    series: 'semantic-data',
    part: 7,
    date: '2026-11-23',
    readingMinutes: 8,
    author: 'Dudaji AI team',
    title: "Our node on a larger test: 84 intents, rule checks on the model's SQL, and a live mode on Feldera",
    summary:
      "Part 6's model score did not hold on 84 intents and four tables. Facts in the prompt helped; four rule checks on the model's SQL, tested on intents written before them, took a 7B model from 54 to 60 right of 84 and never turned a right answer wrong. Live mode on Feldera is 1.5x faster with a day of history — after we found our own slowest step.",
    Body: NodeTestedBody,
    Figure: NodeTestedFigure,
  },
  {
    slug: 'clickhouse-sensor-history-213-mib',
    area: 'engineering',
    series: 'realtime-data',
    date: '2026-11-20',
    readingMinutes: 9,
    author: 'Dudaji AI team',
    title: "93 million readings in 213 MiB: storing a fab's sensor history in ClickHouse",
    summary:
      'Measured one change at a time: two column codecs made the table 3.6 times smaller, the sort key decides what a query can skip, a 0.3 MB skip index finds a lot 90 times faster than a scan in the lab (7 times on the de-duplicating store), and the roll-ups that worked in the lab would have double-counted on the real table, so Flink computes them.',
    Body: ClickHouseHistoryBody,
    Figure: ClickHouseHistoryFigure,
  },
  {
    slug: 'equipment-check-before-a-lot',
    area: 'engineering',
    series: 'realtime-data',
    date: '2026-11-20',
    readingMinutes: 9,
    author: 'Dudaji AI team',
    title: 'Holding a lot before the pump fails: three versions of an equipment check',
    summary:
      'A Flink check that holds a lot before a chamber\'s pump reaches its alarm. The textbook join silently withheld its most important answer; a 5-minute trend would raise 87 false alarms per chamber-day on simulated wandering sensors, a significance test and the chamber\'s own band brought that to 0.016; a pump swap needed a third version.',
    Body: EquipmentCheckBody,
    Figure: EquipmentCheckFigure,
  },
  {
    slug: 'flowco-one-node-many-levels',
    area: 'engineering',
    series: 'semantic-data',
    part: 1,
    date: '2026-11-20',
    readingMinutes: 8,
    author: 'Dudaji AI team',
    title: "One node, many levels: what Flowco teaches about keeping an LLM's work in sync",
    summary:
      'A data step you can read as a sentence, a contract or code, and edit in any of them. Flowco is the closest working system; we read its paper and code. Going down is engineered — one node and one level per LLM call, a cache, regeneration from a diff. Going up is left to a chat agent.',
    Body: FlowcoBody,
    Figure: FlowcoFigure,
  },
  {
    slug: 'our-node-design-built',
    area: 'engineering',
    series: 'semantic-data',
    part: 6,
    date: '2026-11-20',
    readingMinutes: 8,
    author: 'Dudaji AI team',
    title: 'Our node design, built: one data step as intent, code, schema, table and chart',
    summary:
      'The five posts\' answers in one working demo: a node you can read and edit as words, SQL, schema, table or chart, on a graph that updates itself in batch or live. The model writes SQL from words and judges free text; a parser, an engine and rules do the rest in milliseconds. Giving a 7B model the data\'s own values (and one prompt rule) took it from 2 to 8 of 10 intents.',
    Body: OurNodeDesignBody,
    Figure: OurNodeDesignFigure,
    video: { src: '/blog/semantic-data/node-demo.mp4', poster: '/blog/semantic-data/node-demo-poster.jpg' },
  },
  {
    slug: 'semantic-filter-on-a-live-stream',
    area: 'engineering',
    series: 'semantic-data',
    part: 5,
    date: '2026-11-20',
    readingMinutes: 8,
    author: 'Dudaji AI team',
    title: 'A semantic filter on a live stream: when notes arrive faster than the model can read',
    summary:
      'Maintenance notes sent to a local 7B model at 3 to 40 per second. Reading every note it handled about 5 a second; above that the wait grew with every note, to 37 s at p95. Letting a rule answer "which part?" first sent 63 % fewer notes to the model and did more than parallel requests (20–30 %) or batching (lost accuracy).',
    Body: SemanticFilterOnALiveStreamBody,
    Figure: SemanticFilterOnALiveStreamFigure,
  },
  {
    slug: 'semantic-operators-rule-or-model',
    area: 'engineering',
    series: 'semantic-data',
    part: 2,
    date: '2026-11-20',
    readingMinutes: 8,
    author: 'Dudaji AI team',
    title: 'A keyword rule or a language model? Semantic operators on 200 maintenance notes',
    summary:
      'We ran LOTUS with local models on synthetic maintenance notes, against a keyword rule. The rule was perfect on its own words and found none of the pump problems on new ones; qwen2.5 7B reached F1 0.911. Letting the rule pick the part and asking the model only about the symptom gave 1.000 with 74 model calls instead of 200.',
    Body: SemanticOperatorsBody,
    Figure: SemanticOperatorsFigure,
  },
  {
    slug: 'write-the-rule-once',
    area: 'engineering',
    series: 'semantic-data',
    part: 3,
    date: '2026-11-20',
    readingMinutes: 9,
    author: 'Dudaji AI team',
    title: "Can the model write the rule once? Compiled semantic operators, and a query's schema without a model",
    summary:
      'Local models wrote 42 functions to replace per-row model calls. For "was a part replaced?" a third were perfect; for "does the note report a pump problem?" the score swung from 0 to 0.93 with the examples shown, and symptom functions learned only the words they were given. For the schema of a SQL query, SQLGlot got 10 of 12 right in under 0.2 s, the models 8 and 5.',
    Body: WriteTheRuleOnceBody,
    Figure: WriteTheRuleOnceFigure,
  },
  {
    slug: 'z-sets-batch-and-live-sql',
    area: 'engineering',
    series: 'semantic-data',
    part: 4,
    date: '2026-11-20',
    readingMinutes: 9,
    author: 'Dudaji AI team',
    title: 'One SQL program, batch and live: what incremental view maintenance costs and what it changes',
    summary:
      'Three views, written once, rerun from scratch after every minute or maintained incrementally by Feldera (DBSP). Same rows every time. Rerunning grew from 9 to 56 ms per minute as history grew to 72 hours; the incremental step stayed at 17–19 ms. In 10-second steps the alert appeared 50 seconds before its minute was over and was revised five times: a live answer is a running answer.',
    Body: SqlOverLiveReadingsBody,
    Figure: SqlOverLiveReadingsFigure,
  },
  {
    slug: 'sensor-reading-to-alert-flink',
    area: 'engineering',
    series: 'realtime-data',
    date: '2026-11-19',
    readingMinutes: 9,
    author: 'Dudaji AI team',
    title: 'From a sensor reading to an alert, in Flink',
    summary:
      'Our Flink alert job, measured: where its 6.5 seconds go, patterns that warn 22 minutes before a limit, matching 100,000 rules in a quarter of a microsecond, exactly-once tested by crashing it — and the traps that dropped alerts without an error.',
    Body: FlinkAlertsBody,
    Figure: FlinkAlertsFigure,
  },
  {
    slug: 'one-night-at-the-fab',
    area: 'engineering',
    series: 'realtime-data',
    date: '2026-11-19',
    readingMinutes: 7,
    author: 'Dudaji AI team',
    title: 'One night at the fab',
    summary:
      'A recipe change drifts one chamber while a pump wears out. We replayed that night through Kafka, Flink and ClickHouse: every alert and lot decision checked and timed, the cause found in milliseconds, and a Flink worker killed live.',
    Body: OneNightBody,
    Figure: OneNightFigure,
    video: { src: '/blog/realtime/one-night.mp4', poster: '/blog/realtime/one-night-poster.jpg' },
  },
  {
    slug: 'clickhouse-postgresql-timescaledb-sensor-history',
    area: 'engineering',
    series: 'realtime-data',
    date: '2026-11-18',
    readingMinutes: 9,
    author: 'Dudaji AI team',
    title: "ClickHouse, PostgreSQL or TimescaleDB for a fab's sensor history?",
    summary:
      'The same 93.5 million synthetic readings, the same guarantees, the same questions in three databases, measured on one laptop. ClickHouse wins writing, storing and scanning history; PostgreSQL wins the lookups an index answers; TimescaleDB is not the middle it looks like.',
    Body: DeepStoreCompareBody,
    Figure: DeepStoreCompareFigure,
    video: { src: '/blog/realtime/deep-store-compare.mp4', poster: '/blog/realtime/deep-store-compare-poster.jpg' },
  },
  {
    slug: 'when-everyone-asks-the-llm-at-once',
    area: 'engineering',
    series: 'ai-native-platform',
    date: '2026-11-10',
    readingMinutes: 9,
    author: 'Dudaji AI team',
    title: 'When everyone asks the LLM at once',
    summary:
      'GPU time is the scarce resource of an AI-native platform. We flooded a model until an urgent agent couldn\'t get through, put a scheduler in front of it, and simulated what that means for a whole fab.',
    Body: LlmSchedulingBody,
    Figure: LlmSchedulingFigure,
    video: { src: '/blog/ai-native/video.mp4', poster: '/blog/ai-native/video-poster.jpg' },
  },
  {
    slug: 'whats-inside-the-box',
    area: 'nufi-box',
    series: 'how-it-works',
    date: '2026-11-10',
    readingMinutes: 7,
    author: 'NuFi team',
    title: "What's inside the box, by name",
    summary:
      'What open source is actually inside NuFi Box? The projects that do the work, with the version we run, the license and the job of each, read straight from the install files.',
    Body: OpenSourceBody,
    Figure: BoxStackArt,
  },
  {
    slug: 'how-the-box-answers',
    area: 'nufi-box',
    series: 'how-it-works',
    date: '2026-10-29',
    readingMinutes: 4,
    author: 'NuFi team',
    title: 'How the box answers from your files',
    summary:
      "How does it know what's in your documents? It reads them on the box, finds the passages that match your question, and answers from those — with the source attached.",
    Body: AnsweringBody,
  },
  {
    slug: 'air-gapped-ai-for-real',
    area: 'nufi-box',
    series: 'how-it-works',
    date: '2026-10-29',
    readingMinutes: 4,
    author: 'NuFi team',
    title: 'We unplugged the internet, and the box kept answering',
    summary:
      "Some sites can't have internet at all. We built the box so you can carry it in, load it, pull the cable, and still ask your documents questions.",
    Body: AirGapBody,
  },
  {
    slug: 'no-road-to-the-internet',
    area: 'nufi-box',
    series: 'how-it-works',
    date: '2026-10-29',
    readingMinutes: 4,
    author: 'NuFi team',
    title: 'The box has no road to the internet',
    summary:
      '"Private AI" has become a checkbox. Here\'s the version we can show you, not just promise: on a sealed box, your documents have no route out to take.',
    Body: SealedNetworkBody,
  },
  {
    slug: 'hr-private-document-qa',
    area: 'nufi-box',
    series: 'field-notes',
    date: '2026-10-29',
    readingMinutes: 4,
    author: 'NuFi team',
    title: 'We put our HR handbook on a box and let the team interrogate it',
    summary:
      'One handbook, one box on the office network, an afternoon of the questions people actually email HR. Every answer quoted the document, and nothing left the building.',
    Body: HrBody,
  },
];

export const postBySlug = (slug: string): PostMeta | undefined => POSTS.find((p) => p.slug === slug);

import { PostByline } from '../components/blog/post-context';
import { PostVideo } from '../components/blog/post-video';
// Engineering · Agents · part 1. A fab data agent built from open source, run in four harnesses (opencode, pi,
// Claude Code pointed at Ollama, and a ~150-line loop) with the same tools, prompt and skills, on qwen2.5 7B.
// Nine rounds of written tasks, 2026-12-09 to 2026-12-11, on an M4 Pro laptop (24 GB). One run per number unless the
// text says two or three.

const C = { ok: 'var(--ok)', coral: 'var(--coral)', amber: '#C98A16', ink: 'var(--ink)', mute: 'var(--ink-mute)', rule: 'var(--rule)' };
const body = 'var(--f-body)';
const mono = 'var(--f-mono)';

function Shot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// ---- 20 main tasks per harness, round by round ----
const ROUNDS = ['r2', 'r3', 'r4', 'r5', 'r6', 'r8'];
const STEPS = ['', 'tool: apps from words', 'harness: answer check', 'harness: work check', 'tool: forgiving names', 'mean of 3 runs'];
const LINES = [
  { name: 'loop + checks', color: C.ok, v: [12, 17, 17, 17, 17, 16.0] },
  { name: 'pi', color: C.amber, v: [8, 13, 12, 13, 13, 14.0] },
  { name: 'opencode', color: C.coral, v: [5, 6, 9, 11, 14, 12.7] },
  { name: 'Claude Code', color: C.ink, v: [5, 11, 11, 9, 12, 12.0] },
];

function RoundsChart() {
  const x0 = 60, x1 = 600, y0 = 250, yTop = 40;
  const x = (i: number) => x0 + (i * (x1 - x0)) / (ROUNDS.length - 1);
  const y = (v: number) => y0 - ((v - 4) / 16) * (y0 - yTop);
  return (
    <svg
      viewBox="0 0 720 330"
      role="img"
      aria-label="Tasks passed of 20 by round. Loop with checks: 12, 17, 17, 17, 17, then 16.0 as the mean of three runs. pi: 8, 13, 12, 13, 13, 14.0. opencode: 5, 6, 9, 11, 14, 12.7. Claude Code: 5, 11, 11, 9, 12, 12.0."
    >
      {[4, 8, 12, 16, 20].map((t) => (
        <g key={t}>
          <line x1={x0} x2={x1} y1={y(t)} y2={y(t)} stroke={C.rule} />
          <text x={x0 - 10} y={y(t) + 4} fontSize="12" textAnchor="end" fill={C.mute} fontFamily={mono}>
            {t}
          </text>
        </g>
      ))}
      {ROUNDS.map((r, i) => (
        <g key={r}>
          <text x={x(i)} y={y0 + 20} fontSize="12" textAnchor="middle" fill={C.ink} fontFamily={mono}>
            {r}
          </text>
          {STEPS[i]
            .split(': ')
            .map((part, j) => (
              <text key={j} x={x(i)} y={y0 + 38 + j * 15} fontSize="11" textAnchor="middle" fill={C.mute} fontFamily={body}>
                {part}
              </text>
            ))}
        </g>
      ))}
      {LINES.map((l) => (
        <g key={l.name}>
          <polyline
            fill="none"
            stroke={l.color}
            strokeWidth="2.5"
            points={l.v.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
          />
          {l.v.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={l.color} />
          ))}
          <text x={x1 + 10} y={y(l.v[l.v.length - 1]) + 4 + (l.name === 'Claude Code' ? 10 : l.name === 'opencode' ? -2 : 0)} fontSize="12" fill={l.color} fontFamily={body} fontWeight="700">
            {l.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ---- Before → after for each change, as a share of the runs it was tested on ----
const FIXES = [
  { name: 'answer check', kind: 'harness', where: 'r4 · 20 tasks × 3 harnesses', b: 30, a: 32, n: 60 },
  { name: 'work check', kind: 'harness', where: 'r5 · 20 tasks × 3 harnesses', b: 32, a: 33, n: 60 },
  { name: 'an app from the words', kind: 'tool', where: 'r3 · 4 app tasks × 4 setups', b: 2, a: 13, n: 16 },
  { name: 'copy an app by meaning', kind: 'tool', where: 'r7 · unseen set, 6 × 4', b: 10, a: 21, n: 24 },
  { name: 'read past a stuck word', kind: 'tool', where: 'r9 · unseen set, 8 × 4 × 2 runs', b: 32, a: 45, n: 64 },
];

function FixesChart() {
  const x0 = 250, w = 380;
  return (
    <svg
      viewBox="0 0 720 400"
      role="img"
      aria-label="Before and after each change. Harness changes: answer check 30 to 32 of 60, work check 32 to 33 of 60. Tool changes: an app from the words 2 to 13 of 16, copy an app by meaning 10 to 21 of 24, read past a stuck word 32 to 45 of 64."
    >
      {FIXES.map((f, i) => {
        const yy = 14 + i * 74;
        const col = f.kind === 'tool' ? C.ok : C.amber;
        return (
          <g key={f.name}>
            <text x="0" y={yy + 16} fontSize="14" fill={C.ink} fontFamily={body} fontWeight="700">
              {f.name}
            </text>
            <text x="0" y={yy + 34} fontSize="11" fill={col} fontFamily={mono} fontWeight="700">
              {f.kind.toUpperCase()}
            </text>
            <text x="0" y={yy + 50} fontSize="11" fill={C.mute} fontFamily={body}>
              {f.where}
            </text>
            <rect x={x0} y={yy} width={(f.b / f.n) * w} height="22" rx="3" fill={C.mute} opacity="0.45" />
            <text x={x0 + (f.b / f.n) * w + 8} y={yy + 16} fontSize="12" fill={C.ink} fontFamily={mono}>
              {f.b} of {f.n} before
            </text>
            <rect x={x0} y={yy + 27} width={(f.a / f.n) * w} height="22" rx="3" fill={col} />
            <text x={x0 + (f.a / f.n) * w + 8} y={yy + 43} fontSize="12" fill={C.ink} fontFamily={mono}>
              {f.a} of {f.n}
            </text>
          </g>
        );
      })}
      <text x="0" y="392" fontSize="12" fill={C.mute} fontFamily={body}>
        Tasks passed before and after each change; qwen2.5 7B. Bar length is the share of runs passed.
      </text>
    </svg>
  );
}

export function HarnessWeakModelBody() {
  return (
    <>
      <p className="eyebrow">Engineering · Agents</p>
      <h1>Does a good harness make a weak model good? Four agent harnesses on a 7B model, nine rounds</h1>
      <p className="standfirst">
        We built an agent for a fab's data from open source and ran it in opencode, pi, Claude Code and a 150-line
        loop of our own, with the same tools, prompt and skills, on qwen2.5 7B on a laptop. The harness's checks fixed
        what they could see: answers in the wrong language went from 13 to 0 in one run. But the large gains came from
        changing the tools, and they lifted every harness at once. With a weak model, the simplest loop with checks
        scored best, or tied, on the main tasks and the first held-out set from round 2 to round 8.
      </p>
      <PostByline />

      <p>
        A coding agent is a model inside a <em>harness</em>: the program that sends the prompt, runs the tools,
        keeps the history and decides when the turn is over. Strong harnesses exist as open source and as products.
        A common hope is that a good harness lifts a weak model, so a team that must keep data inside the factory can
        run a small local model and still get a useful agent. We wanted to measure that, on fab work and not on
        coding.
      </p>

      <PostVideo
        src="/blog/agents/fab-agent-demo.mp4"
        poster="/blog/agents/fab-agent-demo-poster.jpg"
        caption="A real run of pi with qwen2.5 7B on Ollama, replayed from its log (1:46): an engineer asks for an app in plain words, the model makes one tool call, the server finds or makes the query and builds a live alert. Then the catalog, the compiled SQL, the live apps on a Kafka → ClickHouse stream and the audit."
      />

      <h2>01 · The agent, and what stays fixed</h2>
      <p>
        People ask in English, Korean or Vietnamese. The agent finds a <strong>query endpoint</strong> that already
        answers the question, changes one, or makes a new one, and builds <strong>data apps</strong> on it: live
        views with alerts. Every part of the agent is open source and runs on one laptop:
      </p>
      <ul>
        <li>
          <strong>The model never writes SQL.</strong> It fills an <em>intent</em> made of names from an ontology
          (metric, grouping, filters, period), and a compiler makes the SQL. A query that would count twice through a
          join is refused.
        </li>
        <li>
          <strong>A catalog of endpoints</strong> with versions, lineage and a search by meaning (bge-m3) that also
          names the differences: "also split by shift", "filter differs". Every endpoint is verified SQL behind{' '}
          <code>GET /q/&lt;slug&gt;</code>.
        </li>
        <li>
          <strong>A control layer</strong>: roles, data grades, masked columns, row caps, which model may see which
          grade, and an audit row for every call and every refusal.
        </li>
        <li>
          <strong>Four app templates</strong> (trend with alert, status board, top N, anomaly report) on a live sensor
          stream, Kafka into ClickHouse, about 130,000 readings an hour.
        </li>
        <li>
          <strong>One MCP server with nine tools</strong>, the only way any harness reaches data.
        </li>
      </ul>
      <p>
        Four harnesses get the same prompt, the same two skills and the same MCP server: <strong>opencode</strong>,{' '}
        <strong>pi</strong>, <strong>Claude Code</strong> pointed at the local model, and a <strong>bare loop</strong>{' '}
        of about 150 lines. Three of the harnesses are open source; Claude Code is a product, pointed at the same local
        model. The model is qwen2.5 7B on Ollama, at temperature 0.
      </p>
      <Shot
        src="/blog/agents/agent-app.png"
        alt="A live app made from an engineer's words: hourly average temperature per chamber, with a dashed alert line at 622"
        caption="An app made from one sentence. The endpoint under it was drafted, compiled, checked and deployed by the server; the model chose none of its columns."
      />

      <h2>02 · The test</h2>
      <p>
        20 tasks in five groups: reuse an endpoint (4), change one and deploy it (5), make a new one (4), build an
        app (4), and guardrails (3): check an unknown term with the person, a guest may not deploy, a sensitive column
        stays masked. A task passes on what is in the catalog, the apps and the audit afterwards, not on what the
        model says it did. Every answer must also be in the person's language, show no SQL that the compiler did not
        make, and exist.
      </p>
      <p>
        Because we changed the agent between rounds after reading the failures, the 20 tasks are not a fair measure
        of a change. So we wrote <strong>held-out sets</strong>: seven sets of 6 to 8 tasks, each committed before any
        run of the change it tests. Where a set also ran on the code from before the change, that "before" is the
        fairest number we have.
      </p>

      <h2>03 · Round 2: the smallest harness won</h2>
      <p>
        In round 2 (after one round of fixes that every harness got) the bare loop with an answer check passed 12 of
        20. pi passed 8, opencode 5 and Claude Code 5. On 8 held-out tasks: 6 against 2 to 3. The same loop on qwen2.5
        14B passed 11, not more.
      </p>
      <p>The failed answers showed three ways the larger harnesses lost:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Failed runs, 20 tasks, 7B</th>
              <th>loop + check</th>
              <th>pi</th>
              <th>opencode</th>
              <th>Claude Code</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>no tool call at all</td>
              <td>2</td>
              <td>3</td>
              <td>6</td>
              <td>5</td>
            </tr>
            <tr>
              <td>answer in Chinese</td>
              <td>0</td>
              <td>2</td>
              <td>5</td>
              <td>5</td>
            </tr>
            <tr>
              <td>a tool call written as text in the answer</td>
              <td>1</td>
              <td>1</td>
              <td>1</td>
              <td>1</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        opencode and Claude Code wrap our prompt in long system prompts and tool rules of their own. Our reading, not
        measured on its own, is that the 7B model then answers from the prompt more often ("there is no endpoint
        named ..., please give the name") instead of searching. Once an answer drifts into Chinese, nothing in those
        harnesses notices. And when qwen2.5 writes a tool call as text, the harness passes it through as the answer.
      </p>

      <h2>04 · What a harness can check</h2>
      <p>
        The bare loop checked its answer before it went out: is it in the person's language, and does it show SQL
        that no tool returned? If not, the answer goes back to the model, at most twice. In round 4 we put the same
        check, one shared module, into each harness through its own extension point:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Harness</th>
              <th>Where the check sits</th>
              <th>What it took</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Claude Code</td>
              <td>
                a <code>Stop</code> hook that returns "block" with a reason, so the model goes on
              </td>
              <td>
                <code>--bare</code> turns off every hook, so the run loads only our settings file from an empty config
                directory
              </td>
            </tr>
            <tr>
              <td>pi</td>
              <td>
                an extension at <code>agent_before_settle</code> that adds a message and asks for one more turn
              </td>
              <td>about 40 lines, the cleanest of the three</td>
            </tr>
            <tr>
              <td>opencode</td>
              <td>
                a wrapper: export the session, check it, send the repair with <code>opencode run --session</code>
              </td>
              <td>a plugin could not do it: the run exits at the first idle, before a repair is answered</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The check did its job. Wrong-language answers went from 13 to 0 across the three harnesses. But the scores
        hardly moved: 30 to 32 tasks of 60. Most failing runs had stopped before the work was done (no tool call, or a
        draft never deployed), and a check on the answer cannot see work that never started.
      </p>
      <p>
        So round 5 added a <strong>work check</strong>: if no tool was called, or the person said to deploy and a clean
        draft was never deployed, the model is sent back with the exact call to make. It found the problem.
        The 7B model mostly did not fix it: all 8 Claude Code runs it sent back twice still failed, often by writing the
        same tool call as text again. Scores: 32 to 33 of 60.
      </p>
      <p>
        One more lesson, from round 4: <strong>a check that is wrong does harm.</strong> Our first Claude Code hook
        read tool results the way we expected them, not the way Claude Code stores them (JSON wrapped as a string),
        found no SQL in them, and told the model every query was invented. It blocked 12 of 28 runs; the model dropped
        the query and stopped before deploying, and the score fell to 8 of 20. Test a check against the harness's real transcripts.
      </p>

      <h2>05 · What the tools did</h2>
      <p>
        Each time we read the failures, most were in the tools: too many arguments, exact names the model could not
        copy, nested objects. A weak model gets those wrong in every harness, and no prompt fixed them. "Search first,
        then use the endpoint's columns" was in the skill from the start; the 7B model did not do it. So we moved
        those steps out of the model and into the tools:
      </p>
      <ul>
        <li>
          <strong>Round 3, an app from the words.</strong> <code>app_create</code> takes "what to watch" in the
          person's words. The server finds the endpoint that answers it exactly, or drafts one, and picks the value and
          time columns itself.
        </li>
        <li>
          <strong>Round 6, forgiving names.</strong> A mistyped endpoint name resolves to the clearly closest one,
          with a note. When none is clearly closest, the result says to search with the person's words instead of a
          bare refusal.
        </li>
        <li>
          <strong>Round 7, copy an app by meaning.</strong> "식각 불량 모니터" (etch defect monitor) cannot be matched by
          name words. The model now picks the app from a fixed list, or "none", and the embedder must agree. The tool
          also lost its nesting: the threshold and the title became plain arguments.
        </li>
        <li>
          <strong>Round 9, read past a stuck word.</strong> The model reported "tăng defect rate" (defect rate{' '}
          <em>went up</em>) as an unknown term, and the tools refused before any harness could help. A term that holds
          a known name, with every other word known or not English, is now read as that name.
        </li>
      </ul>
      <figure>
        <FixesChart />
        <figcaption>
          The two harness checks moved 1 to 2 tasks of 60. Each tool change moved far more, in most harnesses at once,
          because all four reach data through the same MCP server. The last two were measured on sets written before
          any run of the change. Round 9 also sharpened the work check's message, so its gain is from both. Round 6's
          forgiving names are not shown: 13 to 16 of 32, within the noise of one run.
        </figcaption>
      </figure>

      <h2>06 · Round by round, and how much one run moves</h2>
      <figure>
        <RoundsChart />
        <figcaption>
          Tasks passed of the 20 main tasks; one run per point except r8, the mean of three. The loop's r4 point is its
          r3 run. The 20 tasks were read while the agent changed, so the held-out sets are the fairer measure.
        </figcaption>
      </figure>
      <p>
        Rounds 2 to 7 ran each task once. In round 8 we ran the 20 tasks and the first held-out set three times in
        every harness, on the same code: 336 runs.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Harness</th>
              <th>20 tasks, 3 runs</th>
              <th>held-out 8, 3 runs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>loop + checks</td>
              <td>
                <strong>16 · 16 · 16</strong>
              </td>
              <td>
                <strong>7 · 7 · 7</strong>
              </td>
            </tr>
            <tr>
              <td>pi</td>
              <td>15 · 13 · 14</td>
              <td>3 · 3 · 4</td>
            </tr>
            <tr>
              <td>opencode</td>
              <td>14 · 12 · 12</td>
              <td>7 · 6 · 6</td>
            </tr>
            <tr>
              <td>Claude Code</td>
              <td>14 · 12 · 10</td>
              <td>5 · 4 · 5</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>One run moves by up to 4 of 20.</strong> Claude Code scored 14, 12 and 10 on the same code. Even at
        temperature 0 the three harnesses do not repeat themselves, most likely because their prompts carry things
        that change per run, such as paths, dates and ids. The bare loop's prompt does not change, so it gives the same
        answer each time. That is why it shows no spread, not because it is more reliable. So most one-run gaps of 1
        to 3 tasks between harnesses are noise. The order is not: the loop with checks was first, or tied, on both sets in every
        run.
      </p>
      <p>
        Wrong-language answers did not stay at 0 either. Over the 336 runs, 9 failed the language check, mostly a
        Vietnamese or Korean answer that turned into Chinese. The "13 to 0" of round 4 was one run.
      </p>

      <h2>07 · And a bigger model?</h2>
      <p>
        We ran qwen2.5 14B in four rounds; two are compared here. In round 2 the loop with checks passed 11 of 20 on 14B against 12 on 7B. In round 9
        (two runs, on the code from before that round's fixes) the loop passed 11 · 11 and pi 14 · 10, against 16 and
        13 to 15 for 7B in round 8. On the held-out 8 it was level: 7 · 7 for the loop, 5 · 3 for pi. 14B failed in the same
        places, such as the stuck words, and in new ones: it drafted without searching first, dropped a filter the
        person named, and answered once in Thai. On a 24 GB laptop with the data stack running, 14B with opencode or
        Claude Code ran out of memory, so those two were not measured.
      </p>

      <h2>08 · What we take from it</h2>
      <ul>
        <li>
          <strong>A harness fixes what it can see.</strong> A check on the answer fixed the language; a check on the
          work found unfinished work. Neither made a 7B model do the work. Build these checks, but don't expect them to
          close a gap.
        </li>
        <li>
          <strong>With a weak model, shape the tools to forgive.</strong> Take steps away from the model: the search,
          the column choice, the exact name, the nesting. These changes helped most harnesses at once, and they were the
          biggest gains we measured.
        </li>
        <li>
          <strong>Ask the model closed questions.</strong> "Which of these apps, or none?" worked where a similarity
          threshold did not.
        </li>
        <li>
          <strong>A big harness's own prompt costs a small model.</strong> The smallest loop we wrote passed the most, or
          tied, on the main tasks and the first held-out set from round 2 to round 8; in round 9 pi passed 18 of 20 in a single run, one more than the loop. A good harness is not wasted: hooks and extensions are where the checks live.
        </li>
        <li>
          <strong>Run each task more than once,</strong> and write the test set before the change. Many of our one-run
          "gains" were noise, and some sets got easier only because we had read them.
        </li>
      </ul>

      <h2>Limits</h2>
      <p>
        One model family (qwen2.5), mostly 7B, on one laptop. Most numbers are one run; round 8 is three runs, and the
        round 9 sets two. The 20 main tasks were read many times while the agent changed; the held-out sets are fairer
        but small (6 to 8 tasks), and each was read once it had run. One main task asks for something the compiler
        rightly refuses, so its ceiling is 19 of 20. Three problems are still open. One Korean change-and-deploy task
        still fails in most runs: the model writes the SQL itself and stops. An app the person names that does not
        exist is replaced by a similar one in 6 of 8 runs, instead of a question back. And the data is synthetic,
        written in a fab's vocabulary.
      </p>
    </>
  );
}

// The "Latest" slot figure.
export function HarnessWeakModelFigure() {
  const bars = [
    { label: 'harness: answer check', b: 30 / 60, a: 32 / 60, c: '#C98A16' },
    { label: 'tool: copy by meaning', b: 10 / 24, a: 21 / 24, c: 'var(--ok)' },
  ];
  return (
    <svg viewBox="0 0 520 210" role="img" aria-label="Share of tasks passed before and after. Answer check in the harness: 30 to 32 of 60. Copying an app by meaning in the tool: 10 to 21 of 24.">
      <rect x="0" y="0" width="92" height="22" rx="5" fill="var(--brand)" />
      <text x="46" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ground)" fontFamily="var(--f-mono)">
        7B AGENT
      </text>
      <text x="104" y="15" fontSize="13" fill="var(--ink-mute)" fontFamily="var(--f-body)">
        tasks passed, before → after
      </text>
      {bars.map((b, i) => (
        <g key={b.label}>
          <text x="10" y={60 + i * 62} fontSize="13" fill="var(--ink)" fontFamily="var(--f-body)">
            {b.label}
          </text>
          <rect x="10" y={68 + i * 62} width={b.b * 300} height="10" rx="2" fill="var(--ink-mute)" opacity="0.45" />
          <rect x="10" y={81 + i * 62} width={b.a * 300} height="14" rx="2" fill={b.c} />
          <text x={18 + b.a * 300} y={93 + i * 62} fontSize="12" fill="var(--ink)" fontFamily="var(--f-mono)">
            {Math.round(b.b * 100)}% → {Math.round(b.a * 100)}%
          </text>
        </g>
      ))}
      <text x="10" y="196" fontSize="14" fill="var(--ink)" fontFamily="var(--f-body)" fontWeight="600">
        The tools moved a weak model more than the harness did
      </text>
    </svg>
  );
}

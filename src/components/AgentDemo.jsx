import { useCallback, useEffect, useRef, useState } from 'react';
import { DEMO_SCENARIOS } from '../data/demo.js';
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  FileIcon,
  ShieldIcon,
  SparkIcon,
  StopIcon,
  TerminalIcon,
} from './Icons.jsx';

const KIND_LABEL = {
  think: 'THINK',
  plan: 'PLAN',
  tool: 'TOOL',
  check: 'CHECK',
};

const KIND_ICON = {
  think: SparkIcon,
  plan: FileIcon,
  tool: TerminalIcon,
  check: ShieldIcon,
};

function ResultCard({ result, cardRef }) {
  return (
    <article className="demo-result" ref={cardRef}>
      <header className="demo-result-head">
        <div className="demo-result-title">
          <span className="mono demo-result-tag">{result.tag}</span>
          <h4>{result.title}</h4>
        </div>
        <span className="mono demo-result-file">{result.fileName}</span>
      </header>
      <p className="mono demo-result-meta">{result.meta}</p>

      {result.kind === 'report' && (
        <div className="demo-report">
          {result.blocks.map((block) => (
            <div className="demo-report-block" key={block.label}>
              <span className="demo-report-label">{block.label}</span>
              {block.text && <p>{block.text}</p>}
              {block.items && (
                <ul>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {result.kind === 'table' && (
        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                {result.columns.map((c) => (
                  <th key={c} scope="col">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={cell} data-label={result.columns[i]}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="demo-insight">
            <SparkIcon size={14} />
            <span>{result.insight}</span>
          </p>
        </div>
      )}

      {result.kind === 'diff' && (
        <div className="demo-diff-wrap">
          <div className="demo-diff" role="img" aria-label="代码修改片段">
            {result.diff.map((line, i) => (
              <div className={`demo-diff-line is-${line.type}`} key={`${line.n}-${i}`}>
                <span className="demo-diff-n">{line.n}</span>
                <span className="demo-diff-sign">{line.type === 'add' ? '+' : line.type === 'del' ? '−' : ' '}</span>
                <code>{line.code}</code>
              </div>
            ))}
          </div>
          <ul className="demo-tests">
            {result.tests.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      {result.kind === 'digest' && (
        <ol className="demo-digest">
          {result.items.map((item, i) => (
            <li key={item.title}>
              <span className="demo-digest-no mono">0{i + 1}</span>
              <div>
                <div className="demo-digest-meta mono">
                  <span>{item.tag}</span>
                  <span>{item.time}</span>
                </div>
                <strong>{item.title}</strong>
                <small className="mono">{item.source}</small>
              </div>
            </li>
          ))}
        </ol>
      )}

      <footer className="demo-result-foot">
        <span>
          <CheckIcon size={13} /> 已通过交付校验
        </span>
        <span className="mono">ARTIFACT / READY</span>
      </footer>
    </article>
  );
}

export default function AgentDemo() {
  const [scenarioId, setScenarioId] = useState(DEMO_SCENARIOS[0].id);
  const [status, setStatus] = useState('idle'); // idle | running | done | stopped
  const [completed, setCompleted] = useState(0);
  const [activeIdx, setActiveIdx] = useState(-1);

  const timers = useRef([]);
  const logRef = useRef(null);
  const resultRef = useRef(null);

  const scenario = DEMO_SCENARIOS.find((s) => s.id === scenarioId) ?? DEMO_SCENARIOS[0];
  const total = scenario.steps.length;

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (status === 'idle') {
      el.scrollTop = 0;
      return;
    }
    if (status === 'done' && resultRef.current) {
      const top = resultRef.current.offsetTop - 16;
      el.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [completed, activeIdx, status]);

  const selectScenario = (id) => {
    clearTimers();
    setScenarioId(id);
    setStatus('idle');
    setCompleted(0);
    setActiveIdx(-1);
  };

  const runDemo = () => {
    clearTimers();
    setStatus('running');
    setCompleted(0);
    setActiveIdx(0);

    let elapsed = 0;
    scenario.steps.forEach((step, i) => {
      elapsed += step.dur;
      const id = window.setTimeout(() => {
        setCompleted(i + 1);
        if (i + 1 < total) {
          setActiveIdx(i + 1);
        } else {
          setActiveIdx(-1);
          setStatus('done');
        }
      }, elapsed);
      timers.current.push(id);
    });
  };

  const stopDemo = () => {
    clearTimers();
    setStatus('stopped');
    setActiveIdx(-1);
  };

  const statusLabel =
    status === 'idle'
      ? '等待指令'
      : status === 'running'
        ? `执行中 · ${Math.min(completed + 1, total)}/${total}`
        : status === 'done'
          ? '已完成'
          : '已停止';

  return (
    <div className="demo-layout">
      <div className="demo-side" data-reveal>
        <div className="demo-side-head mono">
          <span>CHOOSE A MISSION</span>
          <span>选择一个任务</span>
        </div>

        <div className="demo-tasks" role="group" aria-label="选择演示任务">
          {DEMO_SCENARIOS.map((s) => {
            const active = s.id === scenarioId;
            return (
              <button
                type="button"
                key={s.id}
                className={`demo-task${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => selectScenario(s.id)}
              >
                <span className="demo-task-no mono">{s.index}</span>
                <span className="demo-task-body">
                  <span className="mono demo-task-chip">{s.chip}</span>
                  <strong>{s.title}</strong>
                  <small>{s.desc}</small>
                </span>
                <span className="demo-task-arrow" aria-hidden="true">
                  <ArrowRight size={17} />
                </span>
              </button>
            );
          })}
        </div>

        <p className="demo-note mono">
          <span className="demo-note-dot" />
          LIVE DEMO · 本地模拟运行，不会发送任何数据
        </p>
      </div>

      <div className="demo-stage" data-reveal style={{ '--d': '120ms' }}>
        <div className="demo-window">
          <div className="demo-window-bar">
            <div className="aw-dots">
              <i />
              <i />
              <i />
            </div>
            <span className="demo-window-title">
              <SparkIcon size={13} />
              Sprightwork <em>/ Live Session</em>
            </span>
            <span className="demo-status mono" data-status={status}>
              <i />
              <span aria-live="polite">{statusLabel}</span>
            </span>
          </div>

          <div className="demo-window-body">
            <div className="demo-log" ref={logRef}>
              <div className="demo-msg-user">
                <span className="demo-msg-avatar">你</span>
                <div>
                  <span className="mono demo-msg-meta">YOU · 12:41 · 新任务</span>
                  <p>{scenario.prompt}</p>
                </div>
              </div>

              {status === 'idle' && (
                <div className="demo-idle">
                  <div className="demo-idle-head">
                    <span className="demo-avatar-agent">S</span>
                    <div>
                      <strong>Sprightwork</strong>
                      <small className="mono">AGENT · 待命中</small>
                    </div>
                  </div>
                  <p>
                    目标已收到。我会先理解目标并拆解任务，再调用合适的工具逐步执行，最后对照目标检查结果并交付。
                  </p>
                  <div className="demo-idle-plan mono" aria-hidden="true">
                    <span>01 THINK</span>
                    <span>02 PLAN</span>
                    <span>03 ACT</span>
                    <span>04 CHECK</span>
                    <span>05 DELIVER</span>
                  </div>
                  <p className="demo-idle-hint">
                    点击下方 <strong>「交给 Sprightwork」</strong>，看它把这次任务做完。
                  </p>
                </div>
              )}

              {status !== 'idle' && (
                <div className="demo-agent">
                  <div className="demo-agent-head">
                    <span className="demo-avatar-agent">S</span>
                    <div>
                      <strong>Sprightwork</strong>
                      <small className="mono">
                        AGENT · {status === 'running' ? 'EXECUTING' : status === 'done' ? 'COMPLETED' : 'STOPPED'}
                      </small>
                    </div>
                    <span className="demo-plan-count mono">
                      {Math.min(completed, total)}/{total} STEPS
                    </span>
                  </div>

                  <ol className="demo-steps">
                    {scenario.steps.map((step, i) => {
                      const isDone = i < completed || status === 'done';
                      const isActive = status === 'running' && i === activeIdx;
                      // While running, keep only revealed steps; once stopped, keep completed ones.
                      if (status === 'running' && i > activeIdx) return null;
                      if (status === 'stopped' && !isDone) return null;
                      const state = isDone ? 'done' : isActive ? 'active' : 'pending';
                      const KindIcon = KIND_ICON[step.kind] ?? SparkIcon;
                      return (
                        <li key={step.label} className={`demo-step is-${state}${step.tool ? ' has-tool' : ''}`}>
                          <span className="demo-step-icon">
                            {isDone ? <CheckIcon size={12} /> : isActive ? <span className="aw-spinner" /> : <KindIcon size={13} />}
                          </span>
                          <div className="demo-step-body">
                            <div className="demo-step-title">
                              <strong>{step.label}</strong>
                              {step.tool && <em className="demo-tool mono">{step.tool}</em>}
                              <span className="demo-step-kind mono">{KIND_LABEL[step.kind] ?? 'STEP'}</span>
                            </div>
                            {(isDone || isActive) && <p>{step.detail}</p>}
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  {status === 'running' && (
                    <div className="demo-thinking mono">
                      <span className="demo-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      Sprightwork 正在处理…
                    </div>
                  )}

                  {status === 'done' && (
                    <>
                      <div className="demo-summary">
                        <span className="demo-summary-icon">
                          <CheckIcon size={13} />
                        </span>
                        <p>{scenario.summary}</p>
                      </div>
                      <ResultCard result={scenario.result} cardRef={resultRef} />
                    </>
                  )}

                  {status === 'stopped' && (
                    <div className="demo-stopped">
                      <StopIcon size={12} />
                      <span>
                        已停止本次任务。剩余 {total - completed} 个步骤没有执行，也没有产生任何更改。
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="demo-controls">
              <button type="button" className="demo-run" onClick={runDemo} disabled={status === 'running'}>
                <span>
                  {status === 'done' ? '再运行一次' : status === 'stopped' ? '重新运行' : '交给 Sprightwork'}
                </span>
                <ArrowUpRight size={17} />
              </button>
              {status === 'running' ? (
                <button type="button" className="demo-stop" onClick={stopDemo}>
                  <StopIcon size={12} /> 停止任务
                </button>
              ) : (
                <span className="demo-controls-hint mono">选择任务后点击运行 · 过程中可随时停止</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

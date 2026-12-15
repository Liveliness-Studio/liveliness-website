import { ArrowUpRight, CheckIcon, SparkIcon } from './Icons.jsx';

/**
 * Decorative product window for the homepage flagship section.
 * It intentionally mirrors the live demo on the Sprightwork page.
 */
export default function AgentWindowPreview() {
  return (
    <div className="preview-wrap" aria-hidden="true">
      <div className="preview-glow" />

      <div className="agent-window preview-window">
        <div className="aw-titlebar">
          <div className="aw-dots">
            <i />
            <i />
            <i />
          </div>
          <span className="aw-title">
            Sprightwork <span>/ 新任务</span>
          </span>
          <span className="aw-meta mono">LOCAL · SESSION 3F2A</span>
        </div>

        <div className="aw-body">
          <aside className="aw-side">
            <div className="aw-side-brand">
              <SparkIcon size={13} />
              <span>SPRIGHTWORK</span>
            </div>
            <div className="aw-new">
              <span>＋</span> 新任务
            </div>

            <div className="aw-side-label mono">SESSIONS</div>
            <div className="aw-session is-active">
              <span className="aw-session-dot" />
              <span className="aw-session-name">整理项目周报</span>
              <small>刚刚</small>
            </div>
            <div className="aw-session">
              <span className="aw-session-dot" />
              <span className="aw-session-name">竞品调研简报</span>
              <small>09:20</small>
            </div>
            <div className="aw-session">
              <span className="aw-session-dot" />
              <span className="aw-session-name">登录竞态修复</span>
              <small>昨天</small>
            </div>

            <div className="aw-side-label mono">SKILLS</div>
            <div className="aw-skill">
              <span>周报生成器</span>
              <em>ON</em>
            </div>
            <div className="aw-skill">
              <span>网页调研</span>
              <em>ON</em>
            </div>

            <div className="aw-side-foot">
              <span className="aw-live-dot" />
              <span>Agent 在线</span>
              <kbd>⌘K</kbd>
            </div>
          </aside>

          <div className="aw-main">
            <div className="aw-prompt">
              <span className="aw-avatar">你</span>
              <div>
                <small className="mono">YOU · 12:41</small>
                <p>帮我把这周的会议记录整理成一份项目周报，重点标出待办和风险。</p>
              </div>
            </div>

            <div className="aw-agent">
              <div className="aw-agent-head">
                <span className="aw-avatar aw-avatar-agent">S</span>
                <div className="aw-agent-id">
                  <strong>Sprightwork</strong>
                  <small className="mono">AGENT · 正在执行</small>
                </div>
                <span className="aw-badge mono">STEP 3 / 4</span>
              </div>

              <div className="aw-steps">
                <div className="aw-step is-done">
                  <span className="aw-step-icon">
                    <CheckIcon size={11} />
                  </span>
                  <span className="aw-step-text">已读取 6 份会议记录</span>
                  <em className="aw-tool mono">files.read</em>
                </div>
                <div className="aw-step is-done">
                  <span className="aw-step-icon">
                    <CheckIcon size={11} />
                  </span>
                  <span className="aw-step-text">提取 12 项行动项与 2 项风险</span>
                  <em className="aw-tool mono">extract</em>
                </div>
                <div className="aw-step is-active">
                  <span className="aw-step-icon aw-spinner" />
                  <span className="aw-step-text">正在生成《项目周报-第12周.md》</span>
                  <em className="aw-tool mono">write</em>
                </div>
                <div className="aw-step is-pending">
                  <span className="aw-step-icon" />
                  <span className="aw-step-text">校验并整理交付</span>
                  <em className="aw-tool mono">check</em>
                </div>
              </div>

              <div className="aw-progress">
                <span />
              </div>

              <div className="aw-artifact">
                <div className="aw-artifact-head">
                  <div className="aw-artifact-file">
                    <span className="aw-file-dot" />
                    <strong>项目周报-第12周.md</strong>
                    <em className="mono">DRAFT</em>
                  </div>
                  <span className="mono aw-artifact-size">2.4 KB</span>
                </div>
                <div className="aw-artifact-body">
                  <div className="aw-doc-line aw-doc-title" />
                  <div className="aw-doc-line" style={{ width: '94%' }} />
                  <div className="aw-doc-line" style={{ width: '82%' }} />
                  <div className="aw-doc-gap" />
                  <div className="aw-doc-line aw-doc-accent" style={{ width: '36%' }} />
                  <div className="aw-doc-line" style={{ width: '88%' }} />
                  <div className="aw-doc-line" style={{ width: '64%' }} />
                </div>
              </div>
            </div>

            <div className="aw-composer">
              <SparkIcon size={14} />
              <span>继续交给 Sprightwork…</span>
              <span className="aw-send">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="preview-float preview-float-a">
        <span className="aw-live-dot" />
        <div>
          <strong>AGENT RUNNING</strong>
          <small className="mono">3 tools called · 00:07</small>
        </div>
      </div>

      <div className="preview-float preview-float-b">
        <SparkIcon size={14} />
        <div>
          <strong>LOCAL-FIRST</strong>
          <small className="mono">数据与密钥留在本机</small>
        </div>
      </div>
    </div>
  );
}

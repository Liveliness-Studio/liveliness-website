import { SparkIcon } from './Icons.jsx';

/**
 * The Sprightwork "agent core": concentric orbits, a living centre and
 * four floating phase labels that map to the execution loop.
 */
export default function ProductHeroVisual() {
  return (
    <div className="hero-core" aria-hidden="true">
      <div className="core-backdrop" />

      <div className="core-ring core-ring-c" />
      <div className="core-ring core-ring-a">
        <span className="core-sat" />
      </div>
      <div className="core-ring core-ring-b">
        <span className="core-sat core-sat-alt" />
      </div>
      <div className="core-ring core-ring-d" />

      <div className="core-disc">
        <span className="core-disc-label mono">AGENT CORE / 001</span>
        <span className="core-disc-spark">
          <SparkIcon size={34} />
        </span>
        <strong className="core-disc-word">SPRIGHT</strong>
        <span className="core-disc-state mono">
          <i />
          READY TO ACT
        </span>
      </div>

      <div className="core-chip core-chip-a">
        <span className="mono">01 / PLAN</span>
        <strong>拆解任务</strong>
      </div>
      <div className="core-chip core-chip-b">
        <span className="mono">02 / ACT</span>
        <strong>调用工具</strong>
      </div>
      <div className="core-chip core-chip-c">
        <span className="mono">03 / OBSERVE</span>
        <strong>读取反馈</strong>
      </div>
      <div className="core-chip core-chip-d">
        <span className="mono">04 / DELIVER</span>
        <strong>校验交付</strong>
      </div>

      <div className="core-readout mono">
        <span>TOOLS 06</span>
        <span className="core-readout-sep">/</span>
        <span>MEMORY ON</span>
        <span className="core-readout-sep">/</span>
        <span>LOCAL</span>
      </div>
    </div>
  );
}

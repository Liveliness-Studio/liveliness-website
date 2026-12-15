import { SparkIcon } from './Icons.jsx';

/**
 * Infinite amber ribbon, a direct nod to Corona Studio's signal bands.
 */
export default function Ticker({ items = [], speed = 34 }) {
  const group = (
    <div className="ticker-group" aria-hidden="true">
      {items.map((item, i) => (
        <span className="ticker-item" key={`${item}-${i}`}>
          <span>{item}</span>
          <SparkIcon className="ticker-spark" size={17} />
        </span>
      ))}
    </div>
  );

  return (
    <div className="ticker" role="presentation" style={{ '--ticker-speed': `${speed}s` }}>
      <div className="ticker-track">
        {group}
        <div className="ticker-group" aria-hidden="true">
          {items.map((item, i) => (
            <span className="ticker-item" key={`dup-${item}-${i}`}>
              <span>{item}</span>
              <SparkIcon className="ticker-spark" size={17} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

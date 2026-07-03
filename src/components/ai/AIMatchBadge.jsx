import './AIMatchBadge.css';

export default function AIMatchBadge({ score, size = 'md', showLabel = true }) {
  const radius = size === 'sm' ? 14 : size === 'lg' ? 28 : 20;
  const stroke = size === 'sm' ? 2.5 : size === 'lg' ? 4 : 3;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 90 ? '#10B981' :
    score >= 75 ? '#7C3AED' :
    score >= 60 ? '#F59E0B' : '#EF4444';

  const svgSize = (radius + stroke + 2) * 2;

  return (
    <div className={`ai-badge ai-badge--${size}`} title={`AI Match Score: ${score}%`}>
      <svg width={svgSize} height={svgSize} className="ai-badge__ring">
        {/* Track */}
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={stroke}
        />
        {/* Progress */}
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${svgSize / 2} ${svgSize / 2})`}
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      </svg>
      <div className="ai-badge__content">
        <span className="ai-badge__score" style={{ color }}>
          {score}
        </span>
        {showLabel && size !== 'sm' && (
          <span className="ai-badge__label">AI Match</span>
        )}
      </div>
    </div>
  );
}

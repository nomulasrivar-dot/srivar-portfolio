import { ArrowDownRight, Compass, Keyboard } from 'lucide-react';
import { DOMAINS, PROJECTS, type DomainId } from '../data/portfolioData';

interface DomainExplorerProps {
  activeDomain: DomainId;
  onSelectDomain: (domain: DomainId) => void;
}

const EDGES: [Exclude<DomainId, 'all'>, Exclude<DomainId, 'all'>][] = [
  ['backend', 'fullstack'],
  ['backend', 'mobile'],
  ['fullstack', 'mobile'],
  ['fullstack', 'aiml'],
  ['aiml', 'research'],
  ['backend', 'research'],
];

export function DomainExplorer({ activeDomain, onSelectDomain }: DomainExplorerProps) {
  const focusedId: Exclude<DomainId, 'all'> =
    activeDomain === 'all' ? 'fullstack' : activeDomain;
  const focusedDomain = DOMAINS.find((d) => d.id === focusedId) ?? DOMAINS[0];
  const domainProjects = PROJECTS.filter((p) => p.domains.includes(focusedId));

  const cycleDomain = (dir: 1 | -1) => {
    const idx = DOMAINS.findIndex((d) => d.id === focusedId);
    const next = DOMAINS[(idx + dir + DOMAINS.length) % DOMAINS.length];
    onSelectDomain(next.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      cycleDomain(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      cycleDomain(-1);
    }
  };

  return (
    <div className="explorer" onKeyDown={handleKeyDown}>
      <div className="explorer__canvas-card" aria-label="Interactive engineering domains map">
        <div className="explorer__canvas-bar">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Compass size={14} color="#DAC18A" />
            <span>INTERACTIVE DOMAIN CONSTELLATION — CLICK ANY NODE</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#A0A8B4' }}>
            <Keyboard size={13} />
            <span>← / → keys</span>
          </span>
        </div>

        <svg
          className="explorer__svg"
          viewBox="0 0 600 320"
          role="img"
          aria-label="Map connecting 5 engineering domains and shared projects"
        >
          {/* subtle coordinate grid */}
          <defs>
            <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="600" height="320" fill="url(#mapGrid)" rx="10" />

          {/* decorative orbital rings */}
          <circle cx="300" cy="160" r="118" fill="none" stroke="rgba(218,193,138,0.18)" strokeDasharray="5 6" className="orbit-spin-slow" />
          <circle cx="300" cy="160" r="68" fill="none" stroke="rgba(255,255,255,0.08)" />

          {/* edges connecting domains */}
          {EDGES.map(([a, b]) => {
            const da = DOMAINS.find((d) => d.id === a)!;
            const db = DOMAINS.find((d) => d.id === b)!;
            const active = focusedId === a || focusedId === b;
            return (
              <line
                key={`${a}-${b}`}
                x1={da.nodePos.x * 6}
                y1={da.nodePos.y * 3.2}
                x2={db.nodePos.x * 6}
                y2={db.nodePos.y * 3.2}
                stroke={active ? '#DAC18A' : 'rgba(245,241,232,0.18)'}
                strokeWidth={active ? 2.2 : 1.2}
                strokeDasharray={active ? '8 6' : '4 4'}
                className={active ? 'edge-flow' : undefined}
              />
            );
          })}

          {/* center hub — minimalist clarity & growth mark */}
          <g aria-hidden="true">
            <circle cx="300" cy="160" r="24" fill="#171A21" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            <path
              d="M289 166C293.5 161 298.8 158.2 304.8 156.2C306.8 155.5 308.6 154.5 310.2 153"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M300.5 170.5C302.8 166.2 305.4 163 309 160.2"
              stroke="#DAC18A"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="309.5" cy="151.8" r="2.6" fill="#DAC18A" />
          </g>

          {/* domain nodes */}
          {DOMAINS.map((domain) => {
            const x = domain.nodePos.x * 6;
            const y = domain.nodePos.y * 3.2;
            const isSelected = focusedId === domain.id;
            const count = PROJECTS.filter((p) => p.domains.includes(domain.id)).length;

            return (
              <g
                key={domain.id}
                className="explorer__node"
                role="button"
                tabIndex={0}
                aria-label={`${domain.label}, ${count} items`}
                onClick={() => onSelectDomain(domain.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDomain(domain.id);
                  }
                }}
              >
                {isSelected && (
                  <>
                    <circle cx={x} cy={y} r="36" fill="rgba(218,193,138,0.16)" stroke="#DAC18A" strokeWidth="1.6" />
                    <circle cx={x} cy={y} r="36" fill="none" stroke="#DAC18A" strokeWidth="1.4" className="node-pulse" />
                  </>
                )}
                <circle
                  cx={x}
                  cy={y}
                  r="25"
                  fill={isSelected ? '#DAC18A' : '#1D2228'}
                  stroke={isSelected ? '#F5F1E8' : '#666E7A'}
                  strokeWidth="1.8"
                />
                <text
                  x={x}
                  y={y - 2}
                  textAnchor="middle"
                  fill={isSelected ? '#0F1115' : '#FFFFFF'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="12"
                  fontWeight="700"
                >
                  {count}
                </text>
                <text
                  x={x}
                  y={y + 11}
                  textAnchor="middle"
                  fill={isSelected ? '#0F1115' : '#A8B1BF'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="7.5"
                  fontWeight="600"
                >
                  {count === 1 ? 'PROJ' : 'PROJS'}
                </text>

                {/* readable pill label below node */}
                <rect
                  x={x - 62}
                  y={y + 30}
                  width="124"
                  height="22"
                  rx="11"
                  fill={isSelected ? '#FFFFFF' : '#171A21'}
                  stroke={isSelected ? '#DAC18A' : '#3A414C'}
                  strokeWidth="1.2"
                />
                <text
                  x={x}
                  y={y + 44.5}
                  textAnchor="middle"
                  fill={isSelected ? '#0F1115' : '#F3F4F6'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                >
                  {domain.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="explorer__panel">
        <div>
          <span
            className="stamp"
            style={{
              background: focusedDomain.accentBg,
              color: focusedDomain.accentText,
              borderColor: focusedDomain.accentText,
            }}
          >
            Domain Focus · {domainProjects.length} {domainProjects.length === 1 ? 'Project' : 'Projects'}
          </span>
          <h3 className="explorer__panel-title">{focusedDomain.label}</h3>
          <p className="explorer__panel-tagline">{focusedDomain.tagline}</p>
          <p className="explorer__panel-desc">{focusedDomain.description}</p>

          <div className="explorer__chip-list">
            {focusedDomain.skills.map((skill) => (
              <span key={skill} className="tech-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <a href="#projects" className="btn btn--primary btn--sm">
            View {focusedDomain.shortLabel} Projects
            <ArrowDownRight size={14} />
          </a>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onSelectDomain('all')}
          >
            Show All Domains
          </button>
        </div>
      </div>
    </div>
  );
}

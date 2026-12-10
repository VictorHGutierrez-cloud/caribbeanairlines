import { v2 } from "./tokens";

const stroke = v2.line;
const strokeDark = v2.lineOnDark;

/** Cover: shift → broken middle → payroll */
export function ShiftPayrollRoute({ dark = true }: { dark?: boolean }) {
  const s = dark ? strokeDark : stroke;
  const ink = dark ? "#fff" : v2.ink;
  const muted = dark ? "rgba(255,255,255,0.55)" : v2.inkMuted;
  return (
    <svg viewBox="0 0 900 120" className="w-full max-w-[920px] h-auto" aria-hidden>
      <line x1="40" y1="60" x2="860" y2="60" stroke={s} strokeWidth="2" />
      <circle cx="80" cy="60" r="10" fill={v2.teal} />
      <text x="80" y="95" textAnchor="middle" fill={muted} fontSize="14" fontFamily="Fira Sans">
        Shift
      </text>
      <circle cx="820" cy="60" r="10" fill={v2.teal} />
      <text x="820" y="95" textAnchor="middle" fill={muted} fontSize="14" fontFamily="Fira Sans">
        Payroll
      </text>
      <path
        d="M 200 60 L 280 28 L 360 92 L 440 36 L 520 84 L 600 44 L 680 76"
        fill="none"
        stroke={v2.coral}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="450" y="22" textAnchor="middle" fill={v2.coral} fontSize="13" fontFamily="Fira Sans" fontWeight="600">
        Manual rebuild
      </text>
      <text x="450" y="118" textAnchor="middle" fill={ink} fontSize="15" fontFamily="Newsreader" opacity={dark ? 0.85 : 1}>
        ADP · SAP · NAVBLUE stay on the ends
      </text>
    </svg>
  );
}

const TIMELINE = [
  { year: "1939", label: "BWIA" },
  { year: "2006", label: "Founded" },
  { year: "2007", label: "Flights" },
  { year: "2011", label: "Air Jamaica" },
  { year: "2020", label: "Rebrand" },
  { year: "2023", label: "MAX fleet" },
  { year: "2026", label: "Workforce", highlight: true },
];

export function CarrierTimelineRoute() {
  return (
    <svg viewBox="0 0 1100 140" className="w-full h-auto" aria-hidden>
      <line x1="60" y1="50" x2="1040" y2="50" stroke={v2.line} strokeWidth="2" />
      {TIMELINE.map((t, i) => {
        const x = 60 + (i / (TIMELINE.length - 1)) * 980;
        const hi = t.highlight;
        return (
          <g key={t.year}>
            <circle cx={x} cy={50} r={hi ? 14 : 10} fill={hi ? v2.coral : v2.paper} stroke={hi ? v2.coral : v2.ink} strokeWidth={hi ? 0 : 2} />
            <text x={x} y={55} textAnchor="middle" fill={hi ? "#fff" : v2.ink} fontSize="11" fontWeight="600" fontFamily="Fira Sans">
              {t.year}
            </text>
            <text x={x} y={88} textAnchor="middle" fill={hi ? v2.coral : v2.ink} fontSize="15" fontFamily="Newsreader">
              {t.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function GapFlowDiagram() {
  const nodes = [
    { x: 80, label: "Planned shift", sub: "Excel / email" },
    { x: 260, label: "Swipe clock", sub: "On premise" },
    { x: 440, label: "20 admins", sub: "8–12 h / week", warn: true },
    { x: 620, label: "Talent Support", sub: "~3 h / week", warn: true },
    { x: 800, label: "ADP", sub: "Pay run", keep: true },
  ];
  return (
    <svg viewBox="0 0 920 200" className="w-full max-w-[940px] h-auto" aria-hidden>
      {nodes.slice(0, -1).map((n, i) => {
        const next = nodes[i + 1];
        const warn = n.warn || next.warn;
        return (
          <line
            key={`${n.label}-line`}
            x1={n.x + 50}
            y1={90}
            x2={next.x - 50}
            y2={90}
            stroke={warn ? v2.coral : v2.teal}
            strokeWidth={warn ? 3 : 2}
            strokeDasharray={warn ? "8 6" : undefined}
          />
        );
      })}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect
            x={n.x - 70}
            y={50}
            width={140}
            height={80}
            fill={n.keep ? "rgba(14,124,132,0.08)" : n.warn ? "rgba(255,53,94,0.08)" : v2.paper}
            stroke={n.keep ? v2.teal : n.warn ? v2.coral : v2.line}
            strokeWidth="2"
          />
          <text x={n.x} y={82} textAnchor="middle" fill={v2.ink} fontSize="16" fontFamily="Newsreader">
            {n.label}
          </text>
          <text x={n.x} y={104} textAnchor="middle" fill={v2.inkMuted} fontSize="12" fontFamily="Fira Sans">
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function HoursStackBar() {
  const admin = 240;
  const talent = 30;
  const total = 270;
  const w = 720;
  const adminW = (admin / total) * w;
  const talentW = (talent / total) * w;
  return (
    <svg viewBox="0 0 760 100" className="w-full max-w-[760px] h-auto" aria-hidden>
      <rect x="20" y="30" width={adminW} height={36} fill={v2.amber} rx="2" />
      <rect x={20 + adminW} y="30" width={talentW} height={36} fill={v2.coral} rx="2" />
      <text x={20 + adminW / 2} y="54" textAnchor="middle" fill={v2.ink} fontSize="15" fontWeight="600" fontFamily="Fira Sans">
        240 h · admins
      </text>
      <text x={20 + adminW + talentW / 2} y="54" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600" fontFamily="Fira Sans">
        30 h
      </text>
      <text x="20" y="88" fill={v2.inkMuted} fontSize="13" fontFamily="Fira Sans">
        Combined reference period · not per person
      </text>
    </svg>
  );
}

export function IntegrationLine() {
  const items = ["Hours", "Overtime", "Absence", "Changes", "Docs", "Master", "Cost"];
  return (
    <svg viewBox="0 0 900 48" className="w-full h-auto" aria-hidden>
      {items.map((label, i) => {
        const x = 40 + i * 120;
        return (
          <g key={label}>
            {i < items.length - 1 && (
              <line x1={x + 44} y1={24} x2={x + 76} y2={24} stroke={v2.teal} strokeWidth="2" markerEnd="url(#arrow)" />
            )}
            <rect x={x} y="8" width="88" height="32" fill="none" stroke={v2.line} strokeWidth="1.5" />
            <text x={x + 44} y="28" textAnchor="middle" fill={v2.ink} fontSize="12" fontFamily="Fira Sans">
              {label}
            </text>
          </g>
        );
      })}
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={v2.teal} />
        </marker>
      </defs>
    </svg>
  );
}
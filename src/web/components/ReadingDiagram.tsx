import type { Diagram } from '../../schema/index.ts';

const FIGURE = 'my-4 rounded-xl border border-stone-200 bg-white p-3 shadow-2xs';
const SVG = 'mx-auto h-auto w-full max-w-sm select-none';
const CAPTION = 'mt-1 text-center text-xs text-slate-600';

function readMark(mm: number): string {
  const cm = Math.floor(mm / 10);
  return mm % 10 === 0 ? `${cm}厘米刻线` : `${cm}厘米刻线右边第${mm % 10}条小刻线`;
}

export function MetricRulerDiagram({ diagram }: { diagram: Extract<Diagram, { kind: 'metric_ruler' }> }) {
  const span = diagram.max_cm * 10;
  const x = (mm: number) => 24 + (mm / span) * 280;
  const ends = [diagram.start_mm, diagram.end_mm];
  const description = `尺上每厘米分成10小格。纸条左端对着${readMark(ends[0])}，右端对着${readMark(ends[1])}。`;

  return (
    <figure className={FIGURE}>
      <svg viewBox="0 0 344 125" role="img" aria-label={description} className={SVG}>
        <rect x="13" y="49" width="317" height="62" rx="7" fill="#fef3c7" stroke="#92400e" strokeWidth="1.2" />
        <rect x={x(ends[0])} y="17" width={x(ends[1]) - x(ends[0])}
          height="28" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="1.4" />
        {ends.map((mm, index) => (
          <line key={mm} x1={x(mm)} x2={x(mm)} y1="45" y2="49" stroke="#1e3a8a"
            strokeWidth="1.5" strokeDasharray="3 2" data-object-endpoint={index === 0 ? 'left' : 'right'} />
        ))}
        {Array.from({ length: span + 1 }, (_, mm) => {
          const whole = mm % 10 === 0;
          const half = mm % 10 === 5;
          const markX = x(mm);
          return (
            <g key={mm}>
              <line x1={markX} x2={markX} y1="49" y2={whole ? 74 : half ? 68 : 62}
                stroke="#451a03" strokeWidth={whole ? 1.7 : 1.15} data-ruler-tick-mm={mm} />
              {whole && <text x={markX} y="95" textAnchor="middle" fontSize="16" fill="#451a03">{mm / 10}</text>}
            </g>
          );
        })}
        <text x="319" y="105" textAnchor="middle" fontSize="12" fill="#451a03">cm</text>
      </svg>
      <figcaption className={CAPTION}>刻度尺 · 单位：厘米</figcaption>
    </figure>
  );
}

export function ContourBendsDiagram({ diagram }: { diagram: Extract<Diagram, { kind: 'contour_bends' }> }) {
  const right = diagram.bends_to === 'right';
  const offset = right ? 48 : -48;
  const start = right ? 55 : 104;
  const marker = start + 70 + offset;
  const values = diagram.elevations_m;
  const description = `三条等高线从左到右标着${values.join('、')}米，在中段都向${right ? '右' : '左'}凸出。甲标在中间一条等高线的最凸处。`;
  return (
    <figure className={FIGURE}>
      <svg viewBox="0 0 320 179" role="img" aria-label={description} className={SVG}>
        {values.map((elevation, i) => {
          const x = start + 70 * i;
          const bend = x + offset;
          return (
            <g key={elevation}>
              <path d={`M${x} 27 C${x} 56 ${bend} 62 ${bend} 91 C${bend} 120 ${x} 126 ${x} 157`}
                fill="none" stroke="#6b492c" strokeWidth="2.3" data-contour-elevation={elevation} />
              <text x={x} y="20" textAnchor="middle" fontSize="16" fill="#451a03">{elevation}</text>
            </g>
          );
        })}
        <circle cx={marker} cy="91" r="4.5" fill="#134e4a" stroke="white" strokeWidth="1.5" />
        <text x={marker + (right ? 12 : -12)} y="95" textAnchor={right ? 'start' : 'end'} fontSize="17" fontWeight="bold" fill="#134e4a">甲</text>
      </svg>
      <figcaption className={CAPTION}>局部等高线地形图 · 单位：米</figcaption>
    </figure>
  );
}

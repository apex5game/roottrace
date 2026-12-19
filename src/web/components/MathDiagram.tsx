import React from 'react';
import type { Diagram } from '../../schema/index.ts';
import { ContourBendsDiagram, MetricRulerDiagram } from './ReadingDiagram.tsx';

interface MathDiagramProps {
  diagram: Diagram;
}

const BAR_FILLS: Record<'teal' | 'amber' | 'indigo', { fill: string; stroke: string }> = {
  teal: { fill: '#14b8a6', stroke: '#0f766e' },
  amber: { fill: '#f59e0b', stroke: '#b45309' },
  indigo: { fill: '#6366f1', stroke: '#4338ca' },
};

const LINE_COLORS: Record<'teal' | 'indigo' | 'rose', string> = {
  teal: '#0f766e',
  indigo: '#4338ca',
  rose: '#e11d48',
};

const POINT_COLORS: Record<'red' | 'blue' | 'teal', string> = {
  red: '#e11d48',
  blue: '#2563eb',
  teal: '#0f766e',
};

export const MathDiagram: React.FC<MathDiagramProps> = ({ diagram }) => {
  if (diagram.kind === 'fraction_bar') {
    const width = 440;
    const barLeft = 78;
    const barWidth = 336;
    const rowHeight = 42;
    const height = diagram.bars.length * rowHeight + 24;

    return (
      <figure className="my-4 rounded-xl border border-stone-200 bg-white p-3 shadow-2xs">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto h-auto w-full max-w-md select-none"
          role="img"
          aria-label={diagram.caption ?? '分数等分条形图'}
        >
          {diagram.bars.map((bar, rowIdx) => {
            const y = 14 + rowIdx * rowHeight;
            const cellW = barWidth / bar.totalParts;
            const palette = BAR_FILLS[bar.highlightColor ?? 'teal'];
            return (
              <g key={rowIdx}>
                {bar.label && (
                  <text
                    x={barLeft - 10}
                    y={y + 18}
                    textAnchor="end"
                    fontSize="13"
                    fontWeight="600"
                    fill="#334155"
                  >
                    {bar.label}
                  </text>
                )}
                {Array.from({ length: bar.totalParts }).map((_, idx) => {
                  const isShaded = idx < bar.shadedParts;
                  return (
                    <rect
                      key={idx}
                      x={barLeft + idx * cellW}
                      y={y}
                      width={cellW}
                      height={26}
                      fill={isShaded ? palette.fill : '#f8fafc'}
                      fillOpacity={isShaded ? 0.85 : 1}
                      stroke="#334155"
                      strokeWidth="1.4"
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
        {diagram.caption && (
          <figcaption className="mt-1.5 text-center text-xs text-slate-500">
            {diagram.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (diagram.kind === 'number_line') {
    const width = 460;
    const height = 96;
    const padLeft = 36;
    const padRight = 42;
    const axisY = 54;
    const span = diagram.max - diagram.min;
    const toX = (val: number) => padLeft + ((val - diagram.min) / span) * (width - padLeft - padRight);

    const ticks: number[] = [];
    const count = Math.round(span / diagram.step);
    for (let i = 0; i <= count; i += 1) {
      ticks.push(Number((diagram.min + i * diagram.step).toFixed(4)));
    }

    return (
      <figure className="my-4 rounded-xl border border-stone-200 bg-white p-3 shadow-2xs">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto h-auto w-full max-w-lg select-none"
          role="img"
          aria-label={diagram.caption ?? '数轴示意图'}
        >
          {/* Main axis + right arrow */}
          <line
            x1={padLeft - 14}
            y1={axisY}
            x2={width - padRight + 18}
            y2={axisY}
            stroke="#1e293b"
            strokeWidth="2"
          />
          <polygon
            points={`${width - padRight + 24},${axisY} ${width - padRight + 13},${axisY - 5} ${width - padRight + 13},${axisY + 5}`}
            fill="#1e293b"
          />

          {/* Ticks */}
          {ticks.map((t, idx) => {
            const x = toX(t);
            const isInteger = Number.isInteger(t);
            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={axisY - (isInteger ? 8 : 4)}
                  x2={x}
                  y2={axisY + (isInteger ? 8 : 4)}
                  stroke="#334155"
                  strokeWidth={isInteger ? '1.8' : '1.2'}
                />
                {isInteger && (
                  <text
                    x={x}
                    y={axisY + 24}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="600"
                    fill="#334155"
                  >
                    {t}
                  </text>
                )}
              </g>
            );
          })}

          {/* Highlighted points */}
          {diagram.points.map((pt, idx) => {
            const x = toX(pt.value);
            const fill = POINT_COLORS[pt.color ?? 'red'];
            return (
              <g key={idx}>
                <circle cx={x} cy={axisY} r="5.5" fill={fill} stroke="#ffffff" strokeWidth="1.8" />
                <text
                  x={x}
                  y={axisY - 14}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="700"
                  fill={fill}
                >
                  {pt.showValue ? `${pt.label}(${pt.value})` : pt.label}
                </text>
              </g>
            );
          })}
        </svg>
        {diagram.caption && (
          <figcaption className="mt-1 text-center text-xs text-slate-500">
            {diagram.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (diagram.kind === 'metric_ruler') return <MetricRulerDiagram diagram={diagram} />;
  if (diagram.kind === 'contour_bends') return <ContourBendsDiagram diagram={diagram} />;

  // cartesian_plot
  const size = 300;
  const pad = 28;
  const [xMin, xMax] = diagram.xRange;
  const [yMin, yMax] = diagram.yRange;
  const plotW = size - pad * 2;
  const plotH = size - pad * 2;

  const mapX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => size - pad - ((y - yMin) / (yMax - yMin)) * plotH;

  const xInts: number[] = [];
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += 1) xInts.push(x);
  const yInts: number[] = [];
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += 1) yInts.push(y);

  const originX = mapX(0);
  const originY = mapY(0);
  const clipId = `plot-clip-${xMin}-${xMax}-${yMin}-${yMax}`;

  return (
    <figure className="my-4 rounded-xl border border-stone-200 bg-white p-3 shadow-2xs">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="mx-auto h-auto w-full max-w-[290px] select-none"
        role="img"
        aria-label={diagram.caption ?? '平面直角坐标系图像'}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={pad} y={pad} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        {/* Grid lines */}
        {xInts.map((x) => (
          <line
            key={`gx-${x}`}
            x1={mapX(x)}
            y1={pad}
            x2={mapX(x)}
            y2={size - pad}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}
        {yInts.map((y) => (
          <line
            key={`gy-${y}`}
            x1={pad}
            y1={mapY(y)}
            x2={size - pad}
            y2={mapY(y)}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}

        {/* Coordinate axes */}
        <line
          x1={pad - 6}
          y1={originY}
          x2={size - pad + 10}
          y2={originY}
          stroke="#334155"
          strokeWidth="1.8"
        />
        <polygon
          points={`${size - pad + 15},${originY} ${size - pad + 7},${originY - 4} ${size - pad + 7},${originY + 4}`}
          fill="#334155"
        />
        <text x={size - pad + 12} y={originY + 15} fontSize="12" fontWeight="700" fill="#334155">
          x
        </text>

        <line
          x1={originX}
          y1={size - pad + 6}
          x2={originX}
          y2={pad - 10}
          stroke="#334155"
          strokeWidth="1.8"
        />
        <polygon
          points={`${originX},${pad - 15} ${originX - 4},${pad - 7} ${originX + 4},${pad - 7}`}
          fill="#334155"
        />
        <text x={originX + 8} y={pad - 6} fontSize="12" fontWeight="700" fill="#334155">
          y
        </text>

        {/* Integer axis numbers */}
        {xInts
          .filter((x) => x !== 0)
          .map((x) => (
            <text
              key={`lx-${x}`}
              x={mapX(x)}
              y={originY + 14}
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
            >
              {x}
            </text>
          ))}
        {yInts
          .filter((y) => y !== 0)
          .map((y) => (
            <text
              key={`ly-${y}`}
              x={originX - 7}
              y={mapY(y) + 3.5}
              textAnchor="end"
              fontSize="10"
              fill="#64748b"
            >
              {y}
            </text>
          ))}
        <text x={originX - 6} y={originY + 13} textAnchor="end" fontSize="10" fill="#64748b">
          O
        </text>

        {/* Plotted linear functions */}
        <g clipPath={`url(#${clipId})`}>
          {diagram.lines.map((ln, idx) => {
            const yAtMin = ln.slope * xMin + ln.intercept;
            const yAtMax = ln.slope * xMax + ln.intercept;
            const stroke = LINE_COLORS[ln.color ?? 'teal'];
            return (
              <line
                key={idx}
                x1={mapX(xMin)}
                y1={mapY(yAtMin)}
                x2={mapX(xMax)}
                y2={mapY(yAtMax)}
                stroke={stroke}
                strokeWidth="2.4"
                strokeDasharray={ln.style === 'dashed' ? '6 4' : undefined}
              />
            );
          })}
        </g>

        {/* Marked points */}
        {(diagram.points ?? []).map((pt, idx) => {
          const cx = mapX(pt.x);
          const cy = mapY(pt.y);
          return (
            <g key={idx}>
              <line
                x1={cx}
                y1={cy}
                x2={cx}
                y2={originY}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line
                x1={cx}
                y1={cy}
                x2={originX}
                y2={cy}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle cx={cx} cy={cy} r="4.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
              {pt.label && (
                <text
                  x={cx + 7}
                  y={cy - 6}
                  fontSize="11"
                  fontWeight="700"
                  fill="#be123c"
                >
                  {pt.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {diagram.caption && (
        <figcaption className="mt-1 text-center text-xs text-slate-500">
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  );
};

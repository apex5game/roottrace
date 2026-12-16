import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface Segment {
  kind: 'text' | 'inline-math' | 'block-math';
  value: string;
}

function splitMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null = null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ kind: 'text', value: input.slice(lastIdx, match.index) });
    }
    if (match[1] !== undefined) {
      segments.push({ kind: 'block-math', value: match[1] });
    } else if (match[2] !== undefined) {
      segments.push({ kind: 'inline-math', value: match[2] });
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIdx) });
  }
  return segments;
}

/** `**bold**` markers outside formulas; only honoured when they pair up, else shown as typed. */
function countBoldMarkers(segments: Segment[]): number {
  return segments
    .filter((seg) => seg.kind === 'text')
    .reduce((n, seg) => n + (seg.value.match(/\*\*/g) ?? []).length, 0);
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const rendered = useMemo(() => {
    const segments = splitMathSegments(text);
    const useBold = countBoldMarkers(segments) % 2 === 0;
    let bold = false;
    const out: React.ReactNode[] = [];
    const push = (node: React.ReactNode, key: string) => {
      out.push(bold ? <strong key={key}>{node}</strong> : <React.Fragment key={key}>{node}</React.Fragment>);
    };
    segments.forEach((seg, i) => {
      if (seg.kind === 'text') {
        const parts = useBold ? seg.value.split('**') : [seg.value];
        parts.forEach((part, j) => {
          if (j > 0) bold = !bold;
          if (part) push(part, `${i}-${j}`);
        });
        return;
      }
      const html = katex.renderToString(seg.value, {
        displayMode: seg.kind === 'block-math',
        throwOnError: false,
        strict: 'ignore',
      });
      push(
        <span
          className={seg.kind === 'block-math' ? 'my-2 block overflow-x-auto' : 'mx-0.5 inline-block align-middle'}
          dangerouslySetInnerHTML={{ __html: html }}
        />,
        `${i}`,
      );
    });
    return out;
  }, [text]);

  return <span className={className}>{rendered}</span>;
};

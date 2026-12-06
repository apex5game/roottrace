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

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const rendered = useMemo(() => {
    const segments = splitMathSegments(text);
    return segments.map((seg, i) => {
      if (seg.kind === 'text') {
        return <React.Fragment key={i}>{seg.value}</React.Fragment>;
      }
      const html = katex.renderToString(seg.value, {
        displayMode: seg.kind === 'block-math',
        throwOnError: false,
        strict: 'ignore',
      });
      return (
        <span
          key={i}
          className={seg.kind === 'block-math' ? 'my-2 block overflow-x-auto' : 'mx-0.5 inline-block align-middle'}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
};

// Virtual modules served by scripts/vite-question-bank-plugin.ts.
declare module 'virtual:rt-questions/*' {
  import type { Question } from '../../schema/index.ts';
  const questions: Question[];
  export default questions;
}

declare module 'virtual:rt-question-index' {
  const index: {
    total: number;
    bySubject: Partial<Record<import('../../schema/index.ts').SubjectId, number>>;
    byTopic: Record<string, number>;
  };
  export default index;
}

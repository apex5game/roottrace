// Virtual modules served by scripts/vite-question-bank-plugin.ts.
declare module 'virtual:rt-questions/*' {
  import type { Question } from '../../schema/index.ts';
  /** Without explanation texts and `math_check`: see questionBank.ts. */
  const questions: Question[];
  export default questions;
}

declare module 'virtual:rt-study-guides/*' {
  import type { StudyGuide } from '../../schema/index.ts';
  /** Lessons of one subject, keyed by topic id. */
  const studyGuides: Record<string, StudyGuide>;
  export default studyGuides;
}

declare module 'virtual:rt-explanations/*' {
  import type { QuestionDeepExplanation } from '../../schema/index.ts';
  /** Explanation texts of one subject's questions, keyed by question id. */
  const texts: Record<string, Partial<QuestionDeepExplanation>>;
  export default texts;
}

declare module 'virtual:rt-topics' {
  import type { Topic } from '../../schema/index.ts';
  /** All topics without `study_guide` (see questionBank.ts getStudyGuide). */
  const topics: Topic[];
  export default topics;
}

declare module 'virtual:rt-question-index' {
  const index: {
    total: number;
    bySubject: Partial<Record<import('../../schema/index.ts').SubjectId, number>>;
    byTopic: Record<string, number>;
  };
  export default index;
}

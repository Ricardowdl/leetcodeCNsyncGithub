import { Question } from './Question';

export class Distribution {
  lang: string;
  distribution: [string, number];
}

export class Submission {
  runtime: number | string;
  runtimeDisplay?: string;
  runtimePercentile: number;
  runtimeDistribution?: Distribution;
  memory: number | string;
  memoryDisplay?: string;
  memoryPercentile: number;
  memoryDistribution?: Distribution;
  code: string;
  timestamp: number;
  statusCode?: number;
  lang: string | {
    name: string;
    verboseName: string;
  };
  question: Question;
  notes?: string;
  topicTags?: { tagId: string; slug: string; name: string }[];
  runtimeError?: string;
  compileError?: string;
  lastTestcase?: string;
  user?: {
    username: string;
    profile: {
      realName: string;
      userAvatar: string;
    };
  };
}

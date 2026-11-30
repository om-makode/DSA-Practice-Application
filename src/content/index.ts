import raw from './generated/content.json';
import type { Content, Guide, PlanWeek, Problem, Template, Topic } from './types';

export * from './types';

export const content = raw as unknown as Content;

const problemBySlug = new Map<string, Problem>(content.problems.map((p) => [p.slug, p]));
const topicById = new Map<string, Topic>(content.topics.map((t) => [t.id, t]));
const templateById = new Map<string, Template>(content.templates.map((t) => [t.id, t]));
const weekByNumber = new Map<number, PlanWeek>(content.weeks.map((w) => [w.week, w]));
const guideById = new Map<string, Guide>(content.guides.map((g) => [g.id, g]));

export const getProblem = (slug: string) => problemBySlug.get(slug);
export const getTopic = (id: string) => topicById.get(id);
export const getTemplate = (id: string) => templateById.get(id);
export const getWeek = (n: number) => weekByNumber.get(n);
export const getGuide = (id: string) => guideById.get(id);

export const SHEET_NAMES: Record<number, string> = {
  4: 'Foundations',
  5: 'Backtracking, Trees & Graphs',
  6: 'DP, Greedy & Advanced',
};

export const DIFFICULTY_LABEL: Record<Problem['difficulty'], string> = {
  E: 'Easy',
  M: 'Medium',
  H: 'Hard',
};

export const DIFFICULTY_ORDER: Record<Problem['difficulty'], number> = { E: 0, M: 1, H: 2 };

/** Order of each problem in the sheets (used for "sheet order" sorting). */
export const sheetOrder = new Map<string, number>(content.problems.map((p, i) => [p.slug, i]));

export const neetcodeVideoUrl = (p: Problem) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`neetcode ${p.number} ${p.title}`)}`;

export const NEETCODE_PRACTICE_URL = 'https://neetcode.io/practice';

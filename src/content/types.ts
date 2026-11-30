export type Difficulty = 'E' | 'M' | 'H';

export interface Problem {
  slug: string;
  number: number;
  title: string;
  url: string;
  difficulty: Difficulty;
  core: boolean;
  premium: boolean;
  hint: string;
  /** First id is the main topic; more ids when the problem appears in several sheets. */
  topicIds: string[];
}

export interface Topic {
  id: string;
  sheet: number;
  section: number;
  title: string;
  subtitle: string | null;
  weeks: number[];
  notesMd: string;
  templateIds: string[];
  problemSlugs: string[];
}

export interface Template {
  id: string;
  title: string;
  code: string;
  source: string;
}

export interface PlanWeek {
  week: number;
  pattern: string;
  sheetRef: string;
  target: string;
  targetCount: number | null;
  milestone: string;
  topicIds: string[];
}

export interface Checkpoint {
  afterWeek: number | null;
  title: string;
  milestone: string;
}

export interface MonthlyTarget {
  month: number;
  totalLabel: string;
  total: number | null;
  mediums: number | null;
  hards: number | null;
  contest: string;
}

export interface ChecklistItem {
  id: string;
  group: string;
  text: string;
}

export interface Guide {
  id: string;
  title: string;
  md: string;
}

export interface Content {
  generatedAt: string;
  counts: { problems: number; core: number; topics: number; weeks: number };
  topics: Topic[];
  problems: Problem[];
  templates: Template[];
  weeks: PlanWeek[];
  checkpoints: Checkpoint[];
  monthlyTargets: MonthlyTarget[];
  dailyScheduleMd: string;
  checklist: ChecklistItem[];
  guides: Guide[];
}

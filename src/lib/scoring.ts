/** One entry per question: the option picked (0 is the right one), or null if not answered. */
export type Answers = (number | null)[];

export const QUESTIONS = 20;
export const PASS = 16;

export const blank = (): Answers => Array<null>(QUESTIONS).fill(null);
export const isRight = (answer: number | null | undefined): boolean => answer === 0;
export const score = (answers: Answers): number => answers.filter(isRight).length;
export const isDone = (answers: Answers | undefined): boolean =>
  answers !== undefined && score(answers) >= PASS;

/** Clears only the wrong answers, so they can be tried again. */
export const retryMissed = (answers: Answers): Answers =>
  answers.map((answer) => (isRight(answer) ? answer : null));

/** Answers given while the server was unreachable win over the saved ones. */
export const merge = (local: Answers, saved: Answers): Answers =>
  local.map((answer, index) => answer ?? saved[index] ?? null);

/** The topic to continue with: the unfinished one with the most answers, or else the first. */
export const nextTopic = (ids: string[], saved: Record<string, Answers>): string | undefined => {
  const given = (id: string) => saved[id]?.filter((answer) => answer !== null).length ?? 0;
  return ids.filter((id) => !isDone(saved[id])).toSorted((a, b) => given(b) - given(a))[0];
};

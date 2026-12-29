/**
 * Answer checking for every exercise type, plus the small deterministic
 * helpers the renderers use (shuffles, model answers).
 */
import type { Language } from '../i18n/languages';
import { pick } from '../content/types';
import { runPython } from './python';
import type {
  ChooseExercise,
  Exercise,
  FillBlankExercise,
  FixCodeExercise,
  OrderLinesExercise,
  PredictOutputExercise,
  WriteCodeExercise,
} from './types';

/** Small FNV-1a hash, used to seed shuffles so an exercise always looks the same. */
export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Deterministic Fisher–Yates shuffle. */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const out = items.slice();
  let a = seed || 1;
  for (let i = out.length - 1; i > 0; i -= 1) {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    const j = ((t ^ (t >>> 14)) >>> 0) % (i + 1);
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

/** Shuffle the indices of a line set, never returning the correct order as-is. */
export function shuffledLineOrder(exercise: OrderLinesExercise): number[] {
  const indices = exercise.lines.map((_, i) => i);
  let out = seededShuffle(indices, hashString(`${exercise.id}:lines`));
  if (out.length > 1 && out.every((value, i) => value === exercise.correctOrder[i])) {
    out = [...out.slice(1), out[0]];
  }
  return out;
}

/** Trailing whitespace and blank lines do not matter for compared code. */
export function normaliseCode(code: string): string {
  return code
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\t/g, '    ').replace(/\s+$/, ''))
    .filter((line) => line.trim() !== '')
    .map((line) => {
      const indent = line.length - line.trimStart().length;
      const body = line.trim().replace(/ +/g, ' ');
      return ' '.repeat(indent) + body;
    })
    .join('\n');
}

/** Compare printed output ignoring trailing spaces at line ends. */
export function normaliseOutput(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .trim();
}

export function checkChoose(exercise: ChooseExercise, pickedId: string | null): boolean {
  return pickedId !== null && pickedId === exercise.correctOptionId;
}

export function checkFillBlank(exercise: FillBlankExercise, word: string | null): boolean {
  if (word === null) return false;
  return exercise.answers.includes(word.trim());
}

export function checkOrderLines(exercise: OrderLinesExercise, order: number[]): boolean {
  return order.length === exercise.correctOrder.length && order.every((line, i) => line === exercise.correctOrder[i]);
}

export function checkPredictOutput(exercise: PredictOutputExercise, answer: string): boolean {
  const given = normaliseOutput(answer);
  return exercise.acceptedOutputs.some((accepted) => normaliseOutput(accepted) === given);
}

/**
 * A fix counts when it matches the model solution (ignoring layout) or when
 * it runs cleanly and prints exactly what the model solution prints.
 */
export function checkFixCode(exercise: FixCodeExercise, code: string): boolean {
  if (normaliseCode(code) === normaliseCode(exercise.solution)) return true;
  const run = runPython(code, exercise.stdin);
  if (!run.ok) return false;
  const model = runPython(exercise.solution, exercise.stdin);
  return model.ok && run.stdout === model.stdout;
}

export interface ModelAnswer {
  text: string;
  /** True for code or program output, which is shown in a code block. */
  code: boolean;
}

/** The answer shown after a wrong attempt. `null` when the type needs none. */
export function getModelAnswer(exercise: Exercise, lang: Language): ModelAnswer | null {
  switch (exercise.type) {
    case 'choose': {
      const option = exercise.options.find((o) => o.id === exercise.correctOptionId);
      return option ? { text: pick(option.text, lang), code: option.code === true } : null;
    }
    case 'fillBlank':
      return { text: exercise.answers[0] ?? '', code: true };
    case 'orderLines':
      return { text: exercise.correctOrder.map((i) => exercise.lines[i]).join('\n'), code: true };
    case 'matchPairs':
      return null;
    case 'predictOutput':
      return { text: exercise.acceptedOutputs[0] ?? '', code: true };
    case 'fixCode':
      return { text: exercise.solution, code: true };
    case 'writeCode':
      return { text: exercise.modelSolution, code: true };
    default:
      return null;
  }
}

/** Localized left/right text of a match-pair row. */
export function pairTexts(
  pair: { left: Record<Language, string> | string; right: Record<Language, string> | string },
  lang: Language,
): { left: string; right: string } {
  const read = (value: Record<Language, string> | string) =>
    typeof value === 'string' ? value : pick(value, lang);
  return { left: read(pair.left), right: read(pair.right) };
}

export type { WriteCodeExercise };

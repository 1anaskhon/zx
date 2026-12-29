/**
 * Exercise engine — type contracts.
 *
 * Content is data-only so exercises can be authored, validated and translated
 * without UI code. Each type is rendered by a component registered in
 * `EXERCISE_REGISTRY` (see `src/engine/index.ts`).
 *
 * Code always stays in English (`code`, option `code`, `starterCode`), while
 * instructions and hints use `Localized` text.
 */
import type { ExerciseType, Localized } from '../content/types';

export interface ExerciseBase {
  id: string;
  /** Lesson this exercise belongs to (matches `LessonMeta.id`). */
  lessonId: string;
  type: ExerciseType;
  /** Instruction shown above the exercise. */
  prompt: Localized;
  /** Optional short hint revealed after a wrong answer. */
  hint?: Localized;
  /** Optional step-by-step hints revealed on request, hardest last. */
  hints?: Localized[];
}

/** 1. Pick the right answer from a list. */
export interface ChooseExercise extends ExerciseBase {
  type: 'choose';
  options: Array<{ id: string; text: Localized<string>; code?: boolean }>;
  correctOptionId: string;
}

/** 2. Fill the gap in a code line from a word bank. */
export interface FillBlankExercise extends ExerciseBase {
  type: 'fillBlank';
  /** Code split around the gap, e.g. ["print(", ")"] with the gap between. */
  parts: [string, string];
  /** Accepted answers for the gap (first one is the model answer). */
  answers: string[];
  bank: string[];
}

/** 3. Put shuffled code lines in the right order. */
export interface OrderLinesExercise extends ExerciseBase {
  type: 'orderLines';
  lines: string[];
  /** Correct order as indices into `lines`. */
  correctOrder: number[];
}

/** 4. Match pairs (term ↔ meaning, code ↔ output). Both sides are localized. */
export interface MatchPairsExercise extends ExerciseBase {
  type: 'matchPairs';
  pairs: Array<{ id: string; left: Localized<string>; right: Localized<string>; code?: boolean }>;
}

/** 5. Predict what a snippet prints. */
export interface PredictOutputExercise extends ExerciseBase {
  type: 'predictOutput';
  code: string;
  acceptedOutputs: string[];
  /** Optional stdin lines for the snippet. */
  stdin?: string;
}

/** 6. Fix the bug in a snippet. */
export interface FixCodeExercise extends ExerciseBase {
  type: 'fixCode';
  brokenCode: string;
  /** The corrected code; compared after whitespace normalisation, or by output. */
  solution: string;
  /** Optional stdin lines for the snippet. */
  stdin?: string;
}

/** 7. Write a short program from scratch. */
export interface WriteCodeExercise extends ExerciseBase {
  type: 'writeCode';
  starterCode: string;
  /**
   * Plain Python assertions executed after the learner's program runs. Inside
   * a test, `output` holds the printed text without the final newline.
   */
  tests: string[];
  modelSolution: string;
  /** Optional stdin lines for the program. */
  stdin?: string;
}

export type Exercise =
  | ChooseExercise
  | FillBlankExercise
  | OrderLinesExercise
  | MatchPairsExercise
  | PredictOutputExercise
  | FixCodeExercise
  | WriteCodeExercise;

export interface ExerciseResult {
  exerciseId: string;
  correct: boolean;
  /** True when the learner made at least one wrong attempt on this exercise. */
  neededHelp: boolean;
}

/** What every exercise renderer receives from the lesson player. */
export interface ExerciseRendererProps<E extends Exercise = Exercise> {
  exercise: E;
  /** True after the answer was submitted; the renderer must not accept new input. */
  locked: boolean;
  onAnswer: (result: ExerciseResult) => void;
}

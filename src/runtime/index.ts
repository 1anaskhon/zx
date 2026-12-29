/**
 * Code execution runtimes — contracts only (Phase 1).
 *
 * Later phases add the workers in this folder:
 *   python.worker.ts      Pyodide inside a Web Worker
 *   javascript.worker.ts  Sandboxed Web Worker
 *   html.worker.ts        Sandboxed <iframe>
 *   judge0.ts             Self-hosted Judge0 (Java, C#, C++)
 */
import type { CourseId } from '../content/types';

export type RuntimeId = 'pyodide-worker' | 'js-worker' | 'html-iframe' | 'judge0';

export const COURSE_RUNTIMES: Record<CourseId, RuntimeId> = {
  python: 'pyodide-worker',
  javascript: 'js-worker',
  html: 'html-iframe',
  java: 'judge0',
  csharp: 'judge0',
  cpp: 'judge0',
};

export interface CodeRunRequest {
  runtime: RuntimeId;
  /** Source code written by the learner. Keywords stay in English. */
  code: string;
  /** Optional stdin lines for programs that call input() / read. */
  stdin?: string;
  timeoutMs?: number;
}

export interface CodeRunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  /** Compiler / interpreter messages, if any. */
  diagnostics?: string;
  timedOut: boolean;
}

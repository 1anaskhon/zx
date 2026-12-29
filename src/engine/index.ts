/**
 * Exercise engine registry.
 *
 * Each of the seven exercise types has one renderer, registered here, so the
 * lesson player can look a component up by `exercise.type` without any switch
 * statements.
 */
import type { ComponentType } from 'react';
import {
  ChooseRenderer,
  FillBlankRenderer,
  FixCodeRenderer,
  MatchPairsRenderer,
  OrderLinesRenderer,
  PredictOutputRenderer,
  WriteCodeRenderer,
} from '../components/exercise';
import type { ExerciseType } from '../content/types';
import type { ExerciseRendererProps } from './types';

export * from './check';
export * from './python';
export * from './types';

export interface ExerciseTypeInfo {
  type: ExerciseType;
  /** Internal label for tooling and authoring (not shown in the UI). */
  label: string;
  /** Component that renders and checks this type of exercise. */
  component: ComponentType<ExerciseRendererProps>;
}

export const EXERCISE_REGISTRY: Record<ExerciseType, ExerciseTypeInfo> = {
  choose: {
    type: 'choose',
    label: 'Choose the answer',
    component: ChooseRenderer as unknown as ComponentType<ExerciseRendererProps>,
  },
  fillBlank: {
    type: 'fillBlank',
    label: 'Fill in the blank',
    component: FillBlankRenderer as unknown as ComponentType<ExerciseRendererProps>,
  },
  orderLines: {
    type: 'orderLines',
    label: 'Order the lines',
    component: OrderLinesRenderer as unknown as ComponentType<ExerciseRendererProps>,
  },
  matchPairs: {
    type: 'matchPairs',
    label: 'Match the pairs',
    component: MatchPairsRenderer as unknown as ComponentType<ExerciseRendererProps>,
  },
  predictOutput: {
    type: 'predictOutput',
    label: 'Predict the output',
    component: PredictOutputRenderer as unknown as ComponentType<ExerciseRendererProps>,
  },
  fixCode: {
    type: 'fixCode',
    label: 'Fix the code',
    component: FixCodeRenderer as unknown as ComponentType<ExerciseRendererProps>,
  },
  writeCode: {
    type: 'writeCode',
    label: 'Write the code',
    component: WriteCodeRenderer as unknown as ComponentType<ExerciseRendererProps>,
  },
};

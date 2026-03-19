export type AppStep =
  | 'step1_input'
  | 'step1_streaming'
  | 'step1_done'
  | 'step2_input'
  | 'step2_streaming'
  | 'step2_done';

export interface AnalysisResult {
  rawText: string;
  sections: Record<string, string>;
}

export interface GenerationResult {
  rawText: string;
  sections: Record<string, string>;
}

export interface AppState {
  step: AppStep;
  referenceScript: string;
  analysis: AnalysisResult | null;
  newTitle: string;
  generation: GenerationResult | null;
}

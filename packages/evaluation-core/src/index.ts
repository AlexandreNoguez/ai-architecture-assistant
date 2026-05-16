export interface EvaluationCase {
  id: string;
  input: string;
  expected: string;
}

export interface EvaluationRunner {
  run(cases: EvaluationCase[]): Promise<void>;
}

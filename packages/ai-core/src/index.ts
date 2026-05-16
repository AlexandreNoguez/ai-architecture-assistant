export interface LlmProvider {
  complete(prompt: string): Promise<string>;
}

export interface EmbeddingsProvider {
  embed(input: string): Promise<number[]>;
}

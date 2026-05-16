export interface AgentTask {
  id: string;
  type: string;
}

export interface AgentRunner {
  run(task: AgentTask): Promise<void>;
}

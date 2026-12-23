export interface BankTestCase {
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

export interface BankProblem {
  title: string;
  topic: string;
  difficulty: string;
  description: string;
  constraints: string;
  explanation: string;
  sample: BankTestCase;
  testCases: BankTestCase[];
  unreadableTestCount: number;
}

interface TestOutput {
  isHidden: boolean;
  status: string;
  stdout: string | null;
  stderr: string | null;
  compileOutput: string | null;
}

export function hideTestOutput(result: TestOutput) {
  if (!result.isHidden) {
    return { stdout: result.stdout, stderr: result.stderr, compileOutput: result.compileOutput };
  }

  return {
    stdout: null,
    stderr: null,
    compileOutput: result.status === 'COMPILATION_ERROR' ? result.compileOutput : null,
  };
}

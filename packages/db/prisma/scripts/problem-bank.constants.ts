export const PROBLEM_BANK_DIRECTORY = '../../../../docs/problem-bank';

export const PROBLEM_DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const;

export const MIN_READABLE_TEST_CASES = 3;

export const NO_INPUT_TEXT = 'No input';

export const PROBLEM_HEADING = /^##\s+Problem\s+\d+\s*:\s*(.+)$/gim;

export const LINE_SEPARATOR = /\s+\/(?:\s+|$)/g;

export const TEXT_BETWEEN_VALUES = /^(?:\s|\/|,|and|followed by)*$/;

export const PLAIN_OUTPUT = /^(?:\S+|-?\d+(?: -?\d+)*)$/;

export const NOTATION_CHARACTERS = ['[', ',', ';', '='] as const;

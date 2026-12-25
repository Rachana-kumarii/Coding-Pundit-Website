export const INSTITUTE_EMAIL_DOMAIN = 'nitap.ac.in';
export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 128;
export const MIN_FULL_NAME_LENGTH = 2;
export const MAX_FULL_NAME_LENGTH = 100;

export const BRANCH_CODES = ['CS', 'EC', 'EE', 'ME', 'CE', 'BT'] as const;
export const STUDY_YEARS = ['1', '2', '3', '4'] as const;
export const ROLL_NUMBER_PATTERN = new RegExp(`^(${BRANCH_CODES.join('|')})\\d{2}[A-Z]\\d{3}$`);
export const ROLL_NUMBER_EXAMPLE = 'CS24B029';

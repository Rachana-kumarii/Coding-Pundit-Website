export const BULK_UPLOAD_SAMPLE_CSV = `title,slug,description,difficulty,constraints,timeLimitMs,memoryLimitKB,examples,testCases,tags
"Two Sum","two-sum","Given an array of integers nums and an integer target, return the indices of the two numbers that add up to the target.","EASY","2 <= nums.length <= 10000",2000,128000,"[{""input"":""nums = [2,7,11,15], target = 9"",""output"":""[0,1]"",""explanation"":""nums[0] + nums[1] = 9"",""order"":0}]","[{""input"":""nums = [2,7,11,15], target = 9"",""expectedOutput"":""[0,1]"",""isHidden"":false,""points"":1,""order"":0}]","[""arrays"",""hashing""]"`;

export const BULK_UPLOAD_TEXT = {
  title: 'Bulk Upload Problems',
  description: (maxProblems: number) =>
    `Upload multiple coding problems using a CSV or JSON file. Maximum ${maxProblems} problems per upload.`,
  chooseFile: 'Choose a CSV or JSON file',
  downloadSampleCsv: 'Download sample CSV',
  maxFileSize: (megabytes: number) => `Maximum file size: ${megabytes} MB`,
  fileSizeError: (megabytes: number) => `File size must not exceed ${megabytes} MB.`,
  requestTooLarge: 'These problems are too large to upload together. Split the file and try again.',
  uploaded: (count: number) =>
    `${count} ${count === 1 ? 'problem' : 'problems'} uploaded successfully.`,
  maxProblemsError: (maxProblems: number) =>
    `Maximum ${maxProblems} problems can be uploaded at once.`,
  invalidFile: 'Unable to read this file. Please check its format.',
  invalidJson: 'The selected file contains invalid JSON.',
  invalidJsonStructure: 'JSON must contain an array of problems or a "problems" array.',
  noRows: 'The selected file contains no problem rows.',
  unsupportedFile: 'Please select a CSV or JSON file.',
  reading: 'Reading and validating problems...',
  uploadFailed: 'Upload failed. Please check the problems and try again.',
  cancel: 'Cancel',
  uploading: 'Uploading...',
  uploadButton: (count: number) => `Upload ${count} Valid Problems`,
  uploadNote: 'Only valid problems will be uploaded. Invalid rows will be skipped.',
  preview: {
    total: 'Total',
    valid: 'Valid',
    errors: 'Errors',
    title: 'Title',
    slug: 'Slug',
    difficulty: 'Difficulty',
    validProblems: (count: number) => `Valid problems (${count})`,
    rowsWithErrors: (count: number) => `Rows with errors (${count})`,
    row: (rowNumber: number, title?: string) => `Row ${rowNumber}${title ? ` — ${title}` : ''}`,
  },
  csv: {
    unclosedQuote: 'CSV contains an unclosed quoted value.',
    missingHeader: 'CSV header row is missing.',
    missingHeaderAndRows: 'CSV must contain a header and at least one problem row.',
    emptyHeader: 'CSV contains an empty column header.',
    duplicateHeaders: 'CSV contains duplicate column headers.',
    tooManyValues: 'Row contains more values than the CSV header.',
    invalidJsonValue: (field: string) => `${field}: Invalid JSON value.`,
    invalidNumber: (field: string) => `${field}: Must be a valid number.`,
    duplicateSlug: (slug: string) => `Duplicate slug "${slug}" in this file.`,
  },
  invalidJsonRow: 'Each JSON row must be a problem object.',
} as const;

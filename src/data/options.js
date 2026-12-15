import { destinations } from './destinations';

/** Shared option lists for filters and forms. */
export const countries = destinations.map((d) => d.name);
export const degreeLevels = ['Diploma', "Bachelor's", "Master's", 'PhD'];
export const subjects = ['Business', 'Computer Science', 'Engineering', 'Medicine', 'Arts', 'Social Sciences'];
export const studyModes = ['On campus', 'Online'];
export const intakes = ['January / February', 'May', 'September / October'];
export const fundingTypes = ['Fully funded', 'Partial funding', 'Tuition waiver'];
export const educationLevels = ['Intermediate / A Levels', "Bachelor's (in progress)", "Bachelor's completed", "Master's completed", 'Other'];

/** Budget bands for the program finder (tuition per year, in USD). */
export const budgets = [
  { value: '', label: 'Any budget' },
  { value: '10000', label: 'Up to $10,000 / year' },
  { value: '20000', label: 'Up to $20,000 / year' },
  { value: '35000', label: 'Up to $35,000 / year' },
  { value: '60000', label: 'Up to $60,000 / year' },
];

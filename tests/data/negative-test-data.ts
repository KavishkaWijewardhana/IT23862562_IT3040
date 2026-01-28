import { TestCase } from '../helpers/test-utils';

/**
 * Negative Functional Test Cases (Neg_Fun_0001 to Neg_Fun_0010)
 */
export const negativeTestCases: TestCase[] = [
  {
    tcId: 'Neg_Fun_0001',
    testName: 'Joined words without spaces short fail',
    inputLengthType: 'S',
    input: 'mageammagedaraenawa',
    expectedOutput: 'මගේඅම්මාගෙදරඑනවා',
    category: 'Word combination / phrase pattern',
    subCategory: 'Simple sentence',
    description: 'No spaces caused words to merge incorrectly. Output garbled.'
  },
  {
    tcId: 'Neg_Fun_0002',
    testName: 'Slang phrase medium fail',
    inputLengthType: 'M',
    input: 'supiri da ada dawasa?',
    expectedOutput: 'සුපිරි ද අද දවස?',
    category: 'Slang / informal language',
    subCategory: 'Interrogative (question)',
    description: 'Slang words not separated properly. Spacing messed up in output.'
  },
  {
    tcId: 'Neg_Fun_0003',
    testName: 'Typo-heavy complex long fail',
    inputLengthType: 'L',
    input: 'api offic giya kalin, oyaa enna hadanne na nisa api kalin yanna epa kiyala hithuwa.',
    expectedOutput: 'අපි ඔෆිස් ගියා කලින්, ඔයා එන්න හදන්නේ නෑ නිසා අපි කලින් යන්න එපා කියලා හිතුවා.',
    category: 'Typographical error handling',
    subCategory: 'Complex sentence',
    description: 'Typos like "offic" and "hadanne" caused incorrect merges and word breaks.'
  },
  {
    tcId: 'Neg_Fun_0004',
    testName: 'Extra multiple spaces medium fail',
    inputLengthType: 'M',
    input: 'mama     office     yanawa.',
    expectedOutput: 'මම ඔෆිස් යනවා.',
    category: 'Formatting (spaces / line breaks / paragraph)',
    subCategory: 'Simple sentence',
    description: 'Multiple spaces not cleaned up. Appeared in output breaking readability.'
  },
  {
    tcId: 'Neg_Fun_0005',
    testName: 'Informal slang short fail',
    inputLengthType: 'S',
    input: 'ela machan supiri da?',
    expectedOutput: 'එල මචන් සුපිරි ද?',
    category: 'Slang / informal language',
    subCategory: 'Simple sentence',
    description: 'Slang phrase joined incorrectly without proper spacing.'
  },
  {
    tcId: 'Neg_Fun_0006',
    testName: 'Empty input handling fail',
    inputLengthType: 'S',
    input: '',
    expectedOutput: '',
    category: 'Empty/cleared input handling',
    subCategory: 'Simple sentence',
    description: 'System did not handle empty input properly. Unexpected text appeared.'
  },
  {
    tcId: 'Neg_Fun_0007',
    testName: 'Heavy mixed English abbreviations fail',
    inputLengthType: 'M',
    input: 'mata ASAP PIN denna oone VIP party ekata.',
    expectedOutput: 'මට ASAP PIN දෙන්න ඕනේ VIP party එකට.',
    category: 'Mixed Singlish + English',
    subCategory: 'Imperative (command)',
    description: 'Abbreviations like ASAP and PIN garbled or joined incorrectly.'
  },
  {
    tcId: 'Neg_Fun_0008',
    testName: 'Heavy punctuation short fail',
    inputLengthType: 'S',
    input: '!!! help oone da ???!!!',
    expectedOutput: '!!! හෙල්ප් ඕනේ ද ???!!!',
    category: 'Punctuation / numbers',
    subCategory: 'Interrogative (question)',
    description: 'Multiple punctuation marks caused spacing and formatting issues in output.'
  },
  {
    tcId: 'Neg_Fun_0009',
    testName: 'Units with numbers medium fail',
    inputLengthType: 'M',
    input: '5 kg sugar saha 1.5 l milk.',
    expectedOutput: '5 kg sugar සහ 1.5 l milk.',
    category: 'Punctuation / numbers',
    subCategory: 'Compound sentence',
    description: 'Units and numbers mixed incorrectly with Sinhala words.'
  },
  {
    tcId: 'Neg_Fun_0010',
    testName: 'Slang + typo long fail',
    inputLengthType: 'L',
    input: 'ado machan, mata kalin trip hadanna amathaka una kiyapan da? (typos)',
    expectedOutput: 'අඩෝ මචන්, මට කලින් trip හදන්න අමතක උනා කියපන් ද?',
    category: 'Slang / informal language',
    subCategory: 'Complex sentence',
    description: 'Slang + typos caused major merging and wrong word breaks in long input.'
  }
];

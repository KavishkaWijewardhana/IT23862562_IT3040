import { TestCase } from '../helpers/test-utils';

/**
 * Positive Functional Test Cases (Pos_Fun_0001 to Pos_Fun_0024)
 */
export const positiveTestCases: TestCase[] = [
  {
    tcId: 'Pos_Fun_0001',
    testName: 'Basic everyday short phrase',
    inputLengthType: 'S',
    input: 'Mage amma ada gedara enawa.',
    expectedOutput: 'මගේ අම්මා අද ගෙදර එනවා.',
    category: 'Daily language usage',
    subCategory: 'Simple sentence',
    description: 'Meaning preserved perfectly. Natural Sinhala spelling. No unexpected changes.'
  },
  {
    tcId: 'Pos_Fun_0002',
    testName: 'Compound sentence with morning greeting',
    inputLengthType: 'M',
    input: 'suba udhaesanak, mata ehema karanna oone na. api kalin balamu.',
    expectedOutput: 'සුභ උදෑසනක්, මට එහෙම කරන්න ඕනේ නෑ. අපි කලින් බලමු.',
    category: 'Greeting / request / response',
    subCategory: 'Compound sentence',
    description: 'Both parts joined correctly. Greeting preserved. Smooth conversion for medium length.'
  },
  {
    tcId: 'Pos_Fun_0003',
    testName: 'Complex sentence with condition and future plan',
    inputLengthType: 'L',
    input: 'oyaa enna kalin mata poddak wait karanna oone, vahina ena nisa api kalin yanna epa kiyala hithuwa. passe gedara ennam.',
    expectedOutput: 'ඔයා එන්න කලින් මට පොඩ්ඩක් වේට් කරන්න ඕනේ, වහින එන නිසා අපි කලින් යන්න එපා කියලා හිතුවා. පස්සේ ගෙදර එන්නම්.',
    category: 'Daily language usage',
    subCategory: 'Complex sentence',
    description: 'Cause-effect and future tense handled well. Long input stable. Sentence fully meaningful.'
  },
  {
    tcId: 'Pos_Fun_0004',
    testName: 'Short polite question about well-being',
    inputLengthType: 'S',
    input: 'oyaata ada kohomada ?',
    expectedOutput: 'ඔයාට අද කොහොමද ?',
    category: 'Greeting / request / response',
    subCategory: 'Interrogative (question)',
    description: 'Question form correct. Greeting preserved. Clear meaning.'
  },
  {
    tcId: 'Pos_Fun_0005',
    testName: 'Polite request with follow-up action',
    inputLengthType: 'M',
    input: 'karunakarala mata eka poddak balanna puluwanda? ',
    expectedOutput: 'කරුණාකරලා මට එක පොඩ්ඩක් බලන්න පුළුවන්ද? පස්සේ කියන්න.',
    category: 'Greeting / request / response',
    subCategory: 'Imperative (command)',
    description: 'Polite tone preserved. Command clear. No conversion errors.'
  },
  {
    tcId: 'Pos_Fun_0006',
    testName: 'Simple positive short statement',
    inputLengthType: 'S',
    input: 'mama ada feel wenawa.',
    expectedOutput: 'මම අද ෆීල් වෙනවා.',
    category: 'Daily language usage',
    subCategory: 'Simple sentence',
    description: 'Positive form converted naturally and accurately.'
  },
  {
    tcId: 'Pos_Fun_0007',
    testName: 'Negative sentence with future denial',
    inputLengthType: 'M',
    input: 'mata ada eka karanna baee. api heta kalin yanne na.',
    expectedOutput: 'මට අද එක කරන්න බෑ. අපි හෙට කලින් යන්නේ නෑ.',
    category: 'Word combination / phrase pattern',
    subCategory: 'Negation (negative form)',
    description: 'Negation correctly applied in both clauses.'
  },
  {
    tcId: 'Pos_Fun_0008',
    testName: 'Common short greeting',
    inputLengthType: 'S',
    input: 'suba  dawasak!',
    expectedOutput: 'සුභ දවසක්!',
    category: 'Greeting / request / response',
    subCategory: 'Simple sentence',
    description: 'Greeting converted perfectly with correct spelling and punctuation.'
  },
  {
    tcId: 'Pos_Fun_0009',
    testName: 'Polite request question medium',
    inputLengthType: 'M',
    input: 'karunakarala mata poddak help karanna puluwanda machan?',
    expectedOutput: 'කරුණාකරලා මට පොඩ්ඩක් හෙල්ප් කරන්න පුළුවන්ද මචන්?',
    category: 'Greeting / request / response',
    subCategory: 'Interrogative (question)',
    description: 'Polite phrasing natural. Question mark preserved.'
  },
  {
    tcId: 'Pos_Fun_0010',
    testName: 'Everyday feeling expression short',
    inputLengthType: 'S',
    input: 'mata ada bayai.',
    expectedOutput: 'මට අද බයයි.',
    category: 'Daily language usage',
    subCategory: 'Simple sentence',
    description: 'Common expression converted accurately and simply.'
  },
  {
    tcId: 'Pos_Fun_0011',
    testName: 'Frequent collocation medium',
    inputLengthType: 'L',
    input: 'poddak inna, mama gihin ennam.',
    expectedOutput: 'පොඩ්ඩක් ඉන්න, මම ගිහින් එන්නම්.',
    category: 'Word combination / phrase pattern',
    subCategory: 'Compound sentence',
    description: 'Common phrase pair converted naturally as compound.'
  },
  {
    tcId: 'Pos_Fun_0012',
    testName: 'Properly spaced future plan short',
    inputLengthType: 'S',
    input: 'ada passe mama office yanawa.',
    expectedOutput: 'අද පස්සේ මම ඔෆිස් යනවා.',
    category: 'Word combination / phrase pattern',
    subCategory: 'Simple sentence',
    description: 'Proper spacing handled correctly. Future tense preserved.'
  },
  {
    tcId: 'Pos_Fun_0013',
    testName: 'Emphasis with repetition medium',
    inputLengthType: 'M',
    input: 'supiri supiri, eka karapan ',
    expectedOutput: 'සුපිරි සුපිරි, එක කරපන් ',
    category: 'Word combination / phrase pattern',
    subCategory: 'Imperative (command)',
    description: 'Repeated words for emphasis converted naturally.'
  },
  {
    tcId: 'Pos_Fun_0014',
    testName: 'Past tense short test',
    inputLengthType: 'S',
    input: 'mama kalin gedara giya.',
    expectedOutput: 'මම කලින් ගෙදර ගියා.',
    category: 'Daily language usage',
    subCategory: 'Past tense',
    description: 'Past tense handled accurately.'
  },
  {
    tcId: 'Pos_Fun_0015',
    testName: 'Present tense daily activity medium',
    inputLengthType: 'M',
    input: 'mama dhaen eka karanawa .',
    expectedOutput: 'මම දැන් එක කරනවා.',
    category: 'Daily language usage',
    subCategory: 'Present tense',
    description: 'Present continuous form correct and natural.'
  },
  {
    tcId: 'Pos_Fun_0016',
    testName: 'Future tense invitation short',
    inputLengthType: 'S',
    input: 'api ada passe Galle yamu da?',
    expectedOutput: 'අපි අද පස්සේ ගාල්ල යමු ද?',
    category: 'Daily language usage',
    subCategory: 'Future tense',
    description: 'Future tense and place name preserved well.'
  },
  {
    tcId: 'Pos_Fun_0017',
    testName: 'Singular pronoun short',
    inputLengthType: 'S',
    input: 'mama ada eka karanawa.',
    expectedOutput: 'මම අද එක කරනවා.',
    category: 'Daily language usage',
    subCategory: 'Pronoun variation (I/you/we/they)',
    description: 'Singular form converted correctly.'
  },
  {
    tcId: 'Pos_Fun_0018',
    testName: 'Plural question medium',
    inputLengthType: 'M',
    input: 'oyaala ada enawada kalin?',
    expectedOutput: 'ඔයාලා අද එනවද කලින්?',
    category: 'Daily language usage',
    subCategory: 'Plural form',
    description: 'Plural pronoun and question form handled well.'
  },
  {
    tcId: 'Pos_Fun_0019',
    testName: 'Embedded brand name short',
    inputLengthType: 'S',
    input: 'Facebook group ekak thiyenawa.',
    expectedOutput: 'Facebook group එකක් තියෙනවා.',
    category: 'Mixed Singlish + English',
    subCategory: 'Simple sentence',
    description: 'English brand term remained unchanged as expected.'
  },
  {
    tcId: 'Pos_Fun_0020',
    testName: 'Place name in sentence medium',
    inputLengthType: 'M',
    input: 'api Nuwara Eliya trip ekak yanawa.',
    expectedOutput: 'අපි නුවරඑළිය trip එකක් යනවා.',
    category: 'Names / places / common English words',
    subCategory: 'Simple sentence',
    description: 'Place name stayed in English. Sentence converted naturally.'
  },
  {
    tcId: 'Pos_Fun_0021',
    testName: 'Abbreviation preservation short',
    inputLengthType: 'S',
    input: 'OTP ekak denna oone.',
    expectedOutput: 'OTP එකක් දෙන්න ඕනේ.',
    category: 'Mixed Singlish + English',
    subCategory: 'Simple sentence',
    description: 'Abbreviation kept intact. No unwanted changes.'
  },
  {
    tcId: 'Pos_Fun_0022',
    testName: 'Punctuation with question medium',
    inputLengthType: 'M',
    input: 'mata help oone da??? (please karunakarala!)',
    expectedOutput: 'මට හෙල්ප් ඕනේ ද??? (ප්ලීස් කරුණාකරලා!)',
    category: 'Punctuation / numbers',
    subCategory: 'Interrogative (question)',
    description: 'All punctuation marks preserved correctly.'
  },
  {
    tcId: 'Pos_Fun_0023',
    testName: 'Currency and date short',
    inputLengthType: 'S',
    input: 'Rs. 7500, 15/08/2025.',
    expectedOutput: 'Rs. 7500, 15/08/2025.',
    category: 'Punctuation / numbers',
    subCategory: 'Simple sentence',
    description: 'Numeric formats and currency unchanged as required.'
  },
  {
    tcId: 'Pos_Fun_0024',
    testName: 'Multi-line paragraph long input',
    inputLengthType: 'L',
    input: 'mama office yanawa.\noyata enna puluwanda?\napi passe coffee ekak bonamu.',
    expectedOutput: 'මම ඔෆිස් යනවා.\nඔයාට එන්න පුළුවන්ද?\nඅපි පස්සේ කෝපි එකක් බොනමු.',
    category: 'Formatting (spaces / line breaks / paragraph)',
    subCategory: 'Compound sentence',
    description: 'Line breaks preserved. Long input converted without lag or errors.'
  }
];

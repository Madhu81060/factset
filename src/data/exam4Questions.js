// All 41 real questions transcribed cleanly from factset 4.pdf (FactSet PE/VC, M&A and Shark Hiring Test) for Exam 4

const INSITUFORM_PASSAGE = `PRESS RELEASE (February 02, 2009): Insituform Technologies, Inc. (Nasdaq: INSU) announced definitive agreements to acquire The Bayou Companies, LLC and Corrpro Companies, Inc. for a combined purchase price of approximately $216 million, including the repayment of debt, in two independent transactions. Insituform is acquiring The Bayou Companies, LLC in an asset acquisition for $125 million (LTM ended Sept 30, 2008 net sales: $125.7 million) and Corrpro Companies, Inc. in a merger transaction with an enterprise value of approximately $91 million (LTM ended Sept 30, 2008 revenues: $186.1 million). Insituform's consolidated LTM revenues ended Sept 30, 2008 were $529.4 million ($845.0 million pro forma). The Company expects to close each acquisition by March 31, 2009. The transactions will be financed with debt and through a public equity offering launching February 2, 2009. Merrill Lynch & Co. acted as exclusive financial advisor and Thompson Coburn LLP served as legal counsel.`;

const MAMBU_PASSAGE = `PRESS RELEASE (Dec. 9, 2021 — LONDON & AMSTERDAM): Mambu, a modern SaaS banking platform, announced raising €235 million in an EQT Growth-led Series E funding round—the largest financing round to date for a banking software platform. The funding brings the company's valuation to €4.9 billion post-money. Mambu serves banks, lenders, fintechs, and financial institutions with over 50 million end users. FT Partners was the exclusive financial advisor on this transaction.`;

const UBIX_PASSAGE = `PASSAGE: Ubix Computers is a publicly traded corporation on NASDAQ, launched in 1999 with an IPO raising $70 million. Shareholders own more than 80% of the company while upper-level management and employee stock options own the remaining 20%. Located in Denver, Colorado, with plants in Taiwan and Indonesia, Ubix had 2000 total cash flow of $365 million, operating expenses of $180 million, and pre-tax profit of $175 million. Ubix Computers' market share in the US domestic market has grown from 2% to 5% during the past 18 months.`;

const FAMILY_RELATIONS_INFO = `Given (M, N, O and P are all different individuals):
• M is the daughter of N.
• N is the son of O.
• O is the father of P.`;

export const EXAM_4_QUESTIONS = [
  {
    id: 'f4-q1',
    examId: 'exam-4',
    passage: INSITUFORM_PASSAGE,
    prompt: 'Identify the companies being acquired.',
    options: [
      'Insituform Technologies Inc; The Bayou Companies LLC',
      'Corrpro Companies Inc; The Bayou Companies LLC',
      'Insituform Technologies Inc; Corrpro Companies Inc',
      'Merrill Lynch Inc; Thompson Coburn LLP',
    ],
    correctIndex: 1,
    explanation:
      'Insituform Technologies, Inc. is the buyer (acquirer). The two target companies being acquired are The Bayou Companies, LLC and Corrpro Companies, Inc. (Merrill Lynch & Thompson Coburn are advisors).',
  },
  {
    id: 'f4-q2',
    examId: 'exam-4',
    passage: MAMBU_PASSAGE,
    prompt: "Name of the funding round is 'Series E'.",
    options: ['True', 'False', 'Insufficient information'],
    correctIndex: 0,
    explanation:
      'The Mambu press release explicitly states that Mambu raised €235 million in an EQT Growth-led "Series E funding round." Therefore, the statement is True.',
  },
  {
    id: 'f4-q3',
    examId: 'exam-4',
    passage: INSITUFORM_PASSAGE,
    prompt:
      'The Bayou Companies LLC generated _______ in revenues and Corrpro Companies Inc generated _______ in revenues for the twelve months ended September 30, 2008.',
    table: {
      headers: ['Company', 'LTM Revenues (Ended Sept 30, 2008)'],
      rows: [
        ['Insituform Technologies, Inc.', '$529.4 million'],
        ['The Bayou Companies, LLC', '$125.7 million'],
        ['Corrpro Companies, Inc.', '$186.1 million'],
      ],
    },
    options: ['$529.4; $186.1', '$186.1; $125.7', '$125.7; $529.4', '$125.7; $186.1'],
    correctIndex: 3,
    explanation:
      'For the twelve months ended September 30, 2008, Bayou had net sales of $125.7 million and Corrpro had revenues of $186.1 million.',
  },
  {
    id: 'f4-q4',
    examId: 'exam-4',
    passage: INSITUFORM_PASSAGE,
    prompt: 'When is the deal expected to be completed?',
    options: ['March 30, 2009', 'September 30, 2008', 'February 2, 2009', 'None of the above'],
    correctIndex: 3,
    explanation:
      'Watch the exact date! The press release states the Company expects to close each acquisition by March 31, 2009 — NOT March 30, 2009. Therefore, None of the above is correct.',
  },
  {
    id: 'f4-q5',
    examId: 'exam-4',
    passage: MAMBU_PASSAGE,
    prompt: "What is the amount that is being raised by 'Mambu'?",
    options: ['€235 Million', '€4.9 Billion', '$235 Million', '£4.9 Billion'],
    correctIndex: 0,
    explanation:
      'Mambu announced raising €235 million (in Euros, not Dollars). €4.9 billion is its post-money valuation.',
  },
  {
    id: 'f4-q6',
    examId: 'exam-4',
    passage: MAMBU_PASSAGE,
    prompt: 'What is the post valuation of the company (Mambu)?',
    options: ['€235 Million', '€4.9 Billion', '$235 Million', '£4.9 Billion'],
    correctIndex: 1,
    explanation:
      'The press release states: "The funding brings the company’s valuation to €4.9 billion post money."',
  },
  {
    id: 'f4-q7',
    examId: 'exam-4',
    passage: MAMBU_PASSAGE,
    prompt: 'Name the advisor involved in this deal.',
    options: ['Mambu', 'FT Partners', 'EQT Growth', 'B2B SaaS companies'],
    correctIndex: 1,
    explanation:
      'The final sentence of the Mambu release states: "FT Partners was the exclusive financial advisor on this transaction." (EQT Growth led the funding round as investor).',
  },
  {
    id: 'f4-q8',
    examId: 'exam-4',
    passage: INSITUFORM_PASSAGE,
    prompt: 'How does Insituform Technologies Inc intend to fund (pay for) the transaction?',
    options: ['Cash', 'Stock', 'Cash and Stock', 'None of the above'],
    correctIndex: 0,
    explanation:
      'Insituform is financing the $216M purchase price through debt and a public equity offering—meaning it raises Cash to pay the sellers (it is not issuing stock directly to the target shareholders as deal consideration).',
  },
  {
    id: 'f4-q9',
    examId: 'exam-4',
    passage: INSITUFORM_PASSAGE,
    prompt: 'What is the total purchase price paid by Insituform Technologies Inc?',
    table: {
      headers: ['Target', 'Transaction Price'],
      rows: [
        ['The Bayou Companies, LLC', '$125 million'],
        ['Corrpro Companies, Inc.', '$91 million'],
        ['Combined Total Purchase Price', '$216 million'],
      ],
    },
    options: ['$125 million', '$186.1 million', '$216 million', '$91 million'],
    correctIndex: 2,
    explanation:
      'The combined purchase price for both acquisitions is $125 million (Bayou) + $91 million (Corrpro) = $216 million.',
  },
  {
    id: 'f4-q10',
    examId: 'exam-4',
    prompt: 'Where does "Cash & Cash Equivalents" belong in a company’s financial statements?',
    options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'None of the Above'],
    correctIndex: 0,
    explanation:
      'Cash & Cash Equivalents is a current asset line item reported on the Balance Sheet (and its ending balance is also reconciled at the bottom of the Cash Flow Statement).',
  },
  {
    id: 'f4-q11',
    examId: 'exam-4',
    prompt: 'Where does "Depreciation and Amortization Expense" belong in a company’s financial statements?',
    options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'None of the Above'],
    correctIndex: 1,
    explanation:
      'Depreciation and Amortization Expense is recorded as an operating expense on the Income Statement (and added back as a non-cash expense on the Cash Flow Statement; Accumulated Depreciation—not expense—sits on the Balance Sheet).',
  },
  {
    id: 'f4-q12',
    examId: 'exam-4',
    prompt: 'Where does "Interest Expense" belong in a company’s financial statements?',
    options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'All of the Above'],
    correctIndex: 1,
    explanation:
      'Interest Expense is a non-operating financing cost reported on the Income Statement.',
  },
  {
    id: 'f4-q13',
    examId: 'exam-4',
    prompt: 'IPO stands for?',
    options: [
      'Itemized Public Organization',
      'Initial Primary Offering',
      'Initial Public Offering',
      'Imminent Profitable Option',
    ],
    correctIndex: 2,
    explanation:
      'IPO stands for Initial Public Offering—the process by which a private company offers shares to the public for the first time.',
  },
  {
    id: 'f4-q14',
    examId: 'exam-4',
    prompt: 'Where does "Total Assets" belong in a company’s financial statements?',
    options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'None of the Above'],
    correctIndex: 0,
    explanation:
      'Total Assets (Current Assets + Non-Current Assets) are reported on the Balance Sheet.',
  },
  {
    id: 'f4-q15',
    examId: 'exam-4',
    prompt: 'Which of the following is not considered a liability?',
    options: [
      'Accounts Payable',
      'Mortgage Payable',
      'Long Term Debt',
      'Preferred Stockholders Equity',
    ],
    correctIndex: 3,
    explanation:
      'Accounts Payable, Mortgage Payable, and Long Term Debt are all liabilities. Preferred Stockholders Equity belongs to Shareholders’ Equity, not Liabilities.',
  },
  {
    id: 'f4-q16',
    examId: 'exam-4',
    prompt:
      'Where does "Gross Revenue" belong in a company’s financial statements according to current IFRS practices?',
    options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'None of the Above'],
    correctIndex: 1,
    explanation:
      'Gross Revenue (top-line sales) is reported at the top of the Income Statement (Statement of Profit or Loss).',
  },
  {
    id: 'f4-q17',
    examId: 'exam-4',
    prompt: 'Which of the following is not considered an asset?',
    options: ['Inventory', 'Trademark', 'Retained Earnings', 'Accounts Receivable'],
    correctIndex: 2,
    explanation:
      'Inventory and Accounts Receivable are current assets, and Trademark is an intangible asset. Retained Earnings is part of Shareholders’ Equity, not an asset.',
  },
  {
    id: 'f4-q18',
    examId: 'exam-4',
    prompt: 'Which of the following is NOT an accurate statement on the balance sheet equation?',
    options: [
      'Assets - Liabilities = Owners Equity',
      'Assets - Owners Equity = Liabilities',
      'Assets = Liabilities + Owners Equity',
      'Assets = Liabilities - Owners Equity',
    ],
    correctIndex: 3,
    explanation:
      'The fundamental equation is Assets = Liabilities + Owners Equity. Subtracting Owners Equity from Liabilities (Assets = Liabilities − Owners Equity) is mathematically wrong.',
  },
  {
    id: 'f4-q19',
    examId: 'exam-4',
    prompt:
      'Where do "Extraordinary Items (results)" belong in a company’s financial statements according to current IFRS practices?',
    options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'None of the Above'],
    correctIndex: 3,
    explanation:
      'Under current IFRS (IAS 1, paragraph 87), companies are strictly prohibited from presenting any items of income or expense as "Extraordinary Items" in the financial statements. Hence, None of the Above.',
  },
  {
    id: 'f4-q20',
    examId: 'exam-4',
    passage: UBIX_PASSAGE,
    prompt: 'How much has market share grown over the past 18 months?',
    options: ['2%', '3%', '5%', '20%'],
    correctIndex: 1,
    explanation:
      'The Ubix Computers passage states market share grew from 2% to 5% over the past 18 months. Growth = 5% − 2% = 3%.',
  },
  {
    id: 'f4-q21',
    examId: 'exam-4',
    passage: UBIX_PASSAGE,
    prompt: 'Who owns 80% of stock?',
    options: ['employees', 'U.S. domestic market', 'upper-level management', 'shareholders'],
    correctIndex: 3,
    explanation:
      'The passage states: "Shareholders own more than 80% of the company while upper-level management and employee stock options own the remaining 20%."',
  },
  {
    id: 'f4-q22',
    examId: 'exam-4',
    prompt: 'It is necessary that one _______ a lawyer before signing an important contract.',
    options: ['consults', 'has consulted', 'consult', 'consulted'],
    correctIndex: 2,
    explanation:
      'Expressions of necessity ("It is necessary that...") take the present subjunctive mood, which uses the base form of the verb without "-s": "consult".',
  },
  {
    id: 'f4-q23',
    examId: 'exam-4',
    prompt: 'Can you see to these letters first, please? The others _______ answered immediately.',
    options: ['have to be', "don't have to be", 'must be', "mustn't be"],
    correctIndex: 1,
    explanation:
      '"don\'t have to be" indicates lack of urgency/necessity—the other letters can wait. ("mustn\'t be" incorrectly implies answering them is forbidden).',
  },
  {
    id: 'f4-q24',
    examId: 'exam-4',
    passage: FAMILY_RELATIONS_INFO,
    prompt:
      'Among the following statements, which is true?\nI. If B is the son of N and B has one brother, D, then M is the sister of D.\nII. D and N are brothers.\nIII. O is the grandfather of D.',
    options: ['I only', 'II only', 'III only', 'I and III only', 'I and II only'],
    correctIndex: 0,
    explanation:
      'Since M is the daughter of N, if B is N’s son and D is B’s brother, then M, B, and D are all children of N—so M is definitely D’s sister (I is true). II is false (D is N’s son, not brother), and D is only defined hypothetically inside statement I, making "I only" strictly true.',
  },
  {
    id: 'f4-q25',
    examId: 'exam-4',
    passage: FAMILY_RELATIONS_INFO,
    prompt: 'Among the following statements, which is true?',
    options: [
      'O is the uncle of M.',
      'P and N are brothers.',
      'M is the daughter of P.',
      'If B is the daughter of N, then M and B are sisters.',
      'If C is the granddaughter of O, then C and M are sisters.',
    ],
    correctIndex: 3,
    explanation:
      'M is the daughter of N. If B is also the daughter of N, then M and B share the same parent N and are both female, so M and B are definitely sisters. (O is M’s grandfather, P’s gender is unknown, and C could be P’s daughter/cousin).',
  },
  {
    id: 'f4-q26',
    examId: 'exam-4',
    prompt: 'The Flower Market in San Francisco is _______, and was established in the 1930s.',
    options: [
      "home to the country's second largest flower market",
      'home of the second largest flower market in the country',
      "the second flower market in the country's home of",
      "the home to the second country's large flower market",
    ],
    correctIndex: 0,
    explanation:
      '"home to the country\'s second largest flower market" uses the standard, grammatically correct English idiom ("home to...").',
  },
  {
    id: 'f4-q27',
    examId: 'exam-4',
    prompt: 'DELHI : CDKGH :: PATIALA : _______',
    table: {
      headers: ['Original Letter', 'Shift (−1)', 'Coded Letter'],
      rows: [
        ['D, E, L, H, I', '−1 each', 'C, D, K, G, H'],
        ['P, A, T, I, A, L, A', '−1 each', 'O, Z, S, H, Z, K, Z (Option D: OZSHZKH)'],
      ],
    },
    options: ['ALAITAP', 'QBUJBMB', 'QSIHZKZ', 'OZSHZKH'],
    correctIndex: 3,
    explanation:
      'Each letter in DELHI shifts backward by 1 position in the alphabet (D→C, E→D, L→K, H→G, I→H). Applying the same −1 shift to PATIALA starts with O-Z-S-H-Z-K, matching option D (OZSHZKH).',
  },
  {
    id: 'f4-q28',
    examId: 'exam-4',
    prompt:
      'Gifted though he was by remarkable natural musical talent, _______ to have had little knack for the necessities of social life at court.',
    options: ['Mozart, who seemed', 'Mozart seemed', 'it was Mozart that seeming', 'Mozart, seeming'],
    correctIndex: 1,
    explanation:
      'After the introductory clause ("Gifted though he was..."), the sentence needs a clear main subject and finite verb: "Mozart seemed".',
  },
  {
    id: 'f4-q29',
    examId: 'exam-4',
    prompt:
      'In case A spoke immediately after L and immediately before O, and O was the next-to-last speaker before R who was the seventh and final speaker, then L spoke:',
    table: {
      headers: ['Speaking Position', 'Speaker'],
      rows: [
        ['7th (Final)', 'R'],
        ['6th (Next-to-last)', 'O'],
        ['5th (Immediately before O)', 'A'],
        ['4th (Immediately before A)', 'L'],
      ],
    },
    options: ['second', 'third', 'fourth', 'fifth'],
    correctIndex: 2,
    explanation:
      'Working backward from the 7th speaker: R = 7th, O = 6th, A = 5th, and L = 4th (fourth).',
  },
  {
    id: 'f4-q30',
    examId: 'exam-4',
    prompt:
      "Identify the accurate deal summary of FactSet Research Systems Inc.'s acquisition of CUSIP Global Services:",
    options: [
      'FactSet Research Systems Inc acquires CUSIP Global Services located in London, United Kingdom for online trading and settlement.',
      'FactSet Research Systems Inc entered into a definitive agreement to acquire CUSIP Global Services from S&P Global Inc for US$1.925 billion in cash (expecting US$200 million tax benefits). CUSIP Global Services is located in New York, United States, generated ~US$175 million revenue in 2020, and the divestiture was requested by the European Commission for the S&P Global / IHS Markit merger. Advisors: Centerview Partners LLC & Cravath, Swaine & Moore LLP.',
      'FactSet Research Systems Inc entered into a definitive agreement to acquire CUSIP Global Services from Global Inc for US$1.295 billion in cash.',
    ],
    correctIndex: 1,
    explanation:
      'Option B accurately reports every deal fact: seller S&P Global Inc, purchase price US$1.925 billion in cash (+ US$200M tax benefits), New York HQ, ~$175M 2020 revenue, European Commission approval condition for S&P Global/IHS Markit, and advisors Centerview Partners & Cravath.',
  },
  {
    id: 'f4-q31',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many number pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Value', 'Right Value'],
      rows: [
        ['1', '2458922', '245892'],
        ['2', '2465', '2465'],
        ['3', '198323', '198233'],
        ['4', '46764', '46746'],
        ['5', '203499', '203499'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 1,
    explanation:
      'Exactly 2 pairs match identically: Pair #2 (2465 = 2465) and Pair #5 (203499 = 203499). Pairs #1, #3, and #4 differ.',
  },
  {
    id: 'f4-q32',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many name pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Name', 'Right Name'],
      rows: [
        ['1', 'John A. Smith', 'John A. Smyth'],
        ['2', 'Mary Doe', 'Mary Deo'],
        ['3', 'Janet T. Wasman', 'Janet T. Wasman'],
        ['4', 'Murray Schwartz', 'Murray Shwartz'],
        ['5', 'Lydia Graham', 'Lydia Grahem'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 0,
    explanation:
      'Only 1 pair matches identically: Pair #3 (Janet T. Wasman = Janet T. Wasman). All other 4 pairs have spelling differences.',
  },
  {
    id: 'f4-q33',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many number pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Value', 'Right Value'],
      rows: [
        ['1', '908', '908'],
        ['2', '809', '890'],
        ['3', '8919', '8991'],
        ['4', '8979', '8799'],
        ['5', '19', '19'],
      ],
    },
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation:
      'Exactly 2 pairs match identically: Pair #1 (908 = 908) and Pair #5 (19 = 19).',
  },
  {
    id: 'f4-q34',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many number pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Value', 'Right Value'],
      rows: [
        ['1', '123', '1234'],
        ['2', '1234', '1243'],
        ['3', '12', '12'],
        ['4', '321', '312'],
        ['5', '234', '234'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 1,
    explanation:
      'Exactly 2 pairs match identically: Pair #3 (12 = 12) and Pair #5 (234 = 234).',
  },
  {
    id: 'f4-q35',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many number pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Value', 'Right Value'],
      rows: [
        ['1', '23679', '23579'],
        ['2', '9648327', '9643827'],
        ['3', '577218', '675218'],
        ['4', '9764512', '9764512'],
        ['5', '2743', '2743'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 1,
    explanation:
      'Exactly 2 pairs match identically: Pair #4 (9764512 = 9764512) and Pair #5 (2743 = 2743).',
  },
  {
    id: 'f4-q36',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many number pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Value', 'Right Value'],
      rows: [
        ['1', '13', '31'],
        ['2', '3123', '3213'],
        ['3', '3231', '3231'],
        ['4', '3321', '3231'],
        ['5', '1231', '1321'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 0,
    explanation: 'Only 1 pair matches identically: Pair #3 (3231 = 3231).',
  },
  {
    id: 'f4-q37',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many company name pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Company Name', 'Right Company Name'],
      rows: [
        ['1', 'County Furniture Co.', 'Country Furniture Co.'],
        ['2', 'Abram Lyons Ltd.', 'Abraham Lyons Ltd.'],
        ['3', 'P.C. Rybicki and Sons', 'P.C. Rybicki and Sons'],
        ['4', 'Sleepy Hollow Nursery', 'Slepey Hollow Nursery'],
        ['5', 'T. Paul Stores', 'T. Paul Stores'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 1,
    explanation:
      'Exactly 2 pairs match identically: Pair #3 (P.C. Rybicki and Sons) and Pair #5 (T. Paul Stores).',
  },
  {
    id: 'f4-q38',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many number pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Value', 'Right Value'],
      rows: [
        ['1', '278', '287'],
        ['2', '19308', '19038'],
        ['3', '2793', '2993'],
        ['4', '157864', '157864'],
        ['5', '30972563', '30672563'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 0,
    explanation: 'Only 1 pair matches identically: Pair #4 (157864 = 157864).',
  },
  {
    id: 'f4-q39',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many name pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Name', 'Right Name'],
      rows: [
        ['1', 'Atlanta Courier', 'Atlanta Courier'],
        ['2', 'Israel Jones Co.', 'Isreal Jones Co.'],
        ['3', 'Broadcast Center Inc.', 'Broadcast Centre Inc.'],
        ['4', 'Robin Abramson', 'Robin Abrahmson'],
        ['5', 'Talia Thomas', 'Talia Thomas'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 1,
    explanation:
      'Exactly 2 pairs match identically: Pair #1 (Atlanta Courier) and Pair #5 (Talia Thomas).',
  },
  {
    id: 'f4-q40',
    examId: 'exam-4',
    prompt: 'Attention to Detail: How many number pairs below are EXACTLY IDENTICAL?',
    table: {
      headers: ['Pair #', 'Left Value', 'Right Value'],
      rows: [
        ['1', '98763', '98763'],
        ['2', '69833', '68933'],
        ['3', '23871', '23871'],
        ['4', '33782', '33782'],
        ['5', '78322', '78322'],
      ],
    },
    options: ['1', '2', '3', '4', '5'],
    correctIndex: 3,
    explanation:
      '4 pairs match identically: Pair #1 (98763), Pair #3 (23871), Pair #4 (33782), and Pair #5 (78322). Only Pair #2 differs (69833 vs 68933).',
  },
  {
    id: 'f4-q41',
    examId: 'exam-4',
    prompt:
      'If it takes 3 hours for a group of 10 workers to complete a task, how many hours would it take for a group of 5 workers to complete the same task?',
    table: {
      headers: ['Group', 'Workers', 'Time Required'],
      rows: [
        ['Group 1', '10 workers', '3 hours'],
        ['Group 2', '5 workers', '?'],
      ],
    },
    options: ['4 hours', '6 hours', '8 hours', '10 hours'],
    correctIndex: 1,
    explanation:
      'Total work = Workers × Hours = 10 × 3 = 30 worker-hours. With 5 workers: Time = 30 / 5 = 6 hours.',
  },
];

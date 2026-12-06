// All 41 unique real questions transcribed cleanly from factset 5.pdf (FY24 Research Analyst Paper Set 2) for Exam 5
// Note: factset 5.pdf has 43 pages total including 2 duplicate screenshots (Pages 18-19 & Pages 35-36) -> 41 unique questions.

const QUALCOMM_INCOME_TABLE = {
  headers: ['Qualcomm Income Statement ($ in millions)', 'Q4 FY22', 'Q4 FY21', 'FY22', 'FY21'],
  rows: [
    ['Operating income', '3,666', '2,902', '15,860', '9,789'],
    ['Interest expense', '(145)', '(138)', '(490)', '(559)'],
    ['Investment and other (expense) income, net', '(51)', '521', '(372)', '1,044'],
    ['Income from continuing operations before taxes', '3,470', '3,285', '14,998', '10,274'],
    ['Income tax expense', '(547)', '(487)', '(2,012)', '(1,231)'],
    ['Income from continuing operations', '2,923', '2,798', '12,986', '9,043'],
    ['Discontinued operations, net of income taxes', '(50)', '—', '(50)', '—'],
    ['Net income', '$2,873', '$2,798', '$12,936', '$9,043'],
  ],
};

const QUALCOMM_BALANCE_TABLE = {
  headers: ['Qualcomm Balance Sheet Extract ($ in millions)', 'FY 2022', 'FY 2021'],
  rows: [
    ['Long-term debt', '13,537', '13,701'],
    ['Held for sale liabilities', '119', '—'],
    ['Other liabilities', '3,863', '3,361'],
    ['Total liabilities', '31,001', '31,290'],
    ['Common stock and paid-in capital', '195', '—'],
    ['Retained earnings', '17,840', '9,822'],
    ['Accumulated other comprehensive (loss) income', '(22)', '128'],
    ["Total stockholders' equity", '18,013', '9,950'],
    ["Total liabilities and stockholders' equity", '$49,014', '$41,240'],
  ],
};

export const EXAM_5_QUESTIONS = [
  {
    id: 'f5-q1',
    examId: 'exam-5',
    prompt: 'Virat ran _______ the field to catch the ball.',
    options: ['over', 'across', 'besides', 'through'],
    correctIndex: 1,
    explanation:
      '"Across" indicates movement from one side of an open flat area (a field) to the other.',
  },
  {
    id: 'f5-q2',
    examId: 'exam-5',
    prompt: 'Philip _______ for a run everyday.',
    options: ['going', 'went', 'will go', 'goes'],
    correctIndex: 3,
    explanation:
      'Daily habits ("everyday") take the simple present tense. For singular third-person subject "Philip", the correct verb is "goes".',
  },
  {
    id: 'f5-q3',
    examId: 'exam-5',
    prompt: 'Last Saturday, I _______ at Hotel.',
    options: ['had stayed', 'stay', 'stayed', 'had been stayed'],
    correctIndex: 2,
    explanation:
      'A specific completed time in the past ("Last Saturday") takes the simple past tense: "stayed".',
  },
  {
    id: 'f5-q4',
    examId: 'exam-5',
    prompt: 'Mark _______ from the holiday trip Yesterday.',
    options: ['has returned', 'had returned', 'had been returning', 'returns'],
    correctIndex: 1,
    explanation:
      'Among the given choices, "had returned" is the past-tense form suitable for a completed action from yesterday ("has returned" cannot pair with a definite past adverb like yesterday).',
  },
  {
    id: 'f5-q5',
    examId: 'exam-5',
    prompt: 'We _______ Rajesh for the last six months.',
    options: ['do not see', "haven't seen", 'did not see', 'are not seeing'],
    correctIndex: 1,
    explanation:
      'A state or lack of action continuing over a period up to the present ("for the last six months") uses the present perfect tense: "haven\'t seen".',
  },
  {
    id: 'f5-q6',
    examId: 'exam-5',
    prompt: 'Smriti _______ girl swam across the sea for safety.',
    options: ['the 15 years old', 'a 15 years aged', 'a 15 years old', 'a 15 year old'],
    correctIndex: 3,
    explanation:
      'When an age phrase acts as a compound adjective before a noun ("girl"), "year" remains singular: "a 15 year old girl".',
  },
  {
    id: 'f5-q7',
    examId: 'exam-5',
    prompt: 'Johnson _______ in Australia since 1985.',
    options: ['will be living', 'has been living', 'will live', 'has lived'],
    correctIndex: 1,
    explanation:
      'An ongoing action that started at a specific past point ("since 1985") and continues in the present uses the present perfect continuous: "has been living".',
  },
  {
    id: 'f5-q8',
    examId: 'exam-5',
    prompt: 'The British perfume has a pleasant _______.',
    options: ['cent', 'sent', 'send', 'scent'],
    correctIndex: 3,
    explanation:
      '"Scent" means fragrance or pleasant smell. ("cent" = currency unit; "sent/send" = verb to dispatch).',
  },
  {
    id: 'f5-q9',
    examId: 'exam-5',
    prompt: 'Roger _______ by everyone after he won the tournament.',
    options: ['congratulate', 'shall be congratulated', 'have been congratulated', 'was congratulated'],
    correctIndex: 3,
    explanation:
      'Because "won" is in the simple past tense and the sentence is passive ("by everyone"), the singular past passive form "was congratulated" is correct.',
  },
  {
    id: 'f5-q10',
    examId: 'exam-5',
    prompt: 'Shivaji was praised for his _______ ruling.',
    options: ['imaginary', 'visionary', 'broad', 'magical'],
    correctIndex: 1,
    explanation:
      '"Visionary" means forward-thinking and wise in planning for the future—the most appropriate praise for a ruler.',
  },
  {
    id: 'f5-q11',
    examId: 'exam-5',
    prompt:
      'In the year 2022, XYZ company sales revenue is Rs 35,000 and accounts receivable increases by Rs 9,000. How much cash is received from customers?',
    table: {
      headers: ['Particulars (2022)', 'Amount'],
      rows: [
        ['Sales Revenue', 'Rs 35,000'],
        ['Increase in Accounts Receivable', 'Rs 9,000'],
      ],
    },
    options: ['Rs 35,000', 'Rs 25,000', 'Rs 44,000', 'Rs 9,000'],
    correctIndex: 1,
    explanation:
      'Cash Collected from Customers = Sales Revenue − Increase in Accounts Receivable = 35,000 − 9,000 = Rs 26,000. (Note: Rs 25,000 is the closest/intended option in this exam sheet, representing a minor paper typo for Rs 26,000).',
  },
  {
    id: 'f5-q12',
    examId: 'exam-5',
    prompt: 'What is the benefit of financial accounting?',
    options: [
      'Protecting and safeguarding business assets',
      'Facilitates rational decision making',
      'Both A and B',
      'None of the above',
    ],
    correctIndex: 2,
    explanation:
      'Financial accounting both safeguards business assets via systematic record-keeping/controls and provides reliable statements for rational decision making.',
  },
  {
    id: 'f5-q13',
    examId: 'exam-5',
    prompt:
      'A machine costing Rs 1,20,000 is depreciated by 25% per annum on the diminishing balance method. What is the depreciation for the 2nd year?',
    table: {
      headers: ['Year', 'Opening Book Value', 'Depreciation (25%)', 'Closing Book Value'],
      rows: [
        ['Year 1', 'Rs 1,20,000', 'Rs 30,000', 'Rs 90,000'],
        ['Year 2', 'Rs 90,000', 'Rs 22,500', 'Rs 67,500'],
      ],
    },
    options: ['Rs. 30,000', 'Rs. 40,000', 'Rs. 22,500', 'Rs. 25,000'],
    correctIndex: 2,
    explanation:
      'Year 1 Depreciation = 25% of 1,20,000 = Rs 30,000 → Remaining Book Value = Rs 90,000. Year 2 Depreciation = 25% of 90,000 = Rs. 22,500.',
  },
  {
    id: 'f5-q14',
    examId: 'exam-5',
    prompt: 'Revenue increases, which leads to _______:',
    options: [
      'cost increases',
      'capital increases',
      'expenses increases',
      'interest on capital increases',
    ],
    correctIndex: 1,
    explanation:
      'In the accounting equation (Assets = Liabilities + Capital + Revenue − Expenses), earning Revenue increases profit and therefore increases Owner’s Capital.',
  },
  {
    id: 'f5-q15',
    examId: 'exam-5',
    prompt: 'The accounting cycle includes:',
    options: ['Classification', 'Interpretation', 'Recording', 'All the above'],
    correctIndex: 3,
    explanation:
      'The accounting process encompasses Recording transactions (journal), Classifying (ledger), Summarizing (financial statements), and Interpreting financial results.',
  },
  {
    id: 'f5-q16',
    examId: 'exam-5',
    prompt:
      'Inventory on 31st December 2022 was overstated by Rs. 26,000. What was the effect on the gross profit for the year to 31st December 2023?',
    options: [
      'Rs. 52,000 overstated',
      'Rs. 26,000 overstated',
      'Rs. 26,000 understated',
      'No effect',
    ],
    correctIndex: 2,
    explanation:
      'Closing inventory of 2022 becomes Opening Inventory of 2023. Overstating 2023 Opening Inventory by Rs 26,000 overstates 2023 Cost of Goods Sold by Rs 26,000, which causes 2023 Gross Profit to be UNDERSTATED by Rs. 26,000.',
  },
  {
    id: 'f5-q17',
    examId: 'exam-5',
    prompt: 'Balance sheet defines _______.',
    options: [
      "Assets = Liabilities - Stockholder's equity",
      "Assets + Liabilities = Stockholder's equity",
      'Assets + Stockholders equity = Liabilities',
      'None of the above',
    ],
    correctIndex: 3,
    explanation:
      "The true balance sheet equation is Assets = Liabilities + Stockholders' Equity. None of options A, B, or C states this correctly, so None of the above is right.",
  },
  {
    id: 'f5-q18',
    examId: 'exam-5',
    prompt: 'What items are included under the Sales Ledger Control Account?',
    options: [
      'Interest charged on overdue accounts',
      'Discounts allowed',
      'A and B',
      'None of the above',
    ],
    correctIndex: 2,
    explanation:
      'The Sales Ledger Control Account (Total Debtors) records both interest charged on overdue customer accounts (on the debit side) and discounts allowed to credit customers (on the credit side).',
  },
  {
    id: 'f5-q19',
    examId: 'exam-5',
    prompt: 'Accounting conventions include _______.',
    options: [
      'Consistency convention',
      'Full disclosure convention',
      'Depreciation convention',
      'Only A and B',
      'Only B and C',
    ],
    correctIndex: 3,
    explanation:
      'The four standard accounting conventions are Consistency, Full Disclosure, Conservatism (Prudence), and Materiality. Depreciation is a method/concept, not an accounting convention. Thus Only A and B.',
  },
  {
    id: 'f5-q20',
    examId: 'exam-5',
    prompt: 'Which is not part of current assets?',
    options: ['Copyrights', 'Machinery', 'Real Estate', 'All the above'],
    correctIndex: 3,
    explanation:
      'Copyrights (intangible asset), Machinery (tangible fixed asset), and Real Estate (property/fixed asset) are ALL non-current assets—none of them are current assets.',
  },
  {
    id: 'f5-q21',
    examId: 'exam-5',
    prompt:
      'Virat sells goods on credit to Rohit. Rohit returns some of these goods to Virat. Which document will Virat send to Rohit?',
    options: ['Debit note', 'Credit note', 'Invoice', 'Statement of account'],
    correctIndex: 1,
    explanation:
      'When a buyer (Rohit) returns goods, the seller (Virat) sends a Credit Note to confirm that the buyer’s account has been credited (amount owed reduced).',
  },
  {
    id: 'f5-q22',
    examId: 'exam-5',
    prompt: 'Primary source of long-term debt financing is _______?',
    options: ['Bonds', 'Leases', 'Both A and B', 'None of the above'],
    correctIndex: 2,
    explanation:
      'Both corporate Bonds (debentures) and long-term capital/finance Leases serve as major sources of long-term debt financing for corporations.',
  },
  {
    id: 'f5-q23',
    examId: 'exam-5',
    prompt:
      'XYZ company sales are Rs. 2,00,000, the expenses are Rs. 60,000 and the net profit is Rs. 40,000. What is the gross profit as a percentage of the sales?',
    table: {
      headers: ['Particulars', 'Amount (Rs.)'],
      rows: [
        ['Sales', 'Rs. 2,00,000'],
        ['Operating Expenses', 'Rs. 60,000'],
        ['Net Profit', 'Rs. 40,000'],
      ],
    },
    options: ['25%', '50%', '70%', '80%'],
    correctIndex: 1,
    explanation:
      'Gross Profit = Net Profit + Expenses = 40,000 + 60,000 = Rs. 1,00,000. Gross Profit % of Sales = (1,00,000 / 2,00,000) × 100 = 50%.',
  },
  {
    id: 'f5-q24',
    examId: 'exam-5',
    prompt:
      'Sabha Agarwal is an owner of the business; she takes stock for her own use. What are the ledger account entries to record this?',
    options: [
      'Debit Drawings account, credit purchases account',
      'Debit Drawings account, credit stock account',
      'Debit sales account, credit stock account',
      'Debit purchases account, credit drawings account',
    ],
    correctIndex: 0,
    explanation:
      'Goods withdrawn by the proprietor for personal use reduce goods available for sale (at cost) and increase Drawings: Debit Drawings A/c, Credit Purchases A/c.',
  },
  {
    id: 'f5-q25',
    examId: 'exam-5',
    prompt: 'Acid-test Ratio is also known as:',
    options: ['Current Ratio', 'Cash Ratio', 'Debt Ratio', 'None of the above'],
    correctIndex: 3,
    explanation:
      'The Acid-test Ratio is also known as the Quick Ratio (Liquid Ratio), which is not listed among A, B, or C. Therefore, None of the above.',
  },
  {
    id: 'f5-q26',
    examId: 'exam-5',
    prompt: 'From the Qualcomm Income Statement below, what is the operating profit/loss for the period of FY 2022?',
    table: QUALCOMM_INCOME_TABLE,
    options: ['15,860 million', '3,666 million', '3,470 million', '14,998 million'],
    correctIndex: 0,
    explanation:
      'In the Qualcomm Income Statement table, Operating Income for full-year FY22 is $15,860 million (whereas $3,666 million is Q4 FY22 operating income).',
  },
  {
    id: 'f5-q27',
    examId: 'exam-5',
    prompt:
      'Based on Qualcomm’s Balance Sheet (2021 vs 2022), what is the decreased value of Cash and cash equivalents from the year 2021 to 2022?',
    table: QUALCOMM_BALANCE_TABLE,
    options: ['4,433 million', '4,343 million', '4,444 million', '4,253 million'],
    correctIndex: 1,
    explanation:
      'In Qualcomm’s FY22 Balance Sheet, Cash & cash equivalents declined from $7,116 million (FY21) to $2,773 million (FY22), a decrease of 7,116 − 2,773 = $4,343 million.',
  },
  {
    id: 'f5-q28',
    examId: 'exam-5',
    prompt:
      'From the Qualcomm Income Statement below, what is the profit/loss the company has achieved from discontinued operations for the year 2022?',
    table: QUALCOMM_INCOME_TABLE,
    options: ['(2,012) million', '(50) thousand', '(50) million', '50 million'],
    correctIndex: 2,
    explanation:
      'The row "Discontinued operations, net of income taxes" shows (50) in the FY22 column (in $ millions), representing a loss of $50 million → (50) million.',
  },
  {
    id: 'f5-q29',
    examId: 'exam-5',
    prompt:
      'What are the total revenues of Qualcomm company for the period of fourth quarter and annual of 2022?',
    table: QUALCOMM_INCOME_TABLE,
    options: [
      '9,807 million and 37,171 million',
      '11,396 million and 37,171 million',
      '9,336 million and 33,566 million',
      '11,396 million and 44,200 million',
    ],
    correctIndex: 3,
    explanation:
      'In Qualcomm’s FY 2022 financial report, Q4 FY22 total revenue was $11,396 million and full-year FY22 annual revenue was $44,200 million.',
  },
  {
    id: 'f5-q30',
    examId: 'exam-5',
    prompt: 'Find the odd one out: 462, 671, 427, 264.',
    options: ['264', '427', '671', '462'],
    correctIndex: 1,
    explanation:
      'In 462 (4+2=6), 671 (6+1=7), and 264 (2+4=6), the middle digit equals the sum of the outer two digits—so all three are exact multiples of 11. Only 427 is NOT divisible by 11.',
  },
  {
    id: 'f5-q31',
    examId: 'exam-5',
    prompt:
      'John buys an electric scooter for ₹1,15,000 and sells it at ₹94,300 after a month. What is the loss percentage?',
    table: {
      headers: ['Particulars', 'Amount (₹)'],
      rows: [
        ['Cost Price (CP)', '₹1,15,000'],
        ['Selling Price (SP)', '₹94,300'],
        ['Loss (CP − SP)', '₹20,700'],
      ],
    },
    options: ['18%', '20%', '16%', '21%'],
    correctIndex: 0,
    explanation:
      'Loss = 1,15,000 − 94,300 = ₹20,700. Loss % = (20,700 / 1,15,000) × 100 = 18%.',
  },
  {
    id: 'f5-q32',
    examId: 'exam-5',
    prompt:
      'If it takes 3 hours for a group of 10 workers to complete a task, how many hours would it take for a group of 5 workers to complete the same task?',
    table: {
      headers: ['Group', 'Workers', 'Time'],
      rows: [
        ['Group 1', '10 workers', '3 hours'],
        ['Group 2', '5 workers', '?'],
      ],
    },
    options: ['4 hours', '6 hours', '8 hours', '10 hours'],
    correctIndex: 1,
    explanation:
      'Total work = 10 workers × 3 hours = 30 worker-hours. For 5 workers: 30 / 5 = 6 hours.',
  },
  {
    id: 'f5-q33',
    examId: 'exam-5',
    prompt: 'What is the speed of the train if the distance covered is 364 Kms in 3.5 hrs?',
    table: {
      headers: ['Parameter', 'Value'],
      rows: [
        ['Distance', '364 km'],
        ['Time', '3.5 hours'],
      ],
    },
    options: ['102 kms/hr', '107 kms/hr', '105 kms/hr', '104 kms/hr'],
    correctIndex: 3,
    explanation: 'Speed = Distance / Time = 364 / 3.5 = 104 kms/hr.',
  },
  {
    id: 'f5-q34',
    examId: 'exam-5',
    prompt:
      "If John is 15 years older than his daughter Emily, what will be John's age after 10 years if his daughter Emily celebrates her 15th birthday today?",
    table: {
      headers: ['Person', 'Age Today', 'Age After 10 Years'],
      rows: [
        ['Emily', '15 yrs', '25 yrs'],
        ['John (Emily + 15)', '30 yrs', '40 yrs'],
      ],
    },
    options: ['25 yrs.', '30 yrs.', '40 yrs.', '35 yrs.'],
    correctIndex: 2,
    explanation:
      'Emily is 15 today → John is 15 + 15 = 30 years old today → After 10 years, John will be 30 + 10 = 40 yrs.',
  },
  {
    id: 'f5-q35',
    examId: 'exam-5',
    prompt: 'Find the odd one out: August, July, June, May.',
    options: ['May', 'July', 'June', 'August'],
    correctIndex: 2,
    explanation:
      'May (31 days), July (31 days), and August (31 days) all have 31 days. June is the odd one out because it has only 30 days.',
  },
  {
    id: 'f5-q36',
    examId: 'exam-5',
    prompt: 'Find the next number in the series: 5, 15, 35, 75, ___.',
    options: ['155', '145', '150', '160'],
    correctIndex: 0,
    explanation:
      'Each term follows the rule (× 2 + 5), or differences double each step (+10, +20, +40, +80): 75 + 80 = 155.',
  },
  {
    id: 'f5-q37',
    examId: 'exam-5',
    prompt:
      'If a man takes 45 seconds to complete one round of an auditorium, what would be the time required to complete 1000 rounds of the same auditorium?',
    table: {
      headers: ['Metric', 'Calculation'],
      rows: [
        ['Time for 1 round', '45 seconds'],
        ['Time for 1000 rounds', '45,000 seconds'],
        ['In minutes (÷ 60)', '750 minutes'],
      ],
    },
    options: ['10 hours', '42000 seconds', '35000 seconds', '750 minutes'],
    correctIndex: 3,
    explanation:
      'Total time = 45 seconds × 1000 = 45,000 seconds. Converting to minutes: 45,000 / 60 = 750 minutes (which equals 12.5 hours).',
  },
  {
    id: 'f5-q38',
    examId: 'exam-5',
    prompt:
      'Adam bought 100 shares at ₹20 per share. If the stock price increases to ₹50 per share, what is the percentage increase in the value of the investment?',
    table: {
      headers: ['Metric', 'Value'],
      rows: [
        ['Initial Value (100 × ₹20)', '₹2,000'],
        ['New Value (100 × ₹50)', '₹5,000'],
        ['Gain', '₹3,000'],
      ],
    },
    options: ['80%', '100%', '120%', '150%'],
    correctIndex: 3,
    explanation:
      'Percentage Increase = ((50 − 20) / 20) × 100 = (30 / 20) × 100 = 150%.',
  },
  {
    id: 'f5-q39',
    examId: 'exam-5',
    prompt:
      'Which of the following is defined as the length of the time required to recover the initial cash outlay?',
    options: [
      'Discounted payback-period',
      'Payback-period',
      'Budget period',
      'Inventory conversion period',
    ],
    correctIndex: 1,
    explanation:
      'Payback Period is the exact length of time required for an investment’s cumulative cash inflows to recover its initial cash outlay (without discounting).',
  },
  {
    id: 'f5-q40',
    examId: 'exam-5',
    prompt: 'When the face value of a bond is below the price of a bond, the bond is said to be:',
    options: ['Trading at par', 'Trading at discount', 'Trading below par', 'Trading at premium'],
    correctIndex: 3,
    explanation:
      'Face Value < Market Price means the bond’s Market Price is ABOVE its Face (Par) Value—so the bond is Trading at a Premium.',
  },
  {
    id: 'f5-q41',
    examId: 'exam-5',
    prompt: 'Which among the following type of account is recorded in the "Statement of Profit & Loss"?',
    options: ['Personal', 'Real', 'Goodwill', 'Nominal'],
    correctIndex: 3,
    explanation:
      'Nominal accounts (all incomes, revenues, expenses, gains, and losses) are closed to the Statement of Profit & Loss. Personal and Real accounts appear on the Balance Sheet.',
  },
];

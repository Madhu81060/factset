// All 59 real questions transcribed and independently verified from factset 6.pdf
// (FactSet Research Systems Inc - FY24 - Research Analyst - Paper Set 2, 59 pages covering Q1-Q39 & Q41-Q60)

const QUALCOMM_INCOME_TABLE = {
  headers: ['Qualcomm Statements of Operations ($ in millions)', 'Q4 FY22', 'Q4 FY21', 'FY22', 'FY21'],
  rows: [
    ['Total revenues', '11,396', '9,336', '44,200', '33,566'],
    ['Cost of revenues', '4,877', '3,914', '18,635', '14,262'],
    ['Research and development', '2,148', '1,879', '8,194', '7,176'],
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
  headers: ['Qualcomm Consolidated Balance Sheets ($ in millions)', 'FY 2022', 'FY 2021'],
  rows: [
    ['Cash and cash equivalents', '2,773', '7,116'],
    ['Total current assets', '20,724', '20,075'],
    ['Total assets', '$49,014', '$41,240'],
    ['Trade accounts payable', '3,796', '2,750'],
    ['Total current liabilities', '11,866', '11,951'],
    ['Long-term debt', '13,537', '13,701'],
    ['Total liabilities', '31,001', '31,290'],
    ["Total stockholders' equity", '18,013', '9,950'],
    ["Total liabilities and stockholders' equity", '$49,014', '$41,240'],
  ],
};

export const EXAM_6_QUESTIONS = [
  {
    id: 'f6-q1',
    examId: 'exam-6',
    prompt: 'Mark _______ from the holiday trip Yesterday.',
    options: ['has returned', 'had returned', 'had been returning', 'returns'],
    correctIndex: 1,
    explanation:
      'A definite completed past time marker ("Yesterday") rules out present perfect ("has returned") and simple present ("returns"), while "had been returning" is continuous. Among the given choices, "had returned" is the only valid past-tense form.',
  },
  {
    id: 'f6-q2',
    examId: 'exam-6',
    prompt: 'Virat ran _______ the field to catch the ball.',
    options: ['over', 'across', 'besides', 'through'],
    correctIndex: 1,
    explanation:
      '"Across" indicates movement from one side to another over an open, flat area like a field (whereas "through" is used for enclosed or three-dimensional spaces).',
  },
  {
    id: 'f6-q3',
    examId: 'exam-6',
    prompt: 'Johnson _______ in Australia since 1985.',
    options: ['will be living', 'has been living', 'will live', 'has lived'],
    correctIndex: 1,
    explanation:
      'Present perfect continuous ("has been living") is used with "since 1985" to express an action that began at a specific point in the past and continues into the present.',
  },
  {
    id: 'f6-q4',
    examId: 'exam-6',
    prompt: 'Roger _______ by everyone after he won the tournament.',
    options: ['congratulate', 'shall be congratulated', 'have been congratulated', 'was congratulated'],
    correctIndex: 3,
    explanation:
      '"By everyone" requires the passive voice, singular subject "Roger" needs a singular verb, and "after he won" sets simple past tense: "was congratulated".',
  },
  {
    id: 'f6-q5',
    examId: 'exam-6',
    prompt: 'Last Saturday, I _______ at Hotel.',
    options: ['had stayed', 'stay', 'stayed', 'had been stayed'],
    correctIndex: 2,
    explanation:
      '"Last Saturday" refers to a specific completed time in the past, requiring the simple past tense: "stayed".',
  },
  {
    id: 'f6-q6',
    examId: 'exam-6',
    prompt: 'Philip _______ for a run everyday.',
    options: ['going', 'went', 'will go', 'goes'],
    correctIndex: 3,
    explanation:
      'Daily habits ("everyday") take the simple present tense; with third-person singular subject "Philip", the correct form is "goes".',
  },
  {
    id: 'f6-q7',
    examId: 'exam-6',
    prompt: 'Shivaji was praised for his _______ ruling.',
    options: ['imaginary', 'visionary', 'broad', 'magical'],
    correctIndex: 1,
    explanation:
      '"Visionary" means wise, far-sighted, and forward-looking, which appropriately describes praiseworthy leadership and governance.',
  },
  {
    id: 'f6-q8',
    examId: 'exam-6',
    prompt: 'Smriti _______ girl swam across the sea for safety.',
    options: ['the 15 years old', 'a 15 years aged', 'a 15 years old', 'a 15 year old'],
    correctIndex: 3,
    explanation:
      'When an age expression acts as a compound adjective before a noun ("girl"), the unit stays singular: "a 15 year old" (not "years").',
  },
  {
    id: 'f6-q9',
    examId: 'exam-6',
    prompt: 'The British perfume has a pleasant _______.',
    options: ['cent', 'sent', 'send', 'scent'],
    correctIndex: 3,
    explanation:
      '"Scent" means a fragrance or pleasant smell, matching "perfume" (unlike "cent", "sent", or "send").',
  },
  {
    id: 'f6-q10',
    examId: 'exam-6',
    prompt: 'We _______ Rajesh for the last six months.',
    options: ['do not see', "haven't seen", 'did not see', 'are not seeing'],
    correctIndex: 1,
    explanation:
      '"For the last six months" denotes a period continuing up to the present, which requires the present perfect tense: "haven\'t seen".',
  },
  {
    id: 'f6-q11',
    examId: 'exam-6',
    prompt: 'Revenue Increased when _______',
    options: ['cost increases', 'capital increases', 'expenses increases', 'interest on capital increases'],
    correctIndex: 1,
    explanation:
      'Under the accounting equation (Assets = Liabilities + Capital), earning revenue increases net income and thus increases owner\'s equity/capital, whereas costs, expenses, and interest on capital reduce profit.',
  },
  {
    id: 'f6-q12',
    examId: 'exam-6',
    prompt: 'Which is not part of current assets?',
    options: ['copy rights', 'Machinery', 'Real Estate', 'All the above'],
    correctIndex: 3,
    explanation:
      'Copyrights (intangible asset), Machinery (PP&E), and Real Estate (fixed property) are all non-current assets. None of them belong to current assets, so "All the above" is correct.',
  },
  {
    id: 'f6-q13',
    examId: 'exam-6',
    prompt:
      'Inventory on 31st December 2022 overstated by Rs. 26,000. What was the effect on the gross profit for the year to 31st December 2023?',
    options: ['Rs, 52000 overstated', 'Rs, 26000 overstated', 'Rs, 26000 understated', 'No effect'],
    correctIndex: 2,
    explanation:
      'Closing inventory on 31st December 2022 becomes the opening inventory for 2023. Overstating 2023 opening inventory by Rs. 26,000 overstates 2023 COGS by Rs. 26,000, which understates 2023 gross profit by Rs. 26,000.',
  },
  {
    id: 'f6-q14',
    examId: 'exam-6',
    prompt: 'Acid-test Ratio is also known as',
    options: ['Current Ratio', 'Cash Ratio', 'Debt Ratio', 'None of the above'],
    correctIndex: 3,
    explanation:
      'The Acid-test ratio is also known as the Quick Ratio (or Liquid Ratio). Cash Ratio excludes accounts receivable and is distinct. Since "Quick Ratio" is not listed, "None of the above" is correct.',
  },
  {
    id: 'f6-q15',
    examId: 'exam-6',
    prompt: 'What are the items will be available under sales ledger control account?',
    options: ['Interest charged on overdue accounts', 'Discounts allowed', 'A and B', 'None of the above'],
    correctIndex: 2,
    explanation:
      'A sales ledger control account (trade receivables control account) records both interest charged on overdue customer accounts (debit) and discounts allowed to credit customers (credit).',
  },
  {
    id: 'f6-q16',
    examId: 'exam-6',
    prompt:
      'In the year 2022, XYZ company sales revenue is Rs 35,000 and accounts receivable increases by Rs 9,000. How much cash is received from customers for the period?',
    options: ['Rs 35,000', 'Rs 25,000', 'Rs 44,000', 'Rs 9,000'],
    correctIndex: 1,
    explanation:
      'Cash received from customers = Sales Revenue − Increase in Accounts Receivable = Rs 35,000 − Rs 9,000 = Rs 26,000. Note: The original FactSet PDF prints Option B as "Rs 25,000" (a source typo for Rs 26,000), making Option B the intended/closest choice.',
  },
  {
    id: 'f6-q17',
    examId: 'exam-6',
    prompt: 'Accounting conventions includes _______',
    options: [
      'Consistency convention',
      'Full disclosure convention',
      'Depreciation convention',
      'Only A and B',
      'Only B and C',
    ],
    correctIndex: 3,
    explanation:
      'The four standard accounting conventions are Consistency, Full Disclosure, Conservatism (Prudence), and Materiality. "Depreciation convention" is not an accounting convention, so "Only A and B" is correct.',
  },
  {
    id: 'f6-q18',
    examId: 'exam-6',
    prompt:
      'XYZ company sales are Rs. 2,00,000, the expenses are Rs. 60,000 and the net profit is Rs. 40,000. What is the gross profit as a percentage of the sales?',
    options: ['25%', '50%', '70%', '80%'],
    correctIndex: 1,
    explanation:
      'Gross Profit = Net Profit + Expenses = Rs. 40,000 + Rs. 60,000 = Rs. 1,00,000. Gross Profit % of Sales = (1,00,000 / 2,00,000) × 100 = 50%.',
  },
  {
    id: 'f6-q19',
    examId: 'exam-6',
    prompt: 'The accounting cycle includes',
    options: ['Classification', 'Interpretation', 'Recording', 'All the above'],
    correctIndex: 3,
    explanation:
      'The accounting cycle encompasses recording transactions (journal), classifying into accounts (ledger), summarizing (financial statements), and interpreting financial results.',
  },
  {
    id: 'f6-q20',
    examId: 'exam-6',
    prompt:
      'A machine costing Rs 1,20,000 is depreciated by 25% per annum on the diminishing balance method. What is the depreciation charge at the end of the second year?',
    options: ['Rs. 30,000', 'Rs. 40,000', 'Rs. 22,500', 'Rs. 25,000'],
    correctIndex: 2,
    explanation:
      'Year 1 depreciation = 25% × Rs. 1,20,000 = Rs. 30,000. Written Down Value after Year 1 = Rs. 1,20,000 − Rs. 30,000 = Rs. 90,000. Year 2 depreciation = 25% × Rs. 90,000 = Rs. 22,500.',
  },
  {
    id: 'f6-q21',
    examId: 'exam-6',
    prompt:
      'Virat sells goods on credit to Rohit. Rohit returns some of these goods to Virat. Which document will Virat send to Rohit?',
    options: ['Debit note', 'Credit note', 'Invoice', 'Statement of account'],
    correctIndex: 1,
    explanation:
      'When a buyer returns goods sold on credit, the seller (Virat) issues a Credit note to acknowledge the sales return and reduce the amount owed by the customer (Rohit).',
  },
  {
    id: 'f6-q22',
    examId: 'exam-6',
    prompt:
      'Sabha Agarwal is an owner of the business; she takes stock for her own use. What are ledger account entries to record this?',
    options: [
      'Debit Drawings account, credit purchases account',
      'Debit Drawings account, credit stock account',
      'Debit sales account, credit stock account',
      'Debit purchases account, credit drawings account',
    ],
    correctIndex: 0,
    explanation:
      'Under standard periodic accounting, goods withdrawn by the owner for personal use are recorded at cost by debiting Drawings (reducing owner\'s equity) and crediting Purchases (reducing goods available for sale).',
  },
  {
    id: 'f6-q23',
    examId: 'exam-6',
    prompt: 'What is the benefit of financial accounting?',
    options: [
      'Protecting and safeguarding business assets',
      'Facilities rational decision making',
      'Both A and B',
      'None of the above',
    ],
    correctIndex: 2,
    explanation:
      'Financial accounting maintains systematic records that help safeguard business assets and generates financial statements that facilitate rational decision-making by stakeholders.',
  },
  {
    id: 'f6-q24',
    examId: 'exam-6',
    prompt: 'Primary source of long-term debt financing is _______?',
    options: ['Bonds', 'Leases', 'Both A and B', 'None of the above'],
    correctIndex: 2,
    explanation:
      'Both corporate bonds and long-term capital/finance leases are primary sources of long-term debt financing.',
  },
  {
    id: 'f6-q25',
    examId: 'exam-6',
    prompt: 'Balance sheet defines _______',
    options: [
      "Assets = Liabilities – Stockholder's equity",
      "Assets + Liabilities = Stockholder's equity",
      'Assets + Stockholders equity = Liabilities',
      'None of the above',
    ],
    correctIndex: 3,
    explanation:
      "The fundamental balance sheet identity is Assets = Liabilities + Stockholders' equity. None of the first three options matches this formula, so 'None of the above' is correct.",
  },
  {
    id: 'f6-q26',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Consolidated Balance Sheets below, what is the value related to financial assets of Current assets of the company as of 2022?',
    table: QUALCOMM_BALANCE_TABLE,
    options: ['49,014 million', '41,240 million', '20,724 million', '20,075 million'],
    correctIndex: 2,
    explanation:
      'From Qualcomm\'s Consolidated Balance Sheet as of FY 2022, Total current assets were $20,724 million ($49,014 million is Total assets for 2022, and $20,075 million is Current assets for 2021).',
  },
  {
    id: 'f6-q27',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Statements of Operations below, what is the profit/loss the company has achieved from continuing operations for the year 2021?',
    table: QUALCOMM_INCOME_TABLE,
    options: ['9,043 million', '2,798 thousand', '12,936 million', '2,873 million'],
    correctIndex: 0,
    explanation:
      'From Qualcomm\'s FY21 Statement of Operations, Income from continuing operations for full year 2021 was $9,043 million.',
  },
  {
    id: 'f6-q28',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Consolidated Balance Sheets below, what is the value related to working capital of the company as of 2022?',
    table: QUALCOMM_BALANCE_TABLE,
    options: ['18,013 million', '8,124 million', '9,950 million', '8,858 million'],
    correctIndex: 3,
    explanation:
      'Working Capital = Total Current Assets − Total Current Liabilities = $20,724 million − $11,866 million = $8,858 million.',
  },
  {
    id: 'f6-q29',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Statements of Operations below, what is the consolidated value of Cost of revenue and Research & development for the period of 2021?',
    table: QUALCOMM_INCOME_TABLE,
    options: ['16,601 million', '21,438 million', '7,047 million', '26,829 million'],
    correctIndex: 1,
    explanation:
      'For FY21: Cost of revenues ($14,262 million) + Research and development ($7,176 million) = $21,438 million.',
  },
  {
    id: 'f6-q30',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Statements of Operations below, what are the total revenues of Qualcomm company for the period of fourth quarter and annual of 2022?',
    table: QUALCOMM_INCOME_TABLE,
    options: [
      '9,807 million and 37,171 million',
      '11,396 million and 37,171 million',
      '9,336 million and 33,566 million',
      '11,396 million and 44,200 million',
    ],
    correctIndex: 3,
    explanation:
      'From Qualcomm\'s Statement of Operations: Total revenues were $11,396 million for Q4 FY22 and $44,200 million for annual FY22.',
  },
  {
    id: 'f6-q31',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Consolidated Balance Sheets below, what is the increased value of trade accounts payable from the year 2021 to 2022?',
    table: QUALCOMM_BALANCE_TABLE,
    options: ['1,046 million', '2,358 million', '1,089 million', '1,406 million'],
    correctIndex: 0,
    explanation:
      'Trade accounts payable increased from $2,750 million (FY21) to $3,796 million (FY22): $3,796M − $2,750M = $1,046 million.',
  },
  {
    id: 'f6-q32',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Consolidated Balance Sheets below, what is the decreased value of Cash and cash equivalents from the year 2021 to 2022?',
    table: QUALCOMM_BALANCE_TABLE,
    options: ['4,433 million', '4,343 million', '4,444 million', '4,253 million'],
    correctIndex: 1,
    explanation:
      'Cash and cash equivalents decreased from $7,116 million (FY21) to $2,773 million (FY22): $7,116M − $2,773M = $4,343 million.',
  },
  {
    id: 'f6-q33',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Statements of Operations below, what is the operating profit/loss for period of Q4 2022?',
    table: QUALCOMM_INCOME_TABLE,
    options: ['15,860 million', '3,666 million', '3,470 million', '14,998 million'],
    correctIndex: 1,
    explanation:
      'Operating income for Q4 FY22 was $3,666 million ($15,860 million is the full-year FY22 operating income, not Q4).',
  },
  {
    id: 'f6-q34',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Statements of Operations below, what is the profit/loss the company has achieved from discontinued operations for the year 2022?',
    table: QUALCOMM_INCOME_TABLE,
    options: ['(2,012) million', '(50) thousand', '(50) million', '50 million'],
    correctIndex: 2,
    explanation:
      'Discontinued operations, net of income taxes for FY22 was $(50) million. Parentheses indicate a loss and the statement is in $ millions, so "(50) million" is correct.',
  },
  {
    id: 'f6-q35',
    examId: 'exam-6',
    prompt:
      'Based on Qualcomm Consolidated Balance Sheets below, what is the value related to financial liabilities of Current liabilities of the company as of 2021?',
    table: QUALCOMM_BALANCE_TABLE,
    options: ['20,075 million', '11,866 million', '31,001 million', '11,951 million'],
    correctIndex: 3,
    explanation:
      'From Qualcomm\'s Consolidated Balance Sheet, Total current liabilities as of FY 2021 were $11,951 million ($11,866 million is FY 2022 current liabilities).',
  },
  {
    id: 'f6-q36',
    examId: 'exam-6',
    prompt: 'Find the odd one out: 462, 671, 427, 264.',
    options: ['264', '427', '671', '462'],
    correctIndex: 1,
    explanation:
      'In 462 (4+2=6), 671 (6+1=7), and 264 (2+4=6), the middle digit equals the sum of the outer digits and each is divisible by 11. Only 427 breaks this pattern (4+7=11 ≠ 2; not divisible by 11).',
  },
  {
    id: 'f6-q37',
    examId: 'exam-6',
    prompt:
      'Adam bought 100 shares at ₹20 per share. If the stock price increases to ₹50 per share, what is the percentage increase in the value of the investment?',
    options: ['80%', '100%', '120%', '150%'],
    correctIndex: 3,
    explanation:
      'Initial value = 100 × ₹20 = ₹2,000. New value = 100 × ₹50 = ₹5,000. Percentage increase = ((5,000 − 2,000) / 2,000) × 100 = 150%.',
  },
  {
    id: 'f6-q38',
    examId: 'exam-6',
    prompt:
      'John buys an electric scooter for ₹1,15,000 and sells it at ₹94,300 after a month. What is the loss percentage?',
    options: ['18%', '20%', '16%', '21%'],
    correctIndex: 0,
    explanation:
      'Loss = ₹1,15,000 − ₹94,300 = ₹20,700. Loss % = (20,700 / 1,15,000) × 100 = 18%.',
  },
  {
    id: 'f6-q39',
    examId: 'exam-6',
    prompt:
      'If a man takes 45 seconds to complete one round of an auditorium, what would be the time required to complete 1000 rounds of the same auditorium?',
    options: ['10 hours', '42000 seconds', '35000 seconds', '750 minutes'],
    correctIndex: 3,
    explanation:
      'Total time = 45 seconds × 1,000 = 45,000 seconds. Dividing by 60 converts this to 750 minutes (12.5 hours).',
  },
  {
    id: 'f6-q40',
    examId: 'exam-6',
    prompt:
      "If John is 15 years older than her daughter Emily, what will be John's age after 10 years if his daughter Emily celebrates her 15th birthday today?",
    options: ['25 yrs.', '30 yrs.', '40 yrs.', '35 yrs.'],
    correctIndex: 2,
    explanation:
      "Emily's current age = 15 years. John's current age = 15 + 15 = 30 years. After 10 years, John's age = 30 + 10 = 40 years.",
  },
  {
    id: 'f6-q41',
    examId: 'exam-6',
    prompt: 'Find the next number in the series: 24, 22, 18, 16, 12, __.',
    options: ['8', '14', '10', '6'],
    correctIndex: 2,
    explanation:
      'The series alternates −2 and −4: 24 − 2 = 22, 22 − 4 = 18, 18 − 2 = 16, 16 − 4 = 12. Applying −2 next gives 12 − 2 = 10.',
  },
  {
    id: 'f6-q42',
    examId: 'exam-6',
    prompt: 'What is the speed of the train if the distance covered is 364 Kms in 3.5 hrs.',
    options: ['102 kms/hr', '107 kms/hr', '105 kms/hr', '104 kms/hr'],
    correctIndex: 3,
    explanation: 'Speed = Distance / Time = 364 / 3.5 = 728 / 7 = 104 kms/hr.',
  },
  {
    id: 'f6-q43',
    examId: 'exam-6',
    prompt: 'Find the next number in the series: 5, 15, 35, 75, __.',
    options: ['155', '145', '150', '160'],
    correctIndex: 0,
    explanation:
      'Differences double each step: +10, +20, +40, so the next difference is +80: 75 + 80 = 155 (also each term = 2 × previous + 5).',
  },
  {
    id: 'f6-q44',
    examId: 'exam-6',
    prompt: 'Find the odd one out: August, July, June, May',
    options: ['May', 'July', 'June', 'August'],
    correctIndex: 2,
    explanation: 'May, July, and August each have 31 days, while June has only 30 days.',
  },
  {
    id: 'f6-q45',
    examId: 'exam-6',
    prompt:
      'The retention ratio of a firm is 40% and the net income earned is ₹2,50,000. How much of dividends the firm has paid out?',
    options: ['₹1,00,000', '₹1,50,000', '₹1,20,000', '₹80,000'],
    correctIndex: 1,
    explanation:
      'Dividend payout ratio = 1 − Retention ratio = 1 − 40% = 60%. Dividends paid = 60% × ₹2,50,000 = ₹1,50,000 (₹1,00,000 is retained earnings).',
  },
  {
    id: 'f6-q46',
    examId: 'exam-6',
    prompt: "Which of the following is shown on the 'Statement of Profit & Loss'?",
    options: ['Rent', 'Bad debts', 'Salaries', 'Interest expense', 'All the above'],
    correctIndex: 4,
    explanation:
      'Rent, bad debts, salaries, and interest expense are all expenses reported on the Statement of Profit & Loss (Income Statement).',
  },
  {
    id: 'f6-q47',
    examId: 'exam-6',
    prompt: 'When the face value of a bond is below the price of a bond, the bond is said to be:',
    options: ['Trading at par', 'Trading at discount', 'Trading below par', 'Trading at premium'],
    correctIndex: 3,
    explanation:
      'If Face Value < Market Price, then Market Price > Face Value, which means the bond is trading at a premium.',
  },
  {
    id: 'f6-q48',
    examId: 'exam-6',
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
      'The payback period is the length of time needed for cumulative undiscounted cash inflows to recover the initial cash investment.',
  },
  {
    id: 'f6-q49',
    examId: 'exam-6',
    prompt:
      "A firm has a capital structure of ₹8,00,00,000 debt and ₹2,00,00,000 equity. The firm reported a net income of ₹1,70,00,000. What is the firm's return on equity?",
    options: ['117.6%', '21.3%', '85.0%', '28.3%'],
    correctIndex: 2,
    explanation:
      'Return on Equity (ROE) = Net Income / Equity = ₹1,70,00,000 / ₹2,00,00,000 = 0.85 = 85.0%.',
  },
  {
    id: 'f6-q50',
    examId: 'exam-6',
    prompt:
      'Two securities have different expected rate of return. Their risk can be compared with:',
    options: [
      'Variance of securities',
      'Alpha of securities',
      'Coefficient of variation',
      'Standard deviation of securities',
    ],
    correctIndex: 2,
    explanation:
      'When expected returns differ, relative risk is compared using the Coefficient of Variation (CV = Standard Deviation / Expected Return), which measures risk per unit of return.',
  },
  {
    id: 'f6-q51',
    examId: 'exam-6',
    prompt:
      'What is the Earnings Per Share (EPS) of a company if the company earned ₹1,00,000 last year in after-tax profits, has 1.2 million in retained earnings at the year-end and has 2,00,000 common shares outstanding?',
    options: ['0.5', '6.5', '6.0', '5.5'],
    correctIndex: 0,
    explanation:
      'EPS = After-tax Net Profit / Common Shares Outstanding = ₹1,00,000 / 2,00,000 = 0.5. Retained earnings is a cumulative balance sheet account and is excluded from EPS.',
  },
  {
    id: 'f6-q52',
    examId: 'exam-6',
    prompt:
      "Which among the following type of account is recorded in the 'Statement of Profit & Loss'?",
    options: ['Personal', 'Real', 'Goodwill', 'Nominal'],
    correctIndex: 3,
    explanation:
      'Nominal accounts (revenues, gains, expenses, and losses) are recorded in the Statement of Profit & Loss. Personal and Real accounts (including Goodwill) appear on the Balance Sheet.',
  },
  {
    id: 'f6-q53',
    examId: 'exam-6',
    prompt: 'In proper capital budgeting analysis, we evaluate incremental ___________',
    options: ['Accounting income', 'Earnings', 'Operating Profit', 'Cash Flow'],
    correctIndex: 3,
    explanation:
      'Capital budgeting techniques (NPV, IRR, Payback) evaluate incremental after-tax cash flows rather than accrual accounting income or operating profit.',
  },
  {
    id: 'f6-q54',
    examId: 'exam-6',
    prompt: "'Maximizing the value of the firm's common stock' is the long-run objective of:",
    options: ['Financial management', 'Wealth management', 'Financial accounting', 'Financial planning'],
    correctIndex: 0,
    explanation:
      'The primary long-run goal of corporate financial management is maximizing shareholder wealth, measured by maximizing the market value of the firm\'s common stock.',
  },
  {
    id: 'f6-q55',
    examId: 'exam-6',
    prompt:
      "Which of the following refers to the length of time between the company's actual cash expenditure and its own cash receipt?",
    options: [
      'Net operating cycle',
      'Working capital cycle',
      'Gross operating cycle',
      'Cash conversion cycle',
    ],
    correctIndex: 3,
    explanation:
      'The Cash Conversion Cycle (CCC = DIO + DSO − DPO) measures the elapsed days between a firm\'s actual cash outlay for inputs and its cash receipt from customer collections.',
  },
  {
    id: 'f6-q56',
    examId: 'exam-6',
    prompt:
      'Which of the following actions helps a company to improve/lower its debt-to-total assets ratio?',
    options: [
      'Borrow more debt.',
      'Shift long term debt to short term debt',
      'Sell common stock.',
      'Shift short term debt to long term debt.',
    ],
    correctIndex: 2,
    explanation:
      'Debt-to-Total Assets = Total Debt / Total Assets. Selling common stock increases cash (Total Assets) and equity while keeping Total Debt constant, lowering the ratio. Shifting debt maturities leaves Total Debt unchanged.',
  },
  {
    id: 'f6-q57',
    examId: 'exam-6',
    prompt: 'Working capital management deals with which of the following:',
    options: [
      'Non-current assets',
      'Current assets and current liabilities',
      'Non-current liabilities',
      'Only current liabilities',
    ],
    correctIndex: 1,
    explanation:
      'Working capital equals Current Assets minus Current Liabilities, so working capital management focuses on short-term current assets and current liabilities.',
  },
  {
    id: 'f6-q58',
    examId: 'exam-6',
    prompt: 'CAPM stands for:',
    options: [
      'Capital Asset Profitable Model',
      'Capital Asset Principal Model',
      'Capital Asset Pricing Model',
      'Capital Amount Pricing Model',
    ],
    correctIndex: 2,
    explanation:
      'CAPM stands for Capital Asset Pricing Model, which prices risky assets based on the risk-free rate, beta (systematic risk), and expected market risk premium.',
  },
  {
    id: 'f6-q59',
    examId: 'exam-6',
    prompt:
      'The comparison of cash flows recorded at different time-period by _______________ is supported by time value of money.',
    options: [
      'Deducting the differences in cash flows at different time-period.',
      'Discounting all cash flows to a common point of time.',
      'Compounding all cash flows to a common point of time.',
      'Either Discounting or Compounding the cash flows to a common point of time.',
    ],
    correctIndex: 3,
    explanation:
      'Under the time value of money, cash flows occurring at different dates can only be compared by moving them to the same point in time—either by discounting to a common earlier date (PV) or compounding to a common future date (FV).',
  },
];

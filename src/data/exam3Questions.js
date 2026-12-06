// All 24 real questions transcribed cleanly from factset 3.pdf for Exam 3, with verified answers, tables & explanations
export const EXAM_3_QUESTIONS = [
  {
    id: 'f3-q1',
    examId: 'exam-3',
    prompt: 'If sales are Rs. 10,00,000 and net profit is Rs. 5,20,000, the Net Profit Ratio is:',
    table: {
      headers: ['Particulars', 'Amount (Rs.)'],
      rows: [
        ['Sales', 'Rs. 10,00,000'],
        ['Net Profit', 'Rs. 5,20,000'],
      ],
    },
    options: ['24%', '52%', '48%', 'None of the above'],
    correctIndex: 1,
    explanation:
      'Net Profit Ratio = (Net Profit / Sales) × 100 = (5,20,000 / 10,00,000) × 100 = 52%.',
  },
  {
    id: 'f3-q2',
    examId: 'exam-3',
    prompt: 'Computer taken by a company on hire basis for a period of 12 months is _______.',
    options: ['Current asset', 'Expense', 'Fixed asset', 'None of the above'],
    correctIndex: 1,
    explanation:
      'Because the computer is hired (short-term lease of 12 months) rather than owned by the company, the hire charges are recorded as an Expense.',
  },
  {
    id: 'f3-q3',
    examId: 'exam-3',
    prompt: 'Switzerland is known for its _______ environment.',
    options: ['Unpleasant', 'Lugubrious', 'Salubrious', 'Vituperative'],
    correctIndex: 2,
    explanation:
      '"Salubrious" means health-giving, clean, and pleasant—fitting Switzerland’s renowned natural environment. (Lugubrious = mournful; Vituperative = bitter/abusive).',
  },
  {
    id: 'f3-q4',
    examId: 'exam-3',
    prompt: 'Which one of the following words given below is different?',
    options: ['Grapes', 'Radish', 'Potato', 'Onion'],
    correctIndex: 0,
    explanation:
      'Grapes is a fruit that grows above the ground on vines, whereas Radish, Potato, and Onion are vegetables that grow underground.',
  },
  {
    id: 'f3-q5',
    examId: 'exam-3',
    prompt:
      "XYZ firm reports total liabilities of ₹ 8,00,000 and owner's equity of ₹ 12,00,000. The total worth of the firm's assets will be:",
    table: {
      headers: ['Balance Sheet Component', 'Amount (₹)'],
      rows: [
        ['Total Liabilities', '₹ 8,00,000'],
        ["Owner's Equity", '₹ 12,00,000'],
      ],
    },
    options: ['₹ 4,00,000', '₹ 20,00,000', '₹ 12,00,000', '₹ 8,00,000'],
    correctIndex: 1,
    explanation:
      "By the Accounting Equation: Total Assets = Total Liabilities + Owner's Equity = ₹ 8,00,000 + ₹ 12,00,000 = ₹ 20,00,000.",
  },
  {
    id: 'f3-q6',
    examId: 'exam-3',
    prompt:
      'Two spiders of length 2 cm and 2.4 cm crawl in opposite directions with average speeds of 5 and 6 mm per second respectively. How many seconds will they take to cross each other?',
    table: {
      headers: ['Spider', 'Length', 'Speed'],
      rows: [
        ['Spider 1', '2 cm (= 20 mm)', '5 mm/sec'],
        ['Spider 2', '2.4 cm (= 24 mm)', '6 mm/sec'],
      ],
    },
    options: ['1.5', '4.4', '4.0', '2.8'],
    correctIndex: 2,
    explanation:
      'Total distance to cross = 20 mm + 24 mm = 44 mm. Moving in opposite directions, relative speed = 5 + 6 = 11 mm/s. Time = 44 / 11 = 4.0 seconds.',
  },
  {
    id: 'f3-q7',
    examId: 'exam-3',
    prompt:
      'Choose the closest meaning of the underlined word: Their government "imposed" emergency on account of economic crisis.',
    options: ['Clamped down', 'Brought forward', 'Intended to', 'Plagued by'],
    correctIndex: 0,
    explanation:
      '"Clamped down" means strictly enforced or imposed severe restrictions/measures such as an emergency.',
  },
  {
    id: 'f3-q8',
    examId: 'exam-3',
    prompt: 'Operating Margin can be numerically expressed in the form of which equation?',
    options: [
      '[(Net profits – operating expenses) / Revenue]',
      '[(Net profits – operating revenue) / Revenue]',
      '[(Gross profits – operating expenses) / Revenue]',
      '[(Gross profits – Non operating expenses) / Revenue]',
    ],
    correctIndex: 2,
    explanation:
      'Operating Profit (EBIT) = Gross Profit − Operating Expenses. Dividing Operating Profit by Revenue gives Operating Margin = (Gross profits − operating expenses) / Revenue.',
  },
  {
    id: 'f3-q9',
    examId: 'exam-3',
    prompt: 'To determine the present value, which of the following is considered?',
    options: ['Compounding rate', 'Discounting rate', 'Inflation rate', 'Deflation rate'],
    correctIndex: 1,
    explanation:
      'Present Value (PV) brings future cash flows back to today’s value by dividing by (1 + r)^n, where r is the Discounting rate. (Compounding rate is used for Future Value).',
  },
  {
    id: 'f3-q10',
    examId: 'exam-3',
    prompt: 'Equity = Fixed assets + _______ − Long term liabilities',
    options: ['Current assets', 'Working capital', 'Current liabilities', 'Borrowing'],
    correctIndex: 1,
    explanation:
      'Equity = Total Assets − Total Liabilities = (Fixed Assets + Current Assets) − (Current Liabilities + Long-Term Liabilities) = Fixed Assets + (Current Assets − Current Liabilities) − Long-Term Liabilities = Fixed Assets + Working Capital − Long-Term Liabilities.',
  },
  {
    id: 'f3-q11',
    examId: 'exam-3',
    prompt:
      'The average weight of 15 girls in a class is 45 kgs. The average weight of the class of 40 students is 50 kgs. What is the average weight of the 25 boys in the class?',
    table: {
      headers: ['Group', 'Count', 'Average Weight'],
      rows: [
        ['Total Class', '40 students', '50 kgs'],
        ['Girls', '15 girls', '45 kgs'],
        ['Boys', '25 boys', '?'],
      ],
    },
    options: ['51 kgs', '52 kgs', '53 kgs', '54 kgs'],
    correctIndex: 2,
    explanation:
      'Total class weight = 40 × 50 = 2000 kg. Total girls weight = 15 × 45 = 675 kg. Total boys weight = 2000 − 675 = 1325 kg. Average weight of 25 boys = 1325 / 25 = 53 kgs.',
  },
  {
    id: 'f3-q12',
    examId: 'exam-3',
    prompt:
      'Choose the closest meaning of the underlined phrase: I wouldn\'t like to "go through that again".',
    options: ['Travel', 'Subject', 'Attack', 'Experience'],
    correctIndex: 3,
    explanation:
      'The phrasal verb "go through" means to undergo or experience an event or difficult situation.',
  },
  {
    id: 'f3-q13',
    examId: 'exam-3',
    prompt: 'From the variables below, find out the correct equation for Cost of goods sold:',
    table: {
      headers: ['Symbol', 'Meaning'],
      rows: [
        ['A', 'Opening Inventory'],
        ['B', 'Purchases'],
        ['C', 'Closing Inventory'],
        ['D', 'Cost of Goods Sold (COGS)'],
      ],
    },
    options: ['D − A = B + C', 'A + B = D − C', 'A + B = C + D', 'A − C = D + B'],
    correctIndex: 2,
    explanation:
      'Cost of Goods Sold = Opening Inventory + Purchases − Closing Inventory → D = A + B − C. Adding C to both sides gives A + B = C + D.',
  },
  {
    id: 'f3-q14',
    examId: 'exam-3',
    prompt: 'Find the odd one from the following:',
    options: ['Keyboard', 'Mice', 'MS Word', 'Monitor'],
    correctIndex: 2,
    explanation:
      'MS Word is a software application, whereas Keyboard, Mice, and Monitor are physical computer hardware devices.',
  },
  {
    id: 'f3-q15',
    examId: 'exam-3',
    prompt:
      'In a factory, an amount of 1,00,000 was spent for the overhauling of existing machinery, which resulted in doubling the working capacity of the machine. During the same year, an expenditure of 2,00,000 was incurred to maintain the production capacity of an old boiler plant. What is true?',
    table: {
      headers: ['Expenditure Item', 'Amount', 'Effect'],
      rows: [
        ['Machinery Overhauling', '1,00,000', 'Doubles working capacity'],
        ['Old Boiler Plant Maintenance', '2,00,000', 'Maintains existing capacity'],
      ],
    },
    options: [
      'Both are capital expenditure',
      'Both are Revenue expenditure',
      'Revenue expenditure 2,00,000 and Capital expenditure 1,00,000',
      'Revenue expenditure 1,00,000 and Capital expenditure 2,00,000',
    ],
    correctIndex: 2,
    explanation:
      'Expenditure that increases earning/working capacity (overhauling that doubles capacity: 1,00,000) is Capital Expenditure. Expenditure that only maintains existing capacity (boiler upkeep: 2,00,000) is Revenue Expenditure.',
  },
  {
    id: 'f3-q16',
    examId: 'exam-3',
    prompt: 'Below are statements regarding DEBT. Identify which one is true:',
    options: [
      'Debt provides voting rights to the bondholders.',
      'Debt is an ownership interest in the firm.',
      "Corporation's payment of interest on the debt is fully taxable.",
      'Unpaid debt can result in bankruptcy or financial failure',
    ],
    correctIndex: 3,
    explanation:
      'Debt is a contractual obligation—failing to pay interest or principal can force bankruptcy or financial failure. (Bondholders do not get voting/ownership rights, and corporate interest is tax-deductible).',
  },
  {
    id: 'f3-q17',
    examId: 'exam-3',
    prompt: 'Given sales is 1,00,000 and Gross profit is 20,000, the gross profit ratio is:',
    table: {
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Sales', '1,00,000'],
        ['Gross Profit', '20,000'],
      ],
    },
    options: ['25%', '40%', '20%', '45%'],
    correctIndex: 2,
    explanation:
      'Gross Profit Ratio = (Gross Profit / Sales) × 100 = (20,000 / 1,00,000) × 100 = 20%.',
  },
  {
    id: 'f3-q18',
    examId: 'exam-3',
    prompt: 'Find the odd one out from the series: 4, 8, 10, 18, 20, 25, 28, 32, 34.',
    options: ['10', '28', '34', '25'],
    correctIndex: 3,
    explanation:
      'Every number in the series (4, 8, 10, 18, 20, 28, 32, 34) is an even number except 25, which is the only odd number.',
  },
  {
    id: 'f3-q19',
    examId: 'exam-3',
    prompt: 'Complete the sequence: (5, 7, 6); (9, 11, 10); (13, 15, 14); (17, 19, 18); _______',
    options: ['(21, 20, 22)', '(20, 21, 22)', '(22, 26, 25)', '(21, 23, 22)'],
    correctIndex: 3,
    explanation:
      'Each corresponding number increases by +4 from one triplet to the next: 17 + 4 = 21, 19 + 4 = 23, and 18 + 4 = 22 → (21, 23, 22).',
  },
  {
    id: 'f3-q20',
    examId: 'exam-3',
    prompt: 'What is the value related to total revenue for the year 2021?',
    options: ['11,209.9 millions', '11,305.5 millions', '1,049.5 millions', 'None of the above'],
    correctIndex: 1,
    explanation:
      'In the company’s 2021 income statement extract, total revenue across all segments is 11,305.5 millions (note: 11,209.9 millions is specifically the Building Material segment revenue).',
  },
  {
    id: 'f3-q21',
    examId: 'exam-3',
    prompt: 'Which of the following come under investing activities in the cash flow statement?',
    options: [
      'Disposal of subsidiaries',
      'Dividend received from associates and Joint ventures',
      'Investment income from wealth management products',
      'All of the above',
    ],
    correctIndex: 3,
    explanation:
      'Proceeds from disposal of subsidiaries, dividends received from associates/joint ventures, and investment income from wealth management products are all Investing Activity cash flows under IFRS/IAS 7.',
  },
  {
    id: 'f3-q22',
    examId: 'exam-3',
    prompt: 'From the below data, calculate the Dividend Payout Ratio:',
    table: {
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Annual Dividends Paid', '13,000'],
        ['Net Income (Same Year)', '46,000'],
      ],
    },
    options: ['28%', '43%', '35%', '19%'],
    correctIndex: 0,
    explanation:
      'Dividend Payout Ratio = (Dividends / Net Income) × 100 = (13,000 / 46,000) × 100 = 28.26% ≈ 28%.',
  },
  {
    id: 'f3-q23',
    examId: 'exam-3',
    prompt:
      'Lenovo Group Limited compiled the following financial information as of 31st December 2021. Find the Total Assets of Lenovo Group Limited as on 31st December 2021:',
    table: {
      headers: ['Financial Information (as of 31st Dec 2021)', 'Amount'],
      rows: [
        ['Sales revenue', '500,000'],
        ['Plant and machinery', '220,000'],
        ['Common stock', '100,000'],
        ['Inventory', '560,000'],
        ['Borrowings', '50,000'],
        ['Cash and cash equivalents', '200,000'],
        ['Taxation payable', '20,000'],
        ['Trade receivable', '120,000'],
      ],
    },
    options: ['1,200,000', '1,100,000'],
    correctIndex: 1,
    explanation:
      'Include ONLY Asset items: Plant & machinery (220,000) + Inventory (560,000) + Cash & cash equivalents (200,000) + Trade receivable (120,000) = 1,100,000. (Sales revenue is income, Common stock is equity, Borrowings & Taxation payable are liabilities).',
  },
  {
    id: 'f3-q24',
    examId: 'exam-3',
    prompt:
      'A sum of ₹ 30,000 becomes ₹ 34,500 at the end of 3 years when calculated at simple interest. What is the rate of interest?',
    table: {
      headers: ['Parameter', 'Value'],
      rows: [
        ['Principal (P)', '₹ 30,000'],
        ['Final Amount (A)', '₹ 34,500'],
        ['Time (T)', '3 years'],
      ],
    },
    options: ['4%', '5%', '2%', '3%'],
    correctIndex: 1,
    explanation:
      'Simple Interest (SI) = 34,500 − 30,000 = ₹ 4,500. Using SI = (P × R × T) / 100 → 4,500 = (30,000 × R × 3) / 100 → 4,500 = 900R → R = 5% per annum.',
  },
];

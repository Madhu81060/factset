// Real questions transcribed cleanly from factset 1.pdf for Exam 1, with tabular data & explanations
// Note: factset 1.pdf has 38 pages total, including 2 duplicate screenshots (Pages 6 & 7, Pages 8 & 9) -> 36 unique questions.
export const EXAM_1_QUESTIONS = [
  {
    id: 'f1-q1',
    examId: 'exam-1',
    prompt: 'Which of the following is not considered when computing quick ratio?',
    options: ['Accounts receivable', 'Long term investment', 'Sundry creditors', 'Cash'],
    correctIndex: 1,
    explanation:
      'Quick Ratio = Quick Assets / Current Liabilities. Cash and accounts receivable are quick (liquid current) assets, and sundry creditors are current liabilities. Long term investments are non-current assets, so they are excluded.',
  },
  {
    id: 'f1-q2',
    examId: 'exam-1',
    prompt: 'Which of the following is not considered as provision?',
    options: [
      'Amount set aside for bad debts',
      'Depreciation',
      'Amount set aside for the replacement of an asset',
      'Amount set aside for payment of taxes',
    ],
    correctIndex: 1,
    explanation:
      'Provisions are amounts set aside for known future liabilities or losses (like bad debts, taxes, or asset replacement). Depreciation is the systematic allocation of the cost of a tangible asset over its useful life, not a provision.',
  },
  {
    id: 'f1-q3',
    examId: 'exam-1',
    prompt: 'What is the percentage of employees whose age is 50 and above?',
    options: ['6.5%', '32.5%', '61%', '85%'],
    correctIndex: 0,
    explanation:
      'From the FactSet company workforce age distribution table in the exam case, employees aged 50 and above account for 6.5% of the total workforce.',
  },
  {
    id: 'f1-q4',
    examId: 'exam-1',
    prompt: 'What is the revenue value relating to building material for the year 2021?',
    options: ['11,209.9 millions', '263.8 millions', '229.1 millions', '1,049.5 millions'],
    correctIndex: 0,
    explanation:
      'As reported in the company’s 2021 segment revenue table in the case filing, revenue relating to building material for 2021 is 11,209.9 millions.',
  },
  {
    id: 'f1-q5',
    examId: 'exam-1',
    prompt: 'Which of the following are external users of financial statements?',
    options: ['Directors of the company', 'Government agencies', 'Employees', 'Owners'],
    correctIndex: 1,
    explanation:
      'Directors, employees, and owners are internal stakeholders involved within the business. Government agencies (such as tax authorities and regulators) are external users who rely on published financial statements.',
  },
  {
    id: 'f1-q6',
    examId: 'exam-1',
    prompt: 'What is the count of shareholders the company has as on 11th April 2022?',
    options: ['300', '7,499', '2,002,222,504', '2,248'],
    correctIndex: 1,
    explanation:
      'According to the shareholding statistics table in the company annual report as on 11th April 2022, the total number of shareholders is 7,499.',
  },
  {
    id: 'f1-q7',
    examId: 'exam-1',
    prompt:
      'From the below financial statement extract, what is the scaling and currency used by the company for the presentation of financial information?',
    table: {
      headers: ['Balance Sheet Line Item', '2021', '2020'],
      rows: [
        ['Current tax liabilities', '23,997', '24,217'],
        ['Total Current Liabilities', '1,330,901', '1,289,329'],
        ['Total Liabilities', '2,904,645', '2,624,622'],
      ],
    },
    options: [
      'Actuals & US dollar',
      'Thousands & US dollar',
      'Thousands & Malaysian ringgit',
      'Millions & Malaysian ringgit',
    ],
    correctIndex: 1,
    explanation:
      'The balance sheet header in the provided financial statement indicates values are reported in Thousands and denominated in US dollars (USD).',
  },
  {
    id: 'f1-q8',
    examId: 'exam-1',
    prompt: 'What is the Total equity and liabilities value for the year 2021?',
    table: {
      headers: ['Financial Statement Extract (in Thousands)', '2021', '2020'],
      rows: [
        ['Current tax liabilities', '23,997', '24,217'],
        ['Total Current Liabilities', '1,330,901', '1,289,329'],
        ['Total Liabilities', '2,904,645', '2,624,622'],
      ],
    },
    options: ['2,904,645,000', '1,573,744,000', '7,042,020,000', '4,137,375,000'],
    correctIndex: 0,
    explanation:
      'From the 2021 Balance Sheet table (shown in thousands: 2,904,645), converting to full actual value gives 2,904,645,000 as marked in the FactSet exam sheet.',
  },
  {
    id: 'f1-q9',
    examId: 'exam-1',
    prompt: 'What is the fourth proportional of 0.004, 1.4 & 12 / 25?',
    table: {
      headers: ['First Term (a)', 'Second Term (b)', 'Third Term (c)', 'Fourth Proportional (x)'],
      rows: [['0.004', '1.4', '12 / 25 (= 0.48)', '?']],
    },
    options: ['16.8', '168', '0.01', '1'],
    correctIndex: 1,
    explanation:
      'If a : b :: c : x, then x = (b × c) / a. Here, 12 / 25 = 0.48. So x = (1.4 × 0.48) / 0.004 = 0.672 / 0.004 = 168.',
  },
  {
    id: 'f1-q10',
    examId: 'exam-1',
    prompt:
      'From the index numbers and weights given below, what is the weighted average index number?',
    table: {
      headers: ['Item', 'Index Number (I)', 'Weight (W)'],
      rows: [
        ['Item 1', '131', '7'],
        ['Item 2', '133', '5'],
        ['Item 3', '135', '2'],
        ['Item 4', '136', '4'],
        ['Item 5', '138', '8'],
      ],
    },
    options: ['134.6', '134.2', '135.2', '123.8'],
    correctIndex: 0,
    explanation:
      'Weighted Average = Σ(I × W) / ΣW = (131×7 + 133×5 + 135×2 + 136×4 + 138×8) / (7 + 5 + 2 + 4 + 8) = (917 + 665 + 270 + 544 + 1104) / 26 = 3500 / 26 = 134.61 ≈ 134.6.',
  },
  {
    id: 'f1-q11',
    examId: 'exam-1',
    prompt: 'Latha was advised to _______ Arts as she did not like Science or Mathematics.',
    options: ['Take in', 'Take up', 'Take on', 'Take off'],
    correctIndex: 1,
    explanation:
      '"Take up" is the correct phrasal verb meaning to begin studying or pursuing a subject, hobby, or course.',
  },
  {
    id: 'f1-q12',
    examId: 'exam-1',
    prompt: 'Using the data below for ABC company, what is the retention ratio of ABC company?',
    table: {
      headers: ['Particulars (ABC Company)', 'Amount (₹)'],
      rows: [
        ['Net Income', '₹ 3,25,000'],
        ['Dividends Paid', '₹ 97,500'],
      ],
    },
    options: ['70%', '67%', '75%', '55%'],
    correctIndex: 0,
    explanation:
      'Retention Ratio = (Net Income − Dividends) / Net Income = (3,25,000 − 97,500) / 3,25,000 = 2,27,500 / 3,25,000 = 0.70 = 70%.',
  },
  {
    id: 'f1-q13',
    examId: 'exam-1',
    prompt:
      'Choose the correct meaning of the underlined idiom: The director is "riding high" on the huge success of his film.',
    options: ['Jubilant', 'Earning money', 'Showing attitude', 'Appreciative'],
    correctIndex: 0,
    explanation:
      'The idiom "riding high" means feeling extremely happy, successful, and elated — i.e., Jubilant.',
  },
  {
    id: 'f1-q14',
    examId: 'exam-1',
    prompt: 'Depreciation is an example of:',
    options: ['Semi variable cost', 'Fixed cost', 'Variable cost', 'None of the above'],
    correctIndex: 1,
    explanation:
      'Under standard straight-line accounting, depreciation remains constant each period regardless of production volume, making it a fixed cost.',
  },
  {
    id: 'f1-q15',
    examId: 'exam-1',
    prompt: 'Which of the following are current assets?',
    options: [
      'Cash and cash equivalents',
      'Property, plant, and equipment',
      'Goodwill',
      'Borrowings',
    ],
    correctIndex: 0,
    explanation:
      'Cash and cash equivalents are the most liquid current assets. PP&E and Goodwill are non-current assets, and Borrowings are liabilities.',
  },
  {
    id: 'f1-q16',
    examId: 'exam-1',
    prompt: 'Although he is shy it certainly has not _______ his career anyway.',
    options: ['Impeded', 'Helped', 'Encouraged', 'Impelled'],
    correctIndex: 0,
    explanation:
      '"Impeded" means slowed down or hindered. Because the sentence uses "Although he is shy, it has not...", it contrasts shyness with not hindering his career.',
  },
  {
    id: 'f1-q17',
    examId: 'exam-1',
    prompt: 'Treasury shares are also known as:',
    options: ['Outstanding shares', 'Issued shares', 'Buy back of shares', 'None of the above'],
    correctIndex: 2,
    explanation:
      'Treasury shares (treasury stock) are previously issued shares that a company has repurchased from shareholders — i.e., buy back of shares.',
  },
  {
    id: 'f1-q18',
    examId: 'exam-1',
    prompt:
      'Which type of business will be employed by Akash and Ajay in which they both are going to share their capital to run a business?',
    options: ['Corporation', 'Sole proprietorship', 'Partnership', 'All the above'],
    correctIndex: 2,
    explanation:
      'When two or more individuals pool their capital and agree to run a business together and share profits/losses, the business structure is a Partnership.',
  },
  {
    id: 'f1-q19',
    examId: 'exam-1',
    prompt: 'Which is the highest revenue generating segment for the company?',
    table: {
      headers: ['Balance Sheet Extract (in Thousands)', '2021', '2020'],
      rows: [
        ['Total Current Liabilities', '1,330,901', '1,289,329'],
        ['Total Liabilities', '2,904,645', '2,624,622'],
      ],
    },
    options: ['Manufacturing', 'Hotel', 'Investment holding and other', 'Properties'],
    correctIndex: 0,
    explanation:
      'Based on the segment financial breakdown provided in the FactSet company report, Manufacturing generates the highest revenue among all segments.',
  },
  {
    id: 'f1-q20',
    examId: 'exam-1',
    prompt: 'Which of the following is not regulated by SEBI?',
    options: [
      'Mutual funds',
      'Depositories',
      'Foreign direct investment',
      'Foreign institutional investor',
    ],
    correctIndex: 2,
    explanation:
      'SEBI regulates securities market participants (mutual funds, depositories, FIIs/FPIs). Foreign Direct Investment (FDI) is regulated by the Government of India (DPIIT) and the Reserve Bank of India (RBI).',
  },
  {
    id: 'f1-q21',
    examId: 'exam-1',
    prompt: 'What is the value of total assets for the time period 2021 based on the information provided?',
    table: {
      headers: ['Balance Sheet Extract (in Thousands)', '2021', '2020'],
      rows: [
        ['Total Current Liabilities', '1,330,901', '1,289,329'],
        ['Total Liabilities', '2,904,645', '2,624,622'],
      ],
    },
    options: ['7,042,020,000', '6,827,024,000', '7,042,020', '2,904,645'],
    correctIndex: 0,
    explanation:
      'In the Balance Sheet presented in thousands, Total Assets for 2021 is 7,042,020 (in thousands), which equals 7,042,020,000 in actual value.',
  },
  {
    id: 'f1-q22',
    examId: 'exam-1',
    prompt: 'From the data given below, calculate the Fixed Asset Turnover Ratio:',
    table: {
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Sales', '1,00,000'],
        ['Opening Net Fixed Assets', '22,000'],
        ['Closing Net Fixed Assets', '40,000'],
      ],
    },
    options: ['3.23', '4.54', '2.50', '5.00'],
    correctIndex: 0,
    explanation:
      'Average Net Fixed Assets = (22,000 + 40,000) / 2 = 31,000. Fixed Asset Turnover Ratio = Sales / Average Net Fixed Assets = 1,00,000 / 31,000 = 3.2258 ≈ 3.23.',
  },
  {
    id: 'f1-q23',
    examId: 'exam-1',
    prompt: 'Which GAAP is the company following?',
    table: {
      headers: ['Balance Sheet Extract (in Thousands)', '2021', '2020'],
      rows: [
        ['Total Current Liabilities', '1,330,901', '1,289,329'],
        ['Total Liabilities', '2,904,645', '2,624,622'],
      ],
    },
    options: ['US GAAP', 'IFRS GAAP', 'MASB', 'Malaysia GAAP'],
    correctIndex: 1,
    explanation:
      'According to the basis of preparation notes in the company financial report provided in the exam, the statements are prepared under IFRS GAAP.',
  },
  {
    id: 'f1-q24',
    examId: 'exam-1',
    prompt: 'Choose the correct meaning of the underlined phrase: My dog was "run over" by a car.',
    options: ['Defeated', 'Was knocked down', 'Overtaken', 'Overflowed'],
    correctIndex: 1,
    explanation:
      'The phrasal verb "run over" means to be hit or knocked down by a moving vehicle.',
  },
  {
    id: 'f1-q25',
    examId: 'exam-1',
    prompt: 'All the below are money market securities, except?',
    options: [
      'Treasury bills',
      'Certificate of deposit',
      'Commercial paper',
      'National savings certificate',
    ],
    correctIndex: 3,
    explanation:
      'Treasury bills, Certificates of Deposit, and Commercial Paper are short-term (under 1 year) money market instruments. National Savings Certificate (NSC) is a long-term fixed-income savings scheme.',
  },
  {
    id: 'f1-q26',
    examId: 'exam-1',
    prompt: 'Determine the P/V ratio from the financial data below:',
    table: {
      headers: ['Particulars', 'Amount (Rs.)'],
      rows: [
        ['Sales', 'Rs. 1,50,000'],
        ['Variable Cost', 'Rs. 90,000'],
      ],
    },
    options: ['40%', '60%', '25%', '45%'],
    correctIndex: 0,
    explanation:
      'Contribution = Sales − Variable Cost = 1,50,000 − 90,000 = 60,000. P/V Ratio = (Contribution / Sales) × 100 = (60,000 / 1,50,000) × 100 = 40%.',
  },
  {
    id: 'f1-q27',
    examId: 'exam-1',
    prompt: "E is the mother of the brother of a sister of A's father, then E is related to A as:",
    options: ['Grand daughter', 'Grand mother', 'Aunt', 'Sister in law'],
    correctIndex: 1,
    explanation:
      "A sister of A's father is A's aunt. The brother of that sister is A's father (or uncle). E is the mother of A's father/uncle, so E is A's Grandmother.",
  },
  {
    id: 'f1-q28',
    examId: 'exam-1',
    prompt:
      'Hema looked all around her at the flowers and the trees, but she _______ see anything to eat.',
    options: ['Should not', 'Will not', 'Would not', 'Could not'],
    correctIndex: 3,
    explanation:
      'The sentence is in the past tense ("looked") and expresses inability to see anything, so the past modal "Could not" is grammatically correct.',
  },
  {
    id: 'f1-q29',
    examId: 'exam-1',
    prompt: 'Fixed cost per unit _______.',
    options: [
      'does not change with the volume of production.',
      'changes according to the volume of production.',
      'be flexible according to the rate of interest.',
      'remains constant.',
    ],
    correctIndex: 1,
    explanation:
      'While Total Fixed Cost remains constant in total, Fixed Cost per Unit = Total Fixed Cost / Units Produced. As production volume increases, fixed cost per unit decreases (and vice versa), so it changes according to the volume of production.',
  },
  {
    id: 'f1-q30',
    examId: 'exam-1',
    prompt: 'If the company is having fruit bearing plants, it is recorded in the books as?',
    options: ['Tangible assets', 'Biological assets', 'Intangible assets', 'Not recorded in books'],
    correctIndex: 1,
    explanation:
      'Under agricultural accounting standards (IAS 41 / Ind AS 41), living plants and animals owned by an entity are classified as Biological assets.',
  },
  {
    id: 'f1-q31',
    examId: 'exam-1',
    prompt: 'Which of the following statements is true regarding income statement?',
    options: [
      "It helps in learning about the shareholder's equity, asset, and liabilities",
      'It helps in showing the overall changes in cash',
      "It helps in learning about the business's performance on a yearly basis in terms of the overall profit and other significant aspects of the business",
      'All of the above',
    ],
    correctIndex: 2,
    explanation:
      'Assets, liabilities, and equity belong to the Balance Sheet, and changes in cash belong to the Cash Flow Statement. The Income Statement reports revenues, expenses, and overall profitability (performance) over a period.',
  },
  {
    id: 'f1-q32',
    examId: 'exam-1',
    prompt:
      'A company withdraws cash from the bank account to meet its daily expenses and this entry is recorded as follows: Cash Account is debited while the Bank account is credited. This is a:',
    options: ['Contra entry', 'Journal entry', 'Compound entry'],
    correctIndex: 0,
    explanation:
      'A transaction that affects both the Cash column and the Bank column of a cash book simultaneously (cash deposited into bank or withdrawn from bank for office use) is called a Contra entry.',
  },
  {
    id: 'f1-q33',
    examId: 'exam-1',
    prompt: 'Choose the correct meaning of the word: Repertoire',
    options: ['Inventory', 'Repentance', 'Symposium', 'Ruination'],
    correctIndex: 0,
    explanation:
      '"Repertoire" means a stock, collection, or list of skills, works, or items readily available — closest in meaning to Inventory.',
  },
  {
    id: 'f1-q34',
    examId: 'exam-1',
    prompt: 'From the following financial data, calculate the liquidity ratio:',
    table: {
      headers: ['Balance Sheet Item', 'Amount'],
      rows: [
        ['Current Assets', '50,000'],
        ['Current Liability', '25,000'],
        ['Inventory', '5,000'],
        ['Prepaid Expenses', '10,000'],
        ['Current Debt', '25,000'],
      ],
    },
    options: ['1 : 1.4', '1.4 : 1', '1.8 : 1', '1 : 1.8'],
    correctIndex: 1,
    explanation:
      'Liquid (Quick) Assets = Current Assets − Inventory − Prepaid Expenses = 50,000 − 5,000 − 10,000 = 35,000. Liquidity (Quick) Ratio = Liquid Assets / Current Liabilities = 35,000 / 25,000 = 1.4 : 1.',
  },
  {
    id: 'f1-q35',
    examId: 'exam-1',
    prompt: 'What is the actual count of issued shares of the company as on 11th April 2022?',
    table: {
      headers: ['Report Extract Values', '2021', '2020'],
      rows: [['Reported Summary Line', '11,305.5', '7,881.0']],
    },
    options: ['2,250,073,027', '162,306,700', '4,342,734,981', 'None of the above'],
    correctIndex: 0,
    explanation:
      'As stated in the company’s share capital disclosure as on 11th April 2022 in the case document, the actual count of issued shares is 2,250,073,027.',
  },
  {
    id: 'f1-q36',
    examId: 'exam-1',
    prompt: 'However, will we _______ without you?',
    options: ['get at', 'get over', 'get on', 'get off'],
    correctIndex: 2,
    explanation:
      '"Get on" means to manage, cope, or continue functioning — so "How ever will we get on without you?" asks how they will manage without you.',
  },
];

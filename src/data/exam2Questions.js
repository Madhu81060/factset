// All 52 real questions transcribed cleanly from factset 2.pdf for Exam 2, with verified answers, tables & explanations
export const EXAM_2_QUESTIONS = [
  {
    id: 'f2-q1',
    examId: 'exam-2',
    prompt: 'Which of the following best describes the yield to maturity (YTM) of a bond?',
    options: [
      'The total return anticipated on a bond if held until it matures',
      "The bond's coupon rate",
      'The cash flow received from interest payments',
      'The current market price of the bond',
    ],
    correctIndex: 0,
    explanation:
      'Yield to Maturity (YTM) is the internal rate of return (total anticipated return) an investor earns if the bond is bought at its current market price and held until maturity, assuming all coupon payments are made on time.',
  },
  {
    id: 'f2-q2',
    examId: 'exam-2',
    prompt:
      'A man can complete a task in 12 days. If he works for 4 days and then takes 2 days off, how many more days will it take him to complete the task?',
    table: {
      headers: ['Detail', 'Value'],
      rows: [
        ['Total days needed', '12 days'],
        ['Days already worked', '4 days'],
        ['Break taken', '2 days off'],
      ],
    },
    options: ['8 days', '10 days', '12 days', '14 days'],
    correctIndex: 0,
    explanation:
      'After working 4 days out of the 12-day task, 12 − 4 = 8 days of work remain. Once he resumes after his 2 days off, he needs 8 more working days to finish the task.',
  },
  {
    id: 'f2-q3',
    examId: 'exam-2',
    prompt: 'What is the coupon rate of a bond?',
    options: [
      "The discount applied to the bond's purchase price",
      "The interest rate paid by the bond issuer on the bond's face value",
      'The rate at which the bond matures',
      'The current market price of the bond',
    ],
    correctIndex: 1,
    explanation:
      'The coupon rate is the annual interest rate paid by the bond issuer relative to the bond’s face (par) value.',
  },
  {
    id: 'f2-q4',
    examId: 'exam-2',
    prompt: 'Which of the following terms describes a change in the value of an index?',
    options: ['Index split', 'Index divisor', 'Index return', 'Index ratio'],
    correctIndex: 2,
    explanation:
      'Index return measures the percentage change in the value of a market index over a given time period.',
  },
  {
    id: 'f2-q5',
    examId: 'exam-2',
    prompt:
      'Bloomberg and S&P were previously in direct competition, but now they plan to merge. Which type of merger is this?',
    options: [
      'Conglomerate Merger',
      'Horizontal Merger',
      'Vertical Merger',
      'Complementary Merger',
    ],
    correctIndex: 1,
    explanation:
      'A Horizontal Merger occurs when two companies operating in the same industry and directly competing with each other combine into one entity.',
  },
  {
    id: 'f2-q6',
    examId: 'exam-2',
    prompt: 'What function displays row data in a column or column data in a row?',
    options: ['Hyperlink', 'Index', 'Transpose', 'Rows'],
    correctIndex: 2,
    explanation:
      'In Excel, the TRANSPOSE function flips the orientation of a range—converting horizontal rows into vertical columns and vice versa.',
  },
  {
    id: 'f2-q7',
    examId: 'exam-2',
    prompt:
      'The population of Hyderabad increases by 5% annually. The population in 2019 was 1,10,250. What was the population in 2017?',
    table: {
      headers: ['Parameter', 'Value'],
      rows: [
        ['Annual Growth Rate (r)', '5% per year'],
        ['Population in 2019', '1,10,250'],
        ['Time Gap (2017 to 2019)', '2 years'],
      ],
    },
    options: ['1,00,000', '1,08,000', '1,10,000', '98,000'],
    correctIndex: 0,
    explanation:
      'Population(2019) = Population(2017) × (1.05)². Therefore, Population(2017) = 1,10,250 / 1.1025 = 1,00,000.',
  },
  {
    id: 'f2-q8',
    examId: 'exam-2',
    prompt: 'Which of the following is NOT a common method for calculating stock market indices?',
    options: ['Price-weighted', 'Equal-weighted', 'Market-cap-weighted', 'Time-weighted'],
    correctIndex: 3,
    explanation:
      'Price-weighted, equal-weighted, and market-cap-weighted are standard index construction methodologies. Time-weighted is a method for measuring portfolio rate of return, not an index weighting scheme.',
  },
  {
    id: 'f2-q9',
    examId: 'exam-2',
    prompt:
      'Which stock index is commonly used as a benchmark to gauge the performance of the U.S. stock market?',
    options: ['Nikkei 225', 'FTSE 100', 'S&P 500', 'DAX'],
    correctIndex: 2,
    explanation:
      'The S&P 500 tracks 500 leading U.S. publicly traded companies and is the primary U.S. equity benchmark. (Nikkei 225 = Japan, FTSE 100 = UK, DAX = Germany).',
  },
  {
    id: 'f2-q10',
    examId: 'exam-2',
    prompt:
      'What is an Excel feature that displays only the data in column(s) according to specified criteria?',
    options: ['Filtering', 'Sorting', 'Formula', 'Pivot'],
    correctIndex: 0,
    explanation:
      'Filtering temporarily hides rows that do not meet your chosen criteria, displaying only matching records.',
  },
  {
    id: 'f2-q11',
    examId: 'exam-2',
    prompt:
      'Suneetha is planning the breakup of her finance to know the amount of capital that she will utilize to purchase fixed assets and current assets. Identify the financial decision taken by Suneetha.',
    options: [
      'Investment Decision',
      'Financial Decision',
      'Dividend Decision',
      'None of the above',
    ],
    correctIndex: 0,
    explanation:
      'Deciding how funds are allocated between long-term fixed assets (capital budgeting) and short-term current assets (working capital) is the Investment Decision.',
  },
  {
    id: 'f2-q12',
    examId: 'exam-2',
    prompt: 'If 30% of 4200 + 35% of 2400 = X% of 4200, what is the value of X?',
    table: {
      headers: ['Expression', 'Calculated Value'],
      rows: [
        ['30% of 4200', '1,260'],
        ['35% of 2400', '840'],
        ['Sum (LHS)', '2,100'],
      ],
    },
    options: ['45', '50', '40', '48'],
    correctIndex: 1,
    explanation:
      '30% of 4200 = 1260 and 35% of 2400 = 840. Sum = 1260 + 840 = 2100. Now (X / 100) × 4200 = 2100 → X = (2100 / 4200) × 100 = 50.',
  },
  {
    id: 'f2-q13',
    examId: 'exam-2',
    prompt: 'What does the CONCATENATE function do?',
    options: [
      'Splits a string into multiple cells',
      'Combines multiple strings into one',
      'Changes the case of text',
      'Removes spaces from text',
    ],
    correctIndex: 1,
    explanation:
      'CONCATENATE joins two or more text strings or cell values into a single combined text string.',
  },
  {
    id: 'f2-q14',
    examId: 'exam-2',
    prompt: 'Which of the following describes a total return index?',
    options: [
      'It only considers price changes in the underlying securities',
      'It includes both price changes and dividends paid',
      'It tracks the performance of the largest companies by revenue',
      'It excludes all dividends and interest payments',
    ],
    correctIndex: 1,
    explanation:
      'A Total Return Index reflects both capital gains (price changes) and cash distributions such as dividends or interest assumed to be reinvested.',
  },
  {
    id: 'f2-q15',
    examId: 'exam-2',
    prompt:
      'In Excel, how would you convert a column of text entries into proper case (first letter capitalized)?',
    options: ['=UPPER(text)', '=LOWER(text)', '=PROPER(text)', '=TEXTCASE(text)'],
    correctIndex: 2,
    explanation:
      '=PROPER(text) capitalizes the first letter of every word and converts all remaining letters to lowercase.',
  },
  {
    id: 'f2-q16',
    examId: 'exam-2',
    prompt: 'Which of the following is not a defining quality of a bond?',
    options: ['Dividend Yield', 'Maturity', 'Face Value', 'Coupon Payment Frequency'],
    correctIndex: 0,
    explanation:
      'Bonds are defined by Face Value, Maturity Date, Coupon Rate, and Coupon Payment Frequency. Dividend Yield applies to stocks/equities, not bonds.',
  },
  {
    id: 'f2-q17',
    examId: 'exam-2',
    prompt: 'What does a stock market index represent?',
    options: [
      'A list of the best-performing stocks',
      'The average price of all stocks',
      'The performance of a group of selected stocks',
      'The amount of profit made by companies',
    ],
    correctIndex: 2,
    explanation:
      'A stock market index measures the collective price or return performance of a specific basket of selected stocks representing a market or sector.',
  },
  {
    id: 'f2-q18',
    examId: 'exam-2',
    prompt: 'Which financial instrument represents a loan made by an investor to a borrower?',
    options: ['Stock', 'Bond', 'Mutual fund', 'ETF'],
    correctIndex: 1,
    explanation:
      'A Bond is a fixed-income debt instrument where an investor lends capital to a corporate or government borrower in exchange for periodic interest and principal repayment at maturity.',
  },
  {
    id: 'f2-q19',
    examId: 'exam-2',
    prompt:
      'In a group of 60 people, 20 are wearing glasses, 25 have a beard, and 10 have both. How many people have neither glasses nor a beard?',
    table: {
      headers: ['Category', 'Count'],
      rows: [
        ['Total People', '60'],
        ['Wearing Glasses', '20'],
        ['Have a Beard', '25'],
        ['Both Glasses & Beard', '10'],
      ],
    },
    options: ['25', '30', '35', '40'],
    correctIndex: 0,
    explanation:
      'People with glasses or beard = 20 + 25 − 10 = 35. People with neither = Total − 35 = 60 − 35 = 25.',
  },
  {
    id: 'f2-q20',
    examId: 'exam-2',
    prompt:
      'In a row of persons, the position of Varsha from the left side of the row is 20th and position of Varsha from the right side of the row is 27th. Find the total number of students in the row.',
    table: {
      headers: ['Direction', 'Varsha’s Rank'],
      rows: [
        ['From Left', '20th'],
        ['From Right', '27th'],
      ],
    },
    options: ['67', '32', '46', '60'],
    correctIndex: 2,
    explanation:
      'Total students in a row = (Rank from Left + Rank from Right) − 1 = (20 + 27) − 1 = 46.',
  },
  {
    id: 'f2-q21',
    examId: 'exam-2',
    prompt:
      'If the intrinsic value of a share of common stock is less than its market value, which of the following is the most reasonable conclusion?',
    options: [
      'The stock has a low level of risk',
      'The stock offers a high dividend payout ratio',
      'The market is undervaluing the stock',
      'The market is overvaluing the stock',
    ],
    correctIndex: 3,
    explanation:
      'When Market Value > Intrinsic (True) Value, the stock is trading above what it is fundamentally worth — meaning the market is overvaluing the stock.',
  },
  {
    id: 'f2-q22',
    examId: 'exam-2',
    prompt: 'What is the yield to maturity (YTM) of a bond?',
    options: [
      'The annual interest payment divided by the face value of the bond',
      'The total return anticipated on a bond if held until it matures',
      'The current market price of the bond',
      'The rate at which a bondholder receives coupon payments',
    ],
    correctIndex: 1,
    explanation:
      'Yield to Maturity (YTM) is the total annualized return expected on a bond if the investor holds it all the way until its maturity date.',
  },
  {
    id: 'f2-q23',
    examId: 'exam-2',
    prompt: 'Can VLOOKUP return values from columns to the left of the lookup column?',
    options: [
      'Yes, always',
      'No, it can only return values from columns to the right',
      'Only with a specific argument',
      'Yes, but only if using a combination with other functions',
    ],
    correctIndex: 1,
    explanation:
      'Standard VLOOKUP always searches the leftmost column of the table_array and can only return values from columns to the right of that lookup column (for left lookups, INDEX/MATCH or XLOOKUP is used).',
  },
  {
    id: 'f2-q24',
    examId: 'exam-2',
    prompt: 'Which of these statements on Vlookup() is false?',
    options: [
      "The Vlookup function can be used to compare a value that's between two values or for an exact value.",
      'When this function is used to find a value between, you must always place the smallest possible value first in the first column.',
      'The values of the first column must be in descending order.',
      'With this function, the comparison table is always read vertically.',
    ],
    correctIndex: 2,
    explanation:
      'When using VLOOKUP for approximate (range) matching, the first column must be sorted in ASCENDING order—not descending order. Therefore, statement C is false.',
  },
  {
    id: 'f2-q25',
    examId: 'exam-2',
    prompt: 'How can you combine text from two cells into one cell in Excel?',
    options: [
      'Use the CONCATENATE function',
      'Use the SUM function',
      'Use the ADD function',
      'Use the MERGE function',
    ],
    correctIndex: 0,
    explanation:
      'The CONCATENATE function (or CONCAT / & operator) combines text values from multiple cells into a single cell without losing data.',
  },
  {
    id: 'f2-q26',
    examId: 'exam-2',
    prompt:
      'In a certain town, 60% of the people are women. If there are 240 women in the town, how many people are there in total?',
    table: {
      headers: ['Metric', 'Value'],
      rows: [
        ['Percentage of Women', '60%'],
        ['Number of Women', '240'],
      ],
    },
    options: ['400', '480', '600', '800'],
    correctIndex: 0,
    explanation: '60% of Total = 240 → Total = 240 / 0.60 = 400 people.',
  },
  {
    id: 'f2-q27',
    examId: 'exam-2',
    prompt: 'The S&P 500 Index is an example of which type of index?',
    options: [
      'Price-weighted',
      'Equal-weighted',
      'Market-cap-weighted',
      'Fundamentally weighted',
    ],
    correctIndex: 2,
    explanation:
      'The S&P 500 is a float-adjusted Market-Cap-Weighted index, meaning companies with larger market capitalizations carry greater weight.',
  },
  {
    id: 'f2-q28',
    examId: 'exam-2',
    prompt: 'Which term describes the face value of a bond?',
    options: ['Coupon rate', 'Yield', 'Principal', 'Duration'],
    correctIndex: 2,
    explanation:
      'Principal (also called par value or face value) is the nominal amount repaid to the bondholder at maturity.',
  },
  {
    id: 'f2-q29',
    examId: 'exam-2',
    prompt: 'What is the use of the VLOOKUP function in Excel?',
    options: [
      'To look up a value in any column',
      'To look up a value in the leftmost column and return a value in the same row from a specified column',
      'To sort data',
      'To find the maximum value in a range',
    ],
    correctIndex: 1,
    explanation:
      'VLOOKUP (Vertical Lookup) searches vertically down the leftmost column of a range and returns a corresponding value from a specified column in the same row.',
  },
  {
    id: 'f2-q30',
    examId: 'exam-2',
    prompt: 'How many companies are included in the SENSEX?',
    options: ['30', '50', '111', '25'],
    correctIndex: 0,
    explanation:
      'The BSE SENSEX (Sensitive Index) consists of 30 well-established and financially sound companies listed on the Bombay Stock Exchange.',
  },
  {
    id: 'f2-q31',
    examId: 'exam-2',
    prompt: 'What is Equity?',
    options: [
      'A type of liability',
      'A government bond',
      'The residual interest in the assets of a company after deducting liabilities',
      'A debt instrument',
    ],
    correctIndex: 2,
    explanation:
      'By the accounting equation (Equity = Assets − Liabilities), Equity is the owners’ residual claim on a company’s assets after subtracting all liabilities.',
  },
  {
    id: 'f2-q32',
    examId: 'exam-2',
    prompt: 'What is the formula of Market capitalization?',
    options: [
      'Current Share Price × Number of Outstanding Shares',
      'Previous day share price × Number of Outstanding Shares',
      'Today day share price × Number of Outstanding Shares',
      'Dividends × Current Share Price',
    ],
    correctIndex: 0,
    explanation:
      'Market Capitalization = Current Share Price × Total Number of Outstanding Shares.',
  },
  {
    id: 'f2-q33',
    examId: 'exam-2',
    prompt: 'Which of the following affect the price of a bond?',
    options: [
      'Changes in interest rates',
      'Dividends paid by the issuer',
      "The issuing company's stock performance",
      "The bondholder's credit rating",
    ],
    correctIndex: 0,
    explanation:
      'Bond prices move inversely with market interest rates: when interest rates rise, existing bond prices fall, and when interest rates fall, bond prices rise.',
  },
  {
    id: 'f2-q34',
    examId: 'exam-2',
    prompt: 'Bond A has a maturity of 1 year and Bond B has a maturity of 5 years. All else being equal:',
    table: {
      headers: ['Bond', 'Maturity'],
      rows: [
        ['Bond A', '1 year'],
        ['Bond B', '5 years'],
      ],
    },
    options: [
      'Bond A will have greater price volatility',
      'Bond B will have greater price volatility',
      'Bond A & B will have same price volatility',
      'Undeterminable',
    ],
    correctIndex: 1,
    explanation:
      'Longer-maturity bonds have higher duration, making their present value far more sensitive to interest rate changes. Therefore, Bond B (5 years) has greater price volatility.',
  },
  {
    id: 'f2-q35',
    examId: 'exam-2',
    prompt: 'What is the primary goal of an index?',
    options: [
      'To represent large-cap stocks',
      'To track small-cap stocks',
      'To track international stocks',
      'All Above',
    ],
    correctIndex: 3,
    explanation:
      'Market indices are built to represent and benchmark different market segments—including large-cap, small-cap, and international stocks—so All Above applies.',
  },
  {
    id: 'f2-q36',
    examId: 'exam-2',
    prompt:
      'The possibility that a portfolio manager will lose money because the bond valuation model they use is flawed is an example of:',
    options: ['Operational risk', 'Investment risk', 'Compliance risk', 'Systematic risk'],
    correctIndex: 0,
    explanation:
      'Losses caused by flawed internal models, systems, human errors, or processes (model risk) fall under Operational risk.',
  },
  {
    id: 'f2-q37',
    examId: 'exam-2',
    prompt: 'Which dividend promises to pay shareholders at a future date?',
    options: ['Cash', 'Stock', 'Property', 'Scrip'],
    correctIndex: 3,
    explanation:
      'A Scrip dividend is a written promissory note issued by a company promising to pay shareholders cash (or shares) at a specified future date.',
  },
  {
    id: 'f2-q38',
    examId: 'exam-2',
    prompt: 'Which of the following will format the selected cells to display currency?',
    options: [
      'Right-click > Format Cells > Number > Currency',
      'Data > Format > Currency',
      'Home > Number > Currency',
      'Both A and C',
    ],
    correctIndex: 3,
    explanation:
      'In Excel, you can apply Currency formatting either via Right-click > Format Cells > Number > Currency (A) OR via the Ribbon at Home > Number > Currency (C).',
  },
  {
    id: 'f2-q39',
    examId: 'exam-2',
    prompt: 'A bond with a call provision allows the issuer to:',
    options: [
      'Buy back the bond before its maturity date',
      'Convert the bond into stocks',
      'Transfer bond ownership',
      'Default without penalty',
    ],
    correctIndex: 0,
    explanation:
      'A callable bond gives the issuer the right to redeem (buy back) the bond early at a predetermined call price before maturity—typically when interest rates drop.',
  },
  {
    id: 'f2-q40',
    examId: 'exam-2',
    prompt: 'Who among the below pays the tax on declared dividend?',
    options: ['Company', 'Distributor of the Dividend', 'Manager', 'Shareholder'],
    correctIndex: 3,
    explanation:
      'Dividends distributed by companies are taxable in the hands of the recipient Shareholder at their applicable income tax slab rate.',
  },
  {
    id: 'f2-q41',
    examId: 'exam-2',
    prompt:
      'In Excel, to add numeric values in column D, from rows D10 to D15, the formula that should be used is:',
    options: [
      '=SUM (D10, D15)',
      '=COUNT (D10, D15)',
      '=SUM (D10:D15)',
      'Options 1 & 3 are correct',
    ],
    correctIndex: 2,
    explanation:
      'A colon (:) represents a continuous range (D10 through D15), whereas a comma (,) only adds the two individual cells D10 and D15. Hence =SUM(D10:D15) is correct.',
  },
  {
    id: 'f2-q42',
    examId: 'exam-2',
    prompt: 'By how much is 11% of 22.2 less than 10% of 24.4?',
    table: {
      headers: ['Term', 'Exact Value'],
      rows: [
        ['10% of 24.4', '2.440'],
        ['11% of 22.2', '2.442'],
        ['Absolute Difference', '0.002'],
      ],
    },
    options: ['0.02', '0.002', '0.0002', '0.00002'],
    correctIndex: 1,
    explanation:
      '10% of 24.4 = 2.440 and 11% of 22.2 = 2.442. The numerical difference between the two values is |2.442 − 2.440| = 0.002.',
  },
  {
    id: 'f2-q43',
    examId: 'exam-2',
    prompt:
      "In a market-cap-weighted index, if a company's stock price doubles, what happens to its weight in the index?",
    options: ['It remains the same', 'It decreases', 'It doubles', 'It halves'],
    correctIndex: 2,
    explanation:
      'Market Cap = Share Price × Shares Outstanding. If a company’s stock price doubles while shares and other index components remain unchanged, its market cap and index weight double.',
  },
  {
    id: 'f2-q44',
    examId: 'exam-2',
    prompt:
      'A family consists of six members Priya, Qureshi, Raj, Xavi, Yusuf and Zain. Qureshi is the son of Raj but Raj is not the mother of Qureshi. Priya and Raj are a married couple. Yusuf is the brother of Raj. Xavi is the daughter of Priya. Zain is the brother of Priya. How many children does Priya have?',
    table: {
      headers: ['Member', 'Relationship'],
      rows: [
        ['Raj & Priya', 'Married couple (Father & Mother)'],
        ['Qureshi', 'Son of Raj & Priya'],
        ['Xavi', 'Daughter of Priya & Raj'],
        ['Yusuf & Zain', 'Brothers of Raj and Priya'],
      ],
    },
    options: ['One', 'Two', 'Three', 'None'],
    correctIndex: 1,
    explanation:
      'Raj is the father of Qureshi and Priya is Raj’s wife, so Qureshi is Priya’s son. Xavi is Priya’s daughter. Yusuf and Zain are brothers of Raj and Priya. Thus, Priya has Two children (Qureshi and Xavi).',
  },
  {
    id: 'f2-q45',
    examId: 'exam-2',
    prompt: 'What is the formula to calculate the contribution to return of each constituent?',
    options: [
      '((Price T Date / Price T-1 Date) - 1)',
      '((Price T Date / Price T-1 Date) - 1) * 100',
      'Weight T-1 * Daily returns T Date',
      'Weight T * Daily Returns T-1 Date',
    ],
    correctIndex: 2,
    explanation:
      'A constituent’s Contribution to Return on day T equals its starting weight from the prior close (Weight T-1) multiplied by its return on day T (Daily Return T Date).',
  },
  {
    id: 'f2-q46',
    examId: 'exam-2',
    prompt:
      'How much should a man invest in 50 INR shares selling at 60 INR to obtain an annual income of 900 INR, if the dividend declared is 15%?',
    table: {
      headers: ['Particulars', 'Value'],
      rows: [
        ['Face Value per Share', '50 INR'],
        ['Market Price per Share', '60 INR'],
        ['Dividend Rate', '15% on Face Value'],
        ['Target Annual Income', '900 INR'],
      ],
    },
    options: ['7000 INR', '7500 INR', '7100 INR', '7200 INR'],
    correctIndex: 3,
    explanation:
      'Dividend per share = 15% of 50 = 7.5 INR. Shares required = 900 / 7.5 = 120 shares. Total investment = 120 × 60 INR = 7200 INR.',
  },
  {
    id: 'f2-q47',
    examId: 'exam-2',
    prompt: 'What is a dividend?',
    options: [
      'The interest earned on a bond',
      'The regular payout of profits to shareholders',
      'The selling price of a stock',
      'The annual fee charged by a brokerage',
    ],
    correctIndex: 1,
    explanation:
      'A dividend is a portion of a company’s earnings regularly distributed as a payout to its shareholders.',
  },
  {
    id: 'f2-q48',
    examId: 'exam-2',
    prompt: 'Tracking error is a measure of financial performance defined as _______?',
    options: [
      'The volatility of an index',
      'The difference between the returns of a portfolio and its benchmark',
      'The average return of a portfolio over a period',
      'The total return of an index over a period',
    ],
    correctIndex: 1,
    explanation:
      'Tracking error measures how closely a portfolio follows its benchmark—specifically the standard deviation of the difference between portfolio returns and benchmark returns.',
  },
  {
    id: 'f2-q49',
    examId: 'exam-2',
    prompt:
      'A company with 1,000,000 shares executes a 3-for-1 stock split. What will be the total number of shares outstanding after the split?',
    table: {
      headers: ['Metric', 'Value'],
      rows: [
        ['Pre-split Shares', '1,000,000'],
        ['Split Ratio', '3-for-1'],
      ],
    },
    options: ['1,000,000 shares', '1,500,000 shares', '3,000,000 shares', '4,00,000 shares'],
    correctIndex: 2,
    explanation:
      'In a 3-for-1 stock split, every 1 existing share becomes 3 shares: 1,000,000 × 3 = 3,000,000 shares outstanding.',
  },
  {
    id: 'f2-q50',
    examId: 'exam-2',
    prompt: 'If a train travels at a speed of 60 km/h, how long will it take to cover 180 km?',
    table: {
      headers: ['Metric', 'Value'],
      rows: [
        ['Speed', '60 km/h'],
        ['Distance', '180 km'],
      ],
    },
    options: ['2 hours', '3 hours', '4 hours', '5 hours'],
    correctIndex: 1,
    explanation: 'Time = Distance / Speed = 180 km / 60 km/h = 3 hours.',
  },
  {
    id: 'f2-q51',
    examId: 'exam-2',
    prompt:
      'Which of the following Excel functions calculates the number of cells that contain numbers within a specified range?',
    options: ['COUNTIF', 'COUNT', 'COUNTA', 'SUM'],
    correctIndex: 1,
    explanation:
      'COUNT counts only cells containing numeric values. COUNTA counts all non-empty cells (text + numbers), and COUNTIF counts cells matching a condition.',
  },
  {
    id: 'f2-q52',
    examId: 'exam-2',
    prompt: 'Which function is used to find the smallest number in a range of cells?',
    options: ['SMALL', 'MIN', 'LOWER', 'LEAST'],
    correctIndex: 1,
    explanation:
      'MIN(range) returns the smallest numeric value in a range of cells directly without requiring a k-th rank argument.',
  },
];

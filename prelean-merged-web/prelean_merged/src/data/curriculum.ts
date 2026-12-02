import type {
  BadgeDefinition,
  DailyChallengeItem,
  LessonDefinition,
  QuizQuestion,
  WorldDefinition,
} from '../types/stockquest';

export const WORLDS: WorldDefinition[] = [
  {
    id: 1,
    title: 'Stock Market Foundations',
    subtitle: 'Money, shares, markets and the people who move them',
    isBuilt: true,
    topics: [
      'What is money?',
      'What is a stock?',
      'What is the stock market?',
      'Why do companies issue shares?',
      'What are NSE and BSE?',
      'What is SEBI?',
      'Primary and secondary markets',
      'IPO basics',
      'Investors and traders',
      'Bull and bear markets',
    ],
  },
  {
    id: 2,
    title: 'Market Operations',
    subtitle: 'Demat accounts, brokers, orders and how a trade actually settles',
    isBuilt: false,
    topics: [
      'Demat accounts',
      'Trading accounts',
      'Brokers',
      'Market orders',
      'Limit orders',
      'Bid and ask prices',
      'Market timings',
      'Settlement',
      'Trading volume',
      'Market capitalization',
    ],
  },
  {
    id: 3,
    title: 'Reading Stock Charts',
    subtitle: 'Candlesticks, timeframes, trends and support & resistance',
    isBuilt: false,
    topics: [
      'Introduction to stock charts',
      'Line charts',
      'Bar charts',
      'Candlestick charts',
      'Open, High, Low and Close',
      'Green and red candles',
      'Candle patterns',
      'Support and resistance',
      'Trends',
      'Timeframes',
    ],
  },
  {
    id: 4,
    title: 'Technical Analysis',
    subtitle: 'Moving averages, RSI, MACD, Bollinger Bands and breakouts',
    isBuilt: false,
    topics: [
      'Technical analysis fundamentals',
      'Moving averages',
      'SMA and EMA',
      'RSI',
      'MACD',
      'Bollinger Bands',
      'Volume analysis',
      'Trendlines',
      'Chart patterns',
      'Breakouts and reversals',
    ],
  },
  {
    id: 5,
    title: 'Fundamental Analysis',
    subtitle: 'Financial statements, EPS, P/E, ROE and valuing real businesses',
    isBuilt: false,
    topics: [
      'Company financial statements',
      'Revenue and profit',
      'Balance sheets',
      'Cash flow statements',
      'EPS',
      'P/E ratio',
      'P/B ratio',
      'ROE and ROCE',
      'Debt-to-equity ratio',
      'Dividend analysis',
      'Company valuation',
    ],
  },
  {
    id: 6,
    title: 'Strategies & Risk Management',
    subtitle: 'Position sizing, stop-loss discipline and surviving drawdowns',
    isBuilt: false,
    topics: [
      'Intraday trading',
      'Swing trading',
      'Long-term investing',
      'Position sizing',
      'Stop-loss',
      'Risk-reward ratio',
      'Portfolio diversification',
      'Trading psychology',
      'Emotional discipline',
    ],
  },
  {
    id: 7,
    title: 'Advanced Market Knowledge',
    subtitle: 'Options, futures, open interest, indices and macro forces',
    isBuilt: false,
    topics: [
      'Options and futures',
      'Call and put options',
      'Option chains',
      'Open interest',
      'Implied volatility',
      'Hedging',
      'Market indices',
      'Sector analysis',
      'Macroeconomic factors',
      'Institutional investors',
    ],
  },
  {
    id: 8,
    title: 'Professional Market Analysis',
    subtitle: 'Multi-factor research, backtesting, algorithms and final challenge',
    isBuilt: false,
    topics: [
      'Multi-indicator analysis',
      'Combining technical and fundamental analysis',
      'Market research',
      'News and sentiment analysis',
      'Building investment strategies',
      'Portfolio analysis',
      'Backtesting',
      'Introduction to algorithmic trading',
      'Introduction to machine learning in finance',
      'Final market analyst challenge',
    ],
  },
];

export const WORLD1_LESSONS: LessonDefinition[] = [
  {
    id: 'w1-l1',
    worldId: 1,
    order: 1,
    title: 'What is money?',
    questionHook: 'What are the three jobs money does?',
    durationMinutes: 3,
    xpReward: 50,
    steps: [
      {
        id: 'w1-l1-s1',
        kind: 'intro',
        title: 'Before shares, indices and charts',
        subtitle:
          "Every investor starts with a simpler question: what is money, really? Money isn't paper — it's a technology with three jobs.",
        visualType: 'barter-vs-money',
      },
      {
        id: 'w1-l1-s2',
        kind: 'interactive',
        title: 'Explore the three jobs of money',
        subtitle: 'Click each card to see one job money does.',
        interactionType: 'tap-cards',
      },
      {
        id: 'w1-l1-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Test your intuition on the jobs of money.',
        quiz: {
          id: 'w1-l1-q1',
          prompt:
            'Priya saves ₹5,000 in cash for a whole year without spending it. Which job of money is she using?',
          options: [
            { id: 'a', label: 'Medium of exchange' },
            { id: 'b', label: 'Store of value' },
            { id: 'c', label: 'Unit of account' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            "Correct! Carrying today's effort into the future is exactly the store-of-value job — and it's the job investing builds on.",
          wrongHint:
            'Not quite — a medium of exchange means swapping money for goods or services. Priya is not spending here.',
          topicTag: 'Jobs of money',
          recommendedLessonId: 'w1-l1',
        },
      },
      {
        id: 'w1-l1-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          "Money does three jobs: exchange, store of value, unit of account. Investing is simply putting the 'store of value' job to work harder.",
      },
    ],
  },
  {
    id: 'w1-l2',
    worldId: 1,
    order: 2,
    title: 'What is a stock?',
    questionHook: 'What do you actually own when you buy a stock?',
    durationMinutes: 4,
    xpReward: 60,
    steps: [
      {
        id: 'w1-l2-s1',
        kind: 'intro',
        title: 'A stock is a slice of a business',
        subtitle:
          "A stock (also called a share) is a tiny piece of ownership in a company. Own enough slices and the company's success is literally your success.",
        visualType: 'pie-business',
      },
      {
        id: 'w1-l2-s2',
        kind: 'interactive',
        title: 'Own the pie',
        subtitle: 'Chai Points Ltd has exactly 1,000 shares. Drag the slider to buy shares and watch what you own.',
        interactionType: 'pie-slider',
      },
      {
        id: 'w1-l2-s3',
        kind: 'interactive',
        title: 'Feel the price move',
        subtitle:
          'You bought 10 shares at ₹100 each. Move the market price and watch your profit and loss swing in real time.',
        interactionType: 'price-move',
      },
      {
        id: 'w1-l2-s4',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Check what ownership means.',
        quiz: {
          id: 'w1-l2-q1',
          prompt: "You own 100 of Chai Points Ltd's 1,000 shares. What do you own?",
          options: [
            { id: 'a', label: "10% of the company — its cafés, profits and future" },
            { id: 'b', label: "10% of the company's bank loans" },
            { id: 'c', label: 'A guarantee of a dividend every year' },
            { id: 'd', label: 'The right to set the menu prices' },
          ],
          correctOptionId: 'a',
          correctExplanation:
            'Correct! A share is a real ownership slice: 100 ÷ 1,000 = 10% of the whole business.',
          wrongHint:
            'Think about equity: shareholders own a slice of the business and its future profits, not debt obligations or day-to-day operations.',
          topicTag: 'Equity ownership',
          recommendedLessonId: 'w1-l2',
        },
      },
      {
        id: 'w1-l2-s5',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'A stock is fractional ownership of a real business. When the business grows, your slice grows with it.',
      },
    ],
  },
  {
    id: 'w1-l3',
    worldId: 1,
    order: 3,
    title: 'What is the stock market?',
    questionHook: "What is the stock market's most important job?",
    durationMinutes: 3,
    xpReward: 50,
    steps: [
      {
        id: 'w1-l3-s1',
        kind: 'intro',
        title: 'An organized meeting place for buyers and sellers',
        subtitle:
          'Without a central marketplace, finding someone to buy your shares would take days. A stock exchange matches millions of buyers and sellers in milliseconds.',
        visualType: 'exchange-flow',
      },
      {
        id: 'w1-l3-s2',
        kind: 'interactive',
        title: 'Play the exchange engine',
        subtitle: 'Click matching buyer & seller orders to execute trades and discover the market price.',
        interactionType: 'order-match',
      },
      {
        id: 'w1-l3-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Confirm why exchanges exist.',
        quiz: {
          id: 'w1-l3-q1',
          prompt: "What is the stock market's primary job?",
          options: [
            { id: 'a', label: 'Guarantee that every listed company goes up in value' },
            { id: 'b', label: 'Match buyers and sellers fairly and discover transparent prices' },
            { id: 'c', label: 'Lend government money to private startups' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            'Spot on! Exchanges provide liquidity and transparent price discovery between willing buyers and sellers.',
          wrongHint:
            'Markets never guarantee profits — their job is connecting buyers and sellers transparently.',
          topicTag: 'Market function',
          recommendedLessonId: 'w1-l3',
        },
      },
      {
        id: 'w1-l3-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'The stock market is a transparent auction arena that turns company shares into liquid assets priced every second.',
      },
    ],
  },
  {
    id: 'w1-l4',
    worldId: 1,
    order: 4,
    title: 'Why do companies issue shares?',
    questionHook: 'Why sell part of your company to strangers?',
    durationMinutes: 4,
    xpReward: 60,
    steps: [
      {
        id: 'w1-l4-s1',
        kind: 'intro',
        title: 'Fueling growth without drowning in debt',
        subtitle:
          'When a profitable bakery or tech firm wants to build 50 new hubs, it needs capital. It can borrow from a bank (debt) or invite public co-owners (equity).',
        visualType: 'debt-vs-equity',
      },
      {
        id: 'w1-l4-s2',
        kind: 'interactive',
        title: "Be the founder: choose your funding",
        subtitle: 'Toggle between Bank Loan and Issuing Equity to see what happens during a slow year.',
        interactionType: 'funding-toggle',
      },
      {
        id: 'w1-l4-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Evaluate capital raising.',
        quiz: {
          id: 'w1-l4-q1',
          prompt: 'Why do growing companies often prefer issuing shares over taking huge bank loans?',
          options: [
            { id: 'a', label: 'Shares never require fixed monthly interest payments if profits dip' },
            { id: 'b', label: 'Shareholders have no say and never want returns' },
            { id: 'c', label: 'Banks do not lend money to public companies' },
          ],
          correctOptionId: 'a',
          correctExplanation:
            'Yes! Equity capital carries no fixed EMI burden — investors share the upside and the risk alongside the founders.',
          wrongHint:
            'Compare fixed interest obligations on a loan versus flexible ownership with shareholders.',
          topicTag: 'Raising capital',
          recommendedLessonId: 'w1-l4',
        },
      },
      {
        id: 'w1-l4-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'Companies issue shares to raise long-term growth capital without fixed interest payments, trading a slice of future profits for today’s expansion.',
      },
    ],
  },
  {
    id: 'w1-l5',
    worldId: 1,
    order: 5,
    title: 'What are NSE and BSE?',
    questionHook: "How do India's two biggest stock exchanges work?",
    durationMinutes: 3,
    xpReward: 50,
    steps: [
      {
        id: 'w1-l5-s1',
        kind: 'intro',
        title: "India's two flagship exchanges",
        subtitle:
          'In India, almost all stock trading happens on two exchanges in Mumbai: BSE (founded in 1875, oldest in Asia) and NSE (launched in 1992, pioneered electronic trading).',
        visualType: 'nse-bse',
      },
      {
        id: 'w1-l5-s2',
        kind: 'interactive',
        title: 'Explore Sensex & Nifty 50',
        subtitle: 'Switch between India’s two famous benchmark indices to inspect how they measure the market.',
        interactionType: 'index-explorer',
      },
      {
        id: 'w1-l5-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Match the index to its exchange.',
        quiz: {
          id: 'w1-l5-q1',
          prompt: 'Which benchmark index tracks the 50 largest, most actively traded companies on the NSE?',
          options: [
            { id: 'a', label: 'Sensex' },
            { id: 'b', label: 'Nifty 50' },
            { id: 'c', label: 'SEBI 100' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            'Correct! Nifty 50 is the NSE flagship index of 50 major companies, while Sensex tracks 30 giants on the BSE.',
          wrongHint:
            'Remember: "50" in Nifty 50 stands for the 50 top NSE companies. Sensex has 30 stocks on BSE.',
          topicTag: 'NSE and BSE',
          recommendedLessonId: 'w1-l5',
        },
      },
      {
        id: 'w1-l5-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'BSE (Sensex 30) and NSE (Nifty 50) are India’s primary exchanges. Most major Indian companies list on both.',
      },
    ],
  },
  {
    id: 'w1-l6',
    worldId: 1,
    order: 6,
    title: 'What is SEBI?',
    questionHook: 'Who keeps the stock market fair and safe?',
    durationMinutes: 3,
    xpReward: 50,
    steps: [
      {
        id: 'w1-l6-s1',
        kind: 'intro',
        title: 'The market referee',
        subtitle:
          'Every great sport needs a referee. In India, SEBI (Securities and Exchange Board of India) makes sure companies tell the truth and brokers play by the rules.',
        visualType: 'sebi-shield',
      },
      {
        id: 'w1-l6-s2',
        kind: 'interactive',
        title: 'Act as the SEBI inspector',
        subtitle: 'Inspect each real-world scenario below to see what SEBI flags versus allows.',
        interactionType: 'sebi-cases',
      },
      {
        id: 'w1-l6-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Confirm SEBI’s mandate.',
        quiz: {
          id: 'w1-l6-q1',
          prompt: "What is SEBI's primary role in Indian financial markets?",
          options: [
            { id: 'a', label: 'Deciding daily share prices for companies' },
            { id: 'b', label: 'Protecting investors and regulating fair market conduct' },
            { id: 'c', label: 'Refunding losses when a stock drops' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            'Exactly! SEBI enforces transparency, stops fraud and insider trading, and protects retail investors.',
          wrongHint:
            'SEBI does not set prices or insure market losses — it enforces fair rules and disclosures.',
          topicTag: 'SEBI regulation',
          recommendedLessonId: 'w1-l6',
        },
      },
      {
        id: 'w1-l6-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'SEBI protects investors by regulating exchanges, brokers, and company disclosures — keeping the playing field level.',
      },
    ],
  },
  {
    id: 'w1-l7',
    worldId: 1,
    order: 7,
    title: 'Primary and secondary markets',
    questionHook: 'Who actually gets your money when you buy a share?',
    durationMinutes: 4,
    xpReward: 60,
    steps: [
      {
        id: 'w1-l7-s1',
        kind: 'intro',
        title: 'First sale vs everyday trading',
        subtitle:
          'Think of a brand-new car vs a pre-owned car. In the Primary Market, a company sells fresh shares directly to raise funds. In the Secondary Market, investors trade existing shares with each other.',
        visualType: 'primary-secondary',
      },
      {
        id: 'w1-l7-s2',
        kind: 'interactive',
        title: 'Sort the transactions',
        subtitle: 'Classify each transaction into Primary Market or Secondary Market.',
        interactionType: 'market-sort',
      },
      {
        id: 'w1-l7-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Follow the money.',
        quiz: {
          id: 'w1-l7-q1',
          prompt:
            'When you buy 5 shares of Infosys on NSE today through your broker app, who receives your money?',
          options: [
            { id: 'a', label: 'Infosys directly' },
            { id: 'b', label: 'Another investor who sold those 5 shares' },
            { id: 'c', label: 'SEBI' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            'Bingo! Daily NSE/BSE trades happen in the secondary market between investors.',
          wrongHint:
            'Infosys already received the funds when it first issued those shares years ago.',
          topicTag: 'Primary vs secondary',
          recommendedLessonId: 'w1-l7',
        },
      },
      {
        id: 'w1-l7-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'Companies raise money once in the Primary Market; after listing, investors trade shares among themselves in the Secondary Market.',
      },
    ],
  },
  {
    id: 'w1-l8',
    worldId: 1,
    order: 8,
    title: 'IPO basics',
    questionHook: 'How does a private startup go public for the first time?',
    durationMinutes: 4,
    xpReward: 60,
    steps: [
      {
        id: 'w1-l8-s1',
        kind: 'intro',
        title: 'Initial Public Offering (IPO)',
        subtitle:
          'An IPO is a company’s debut on the stock exchange. It publishes a financial rulebook (DRHP), sets a price band, invites bids, and rings the listing bell.',
        visualType: 'ipo-timeline',
      },
      {
        id: 'w1-l8-s2',
        kind: 'interactive',
        title: 'IPO Bidding Sandbox',
        subtitle: 'Test bidding inside the ₹480–₹500 price band and see how allotment & listing day gains work.',
        interactionType: 'ipo-bidding',
      },
      {
        id: 'w1-l8-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Understand IPO price bands.',
        quiz: {
          id: 'w1-l8-q1',
          prompt:
            'An IPO price band is ₹480–₹500 and demand is 15× higher than shares available, so the cut-off price is ₹500. What happens if you bid ₹485?',
          options: [
            { id: 'a', label: 'You get shares at a discount' },
            { id: 'b', label: 'Your bid is below cut-off and receives zero shares' },
            { id: 'c', label: 'The exchange automatically tops up your cash' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            'Correct! In an oversubscribed IPO, bids below the final cut-off price are not allotted shares (your blocked money is released).',
          wrongHint:
            'When demand exceeds supply, shares go to bidders willing to pay the final cut-off price.',
          topicTag: 'IPO basics',
          recommendedLessonId: 'w1-l8',
        },
      },
      {
        id: 'w1-l8-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'An IPO bridges private ownership to public markets. Always read the business fundamentals in the prospectus — not just listing-day hype.',
      },
    ],
  },
  {
    id: 'w1-l9',
    worldId: 1,
    order: 9,
    title: 'Investors and traders',
    questionHook: 'Are you building wealth over years or capturing days?',
    durationMinutes: 3,
    xpReward: 50,
    steps: [
      {
        id: 'w1-l9-s1',
        kind: 'intro',
        title: 'Time horizon changes everything',
        subtitle:
          'Two people can buy the exact same stock for completely different reasons. Investors partner with a business for years; traders study price momentum over hours or weeks.',
        visualType: 'investor-trader',
      },
      {
        id: 'w1-l9-s2',
        kind: 'interactive',
        title: 'Compare market horizons',
        subtitle: 'Select each profile to see how holding period, decision tools, and risk style shift.',
        interactionType: 'horizon-compare',
      },
      {
        id: 'w1-l9-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Spot the style.',
        quiz: {
          id: 'w1-l9-q1',
          prompt:
            'Aarav studies a company’s annual profits, debt, and 5-year growth plan before buying shares to hold for a decade. Aarav is acting as a...',
          options: [
            { id: 'a', label: 'Scalper' },
            { id: 'b', label: 'Long-term investor' },
            { id: 'c', label: 'Intraday trader' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            'Right! Multi-year holding rooted in business quality is classic long-term investing.',
          wrongHint:
            'Scalpers and intraday traders close positions within minutes or the same day.',
          topicTag: 'Investors vs traders',
          recommendedLessonId: 'w1-l9',
        },
      },
      {
        id: 'w1-l9-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'Core foundation locked in.',
        takeawayText:
          'Know which game you are playing before placing an order: investors ride business compounding; traders manage short-term price swings.',
      },
    ],
  },
  {
    id: 'w1-l10',
    worldId: 1,
    order: 10,
    title: 'Bull and bear markets',
    questionHook: 'Why do markets move in optimism and fear cycles?',
    durationMinutes: 4,
    xpReward: 60,
    steps: [
      {
        id: 'w1-l10-s1',
        kind: 'intro',
        title: "The market's two seasons",
        subtitle:
          'A bull thrusts its horns upward; a bear swipes its paws downward. Markets alternate between expanding Bull phases and contracting Bear phases.',
        visualType: 'bull-bear',
      },
      {
        id: 'w1-l10-s2',
        kind: 'interactive',
        title: 'Market Season Simulator',
        subtitle: 'Adjust earnings growth and investor confidence sliders to watch the trend curve flip.',
        interactionType: 'sentiment-sim',
      },
      {
        id: 'w1-l10-s3',
        kind: 'quiz',
        title: 'Quick Check',
        subtitle: 'Identify the market phase.',
        quiz: {
          id: 'w1-l10-q1',
          prompt:
            'When a broad market index drops 20% or more from recent peaks amid widespread pessimism, it is called a...',
          options: [
            { id: 'a', label: 'Bull market' },
            { id: 'b', label: 'Bear market' },
            { id: 'c', label: 'Primary market' },
          ],
          correctOptionId: 'b',
          correctExplanation:
            'Correct! A 20%+ decline from highs with negative sentiment defines a bear market — and historically creates long-term opportunities for patient learners.',
          wrongHint:
            'Think about which animal swipes downward during falling prices.',
          topicTag: 'Bull & bear cycles',
          recommendedLessonId: 'w1-l10',
        },
      },
      {
        id: 'w1-l10-s4',
        kind: 'takeaway',
        title: 'Lesson takeaway',
        subtitle: 'World 1 curriculum complete!',
        takeawayText:
          'Bull and bear markets are natural economic seasons. Understanding cycles keeps you calm when headlines panic.',
      },
    ],
  },
];

export const WORLD1_REVIEW_QUESTIONS: QuizQuestion[] = [
  {
    id: 'w1-rev-1',
    prompt:
      'Concept Check: A company needs ₹50 Crore to build new factories and wants zero fixed monthly interest payments. Which route fits best?',
    options: [
      { id: 'a', label: 'Issue equity shares via an IPO in the Primary Market' },
      { id: 'b', label: 'Buy its own shares in the Secondary Market' },
      { id: 'c', label: 'Take a high-interest short-term bank loan' },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Correct! Issuing shares in the Primary Market raises growth capital directly for the company without fixed interest obligations.',
    wrongHint:
      'Remember: Secondary Market trades happen between investors, and bank loans require fixed interest.',
    topicTag: 'Primary market & capital raising',
    recommendedLessonId: 'w1-l4',
  },
  {
    id: 'w1-rev-2',
    prompt:
      'Calculation Puzzle: SunGrid Ltd has 2,500 total shares. You buy 250 shares at ₹120 each. Two months later the share price reaches ₹150. What is your ownership % and profit?',
    options: [
      { id: 'a', label: '10% ownership · ₹7,500 profit' },
      { id: 'b', label: '25% ownership · ₹3,000 profit' },
      { id: 'c', label: '10% ownership · ₹37,500 profit' },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Exact math! 250 ÷ 2,500 = 10% ownership. Price gained ₹30 per share × 250 shares = ₹7,500 profit (total value ₹37,500 minus ₹30,000 cost).',
    wrongHint:
      'Check both parts: ownership = 250 / 2,500, and profit = (150 - 120) × 250.',
    topicTag: 'Share ownership & P&L math',
    recommendedLessonId: 'w1-l2',
  },
  {
    id: 'w1-rev-3',
    prompt:
      'Scenario Decision: An unverified social media group promises "guaranteed 40% monthly stock returns if you transfer ₹25,000 today". Who has authority to crack down on this?',
    options: [
      { id: 'a', label: 'SEBI — India’s securities market regulator' },
      { id: 'b', label: 'The company’s shareholders via voting' },
      { id: 'c', label: 'Secondary market day traders' },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Spot on! SEBI protects investors from fraudulent schemes and regulates investment advisors and brokers.',
    wrongHint:
      'Think about which statutory referee enforces fair rules across Indian capital markets.',
    topicTag: 'Investor protection & SEBI',
    recommendedLessonId: 'w1-l6',
  },
  {
    id: 'w1-rev-4',
    prompt:
      'Chart Interpretation: Over 9 months, the Nifty 50 climbs steadily from 21,000 to 25,200 (+20%) with strong corporate earnings and rising optimism. What phase is this?',
    options: [
      { id: 'a', label: 'Bear market' },
      { id: 'b', label: 'Bull market' },
      { id: 'c', label: 'IPO allotment phase' },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Yes! Sustained upward trend (+20%+) backed by broad buyer confidence defines a Bull market.',
    wrongHint:
      'Prices rose +20% with rising optimism — recall the upward-thrusting market season.',
    topicTag: 'Bull & bear cycles',
    recommendedLessonId: 'w1-l10',
  },
  {
    id: 'w1-rev-5',
    prompt:
      'Market Mechanics: When you purchase 20 shares of Reliance on NSE via a broker app, which statement is true?',
    options: [
      { id: 'a', label: 'Money flows to Reliance’s bank account in the Primary Market' },
      { id: 'b', label: 'NSE matches your bid with an existing seller in the Secondary Market' },
      { id: 'c', label: 'You immediately become an intraday scalper' },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Nailed it! Your broker routes your order to the NSE, which matches you with a willing seller in the Secondary Market.',
    wrongHint:
      'Once a stock is already listed on NSE, regular app trades take place in the Secondary Market.',
    topicTag: 'Exchanges & secondary market',
    recommendedLessonId: 'w1-l7',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first-steps',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: 'sprout',
  },
  {
    id: 'curious-mind',
    name: 'Curious Mind',
    description: 'Complete 5 lessons',
    icon: 'brain',
  },
  {
    id: 'foundation-built',
    name: 'Foundation Built',
    description: 'Finish every World 1 lesson',
    icon: 'layers',
  },
  {
    id: 'foundations-master',
    name: 'Foundations Master',
    description: 'Score 90%+ in the World 1 review',
    icon: 'award',
  },
  {
    id: 'on-fire',
    name: 'On Fire',
    description: 'Learn 3 days in a row',
    icon: 'flame',
  },
  {
    id: 'xp-collector',
    name: 'XP Collector',
    description: 'Earn 300 XP',
    icon: 'zap',
  },
  {
    id: 'paper-trader',
    name: 'Paper Trader',
    description: 'Place your first simulated trade',
    icon: 'trending',
  },
  {
    id: 'daily-dedication',
    name: 'Daily Dedication',
    description: 'Complete a daily challenge',
    icon: 'target',
  },
];

export const DAILY_CHALLENGES: DailyChallengeItem[] = [
  {
    id: 'dc-sebi',
    question: "Daily Challenge: SEBI's main job is to...",
    options: [
      { id: 'a', label: 'Protect investors and keep markets fair' },
      { id: 'b', label: 'Pick winning stocks for you' },
      { id: 'c', label: 'Set daily share prices' },
    ],
    correctOptionId: 'a',
    explanation:
      'Correct! SEBI regulates exchanges, brokers, and disclosures so retail and institutional investors operate on a level playing field.',
    xpReward: 20,
  },
  {
    id: 'dc-primary',
    question: 'Daily Challenge: When a company sells brand-new shares to the public for the first time, it happens in the...',
    options: [
      { id: 'a', label: 'Primary Market (via an IPO)' },
      { id: 'b', label: 'Secondary Market' },
      { id: 'c', label: 'Options Chain' },
    ],
    correctOptionId: 'a',
    explanation:
      'Exactly right! An IPO in the primary market sends fresh capital directly to the company.',
    xpReward: 20,
  },
];

export function getTodaysChallenge(): DailyChallengeItem {
  return DAILY_CHALLENGES[0];
}

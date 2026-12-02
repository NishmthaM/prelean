import React, { useState, useEffect, useMemo } from 'react';
import {
  Flame, Zap, Trophy, Award, Lock, CheckCircle2, Play, BookOpen,
  Gamepad2, TrendingUp, TrendingDown, BarChart2, Shield, Brain,
  Sparkles, ChevronRight, ChevronLeft, RefreshCw, AlertTriangle,
  Sun, Moon, MessageSquare, X, Send, Check, DollarSign,
  Briefcase, Activity, Unlock, Crown
} from 'lucide-react';

// ============================================================================
// 0. TYPOGRAPHY THEME ENFORCER (DM Sans + Plus Jakarta Sans + JetBrains Mono)
// ============================================================================
const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap";

const TypographyThemeInjector = () => {
  useEffect(() => {
    const existing = document.querySelector(`link[href="${GOOGLE_FONTS_URL}"]`);
    if (!existing) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = GOOGLE_FONTS_URL;
      document.head.appendChild(link);
    }
  }, []);

  return (
    <style>{`
      .stockquest-theme,
      .stockquest-theme body,
      .stockquest-theme p,
      .stockquest-theme button,
      .stockquest-theme select,
      .stockquest-theme li {
        font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      }

      .stockquest-theme h1,
      .stockquest-theme h2,
      .stockquest-theme h3,
      .stockquest-theme h4,
      .stockquest-theme .font-display {
        font-family: 'Plus Jakarta Sans', 'DM Sans', sans-serif;
        letter-spacing: -0.02em;
      }

      .stockquest-theme .font-mono,
      .stockquest-theme input[type="number"],
      .stockquest-theme svg text {
        font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace !important;
        font-variant-numeric: tabular-nums;
      }
    `}</style>
  );
};

// ============================================================================
// 1. CURRICULUM DATA: 7 PROGRESSIVE DUOLINGO-STYLE LEVELS
// ============================================================================
const CURRICULUM_LEVELS = [
  {
    id: 1,
    title: "Level 1: Stock Market Beginner",
    subtitle: "What are stocks, NSE/BSE, NIFTY 50, SENSEX & Investing vs Trading",
    badge: "First Steps",
    color: "from-emerald-500 to-teal-600",
    lessons: [
      {
        id: "l1-1",
        title: "What is the Stock Market & Shares?",
        xp: 20,
        isAssessment: false,
        slides: [
          {
            heading: "Owning a Slice of a Giant Pizza 🍕",
            body: "Imagine your friend starts a wildly popular chai & samosa chain and needs ₹10 Lakh to open 10 new shops. Instead of taking a high-interest bank loan, they divide the company into 10,000 tiny slices called SHARES and sell them to the public.",
            analogy: "Buying 1 share of Tata Motors or Reliance literally makes you a part-owner of that company!"
          },
          {
            heading: "What is a Stock Exchange?",
            body: "A stock exchange is like a super-organized digital supermarket where buyers and sellers meet to trade shares safely. In India, the two main stock exchanges are NSE (National Stock Exchange) and BSE (Bombay Stock Exchange).",
            analogy: "Think of NSE & BSE as Amazon/Flipkart—except instead of buying sneakers, you're buying pieces of companies."
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "When you buy a share of a company, what do you actually become?",
            options: [
              "A bank manager lending money to the company",
              "A part-owner (shareholder) of that company",
              "An employee who gets free office snacks",
              "A government tax inspector"
            ],
            correct: 1,
            explanation: "A share represents fractional ownership in a corporation.",
            funnyExample: "If you own 1 share of a pizza company, you can't walk into the kitchen and demand free garlic bread, but you DO own a tiny slice of their profits!"
          },
          {
            qType: "tf",
            question: "True or False: NSE and BSE are the two primary stock exchanges in India.",
            options: ["True", "False"],
            correct: 0,
            explanation: "NSE (National Stock Exchange) and BSE (Bombay Stock Exchange) are India's two major regulated stock exchanges.",
            funnyExample: "BSE is Asia's oldest stock exchange (est. 1875)—older than your great-great-grandfather's pocket watch!"
          }
        ]
      },
      {
        id: "l1-2",
        title: "NIFTY 50, SENSEX & Investing vs Trading",
        xp: 20,
        isAssessment: false,
        slides: [
          {
            heading: "The Market's Report Card: NIFTY 50 & SENSEX 📊",
            body: "With 5,000+ listed companies, how do you know if the Indian market is having a good day? You check the indices! NIFTY 50 tracks the top 50 companies on NSE, while SENSEX tracks the top 30 companies on BSE.",
            analogy: "Instead of asking all 500 students in a school how their exam went, you check the average score of the top 50 class monitors."
          },
          {
            heading: "Investing vs. Trading 🐢⚡",
            body: "Investing is buying great businesses and holding them for years to build wealth via compounding. Trading is buying and selling over days, hours, or minutes to profit from short-term price swings.",
            analogy: "Investing is planting a mango tree and enjoying fruit for decades; trading is surfing ocean waves."
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "How many top companies make up the NIFTY 50 index?",
            options: ["30 companies", "50 companies", "100 companies", "500 companies"],
            correct: 1,
            explanation: "NIFTY 50 represents the weighted average of 50 of the largest Indian companies listed on the NSE.",
            funnyExample: "The '50' in NIFTY 50 isn't a random lucky number—it literally counts the 50 heavyweight champions on the pitch!"
          },
          {
            qType: "scenario",
            question: "Rohan buys shares of a quality healthcare company and plans to hold them for 10 years for his retirement. What is Rohan doing?",
            options: ["Intraday Scalping", "Long-Term Investing", "Options Gambling", "Short Selling"],
            correct: 1,
            explanation: "Buying and holding fundamentally strong companies over multi-year horizons is classic long-term investing.",
            funnyExample: "Rohan is letting compounding bake his cake slowly instead of opening the oven every 30 seconds!"
          }
        ]
      },
      {
        id: "l1-assess",
        title: "Level 1 Final Assessment (Unlocks Virtual Trading!)",
        xp: 50,
        isAssessment: true,
        slides: [
          {
            heading: "Boss Battle: Beginner Certification & Trading Unlock 🔓",
            body: "Pass this final Level 1 assessment to earn your Beginner Certificate, unlock Level 2, and unlock the Virtual Paper Trading Simulator!",
            analogy: "No one gets the keys to a Formula 1 car before passing their driving test—show Prof. Pip you know the rules!"
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "Why do companies issue shares to the public?",
            options: [
              "To raise capital for expansion without taking on debt",
              "Because they ran out of office chairs",
              "To avoid paying electricity bills",
              "So strangers can run their HR department"
            ],
            correct: 0,
            explanation: "Issuing equity lets companies raise growth money without mandatory monthly interest payments like a bank loan.",
            funnyExample: "Instead of borrowing money from a grumpy uncle who demands interest every Sunday, the company invites thousands of co-owners!"
          },
          {
            qType: "mcq",
            question: "Which index tracks the top 30 established companies on the BSE?",
            options: ["NIFTY Bank", "SENSEX", "NASDAQ", "Dow Jones"],
            correct: 1,
            explanation: "SENSEX (Sensitive Index) is BSE's benchmark index comprising 30 well-established companies.",
            funnyExample: "Think of SENSEX as the Avengers lineup of the Bombay Stock Exchange!"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Level 2: Understanding the Market",
    subtitle: "Bull vs Bear, Market Cap, IPO, Dividends & Order Types",
    badge: "Market Explorer",
    color: "from-sky-500 to-indigo-600",
    lessons: [
      {
        id: "l2-1",
        title: "Bull vs Bear, IPO & Dividends",
        xp: 25,
        isAssessment: false,
        slides: [
          {
            heading: "Bulls Charge Up, Bears Swipe Down 🐂🐻",
            body: "A Bull Market is when stock prices are rising and investor confidence is booming. A Bear Market is when prices fall 20% or more amid pessimism.",
            analogy: "A bull thrusts its horns UP into the air; a bear swipes its heavy paws DOWN!"
          },
          {
            heading: "IPO & Dividends 🎁",
            body: "An IPO (Initial Public Offering) is the very first time a private company sells shares to the public. Dividends are cash rewards companies share with stockholders out of their profits.",
            analogy: "IPO is a company's grand debut party; Dividends are the thank-you gift bags handed out when business is booming."
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "What does it mean when investors say we are in a 'Bear Market'?",
            options: [
              "Prices are falling significantly and sentiment is pessimistic",
              "Zoo stocks are outperforming tech stocks",
              "Everyone is buying aggressively at all-time highs",
              "The stock market is closed for hibernation"
            ],
            correct: 0,
            explanation: "A bear market signifies a prolonged drop in investment prices (typically 20% or more from recent highs).",
            funnyExample: "During a bear market, investors hide under blankets like campers when a grizzly walks by!"
          },
          {
            qType: "mcq",
            question: "What is a Dividend?",
            options: [
              "A fine paid when you sell too early",
              "A portion of a company's profit distributed to shareholders",
              "The password to NSE's servers",
              "A type of stock chart"
            ],
            correct: 1,
            explanation: "Profitable companies often distribute part of their earnings back to shareholders as cash dividends.",
            funnyExample: "Dividends are like getting free rent checks just for holding onto your shares!"
          }
        ]
      },
      {
        id: "l2-assess",
        title: "Level 2 Assessment: Market Mechanics",
        xp: 60,
        isAssessment: true,
        slides: [
          {
            heading: "Market Orders vs. Limit Orders 🎯",
            body: "A Market Order buys/sells immediately at whatever the current price is. A Limit Order lets you set the exact maximum price you're willing to pay (or minimum price to sell).",
            analogy: "Market Order = 'Give me mangoes right now at whatever price!' Limit Order = 'Buy mangoes ONLY if they drop to ₹100/kg.'"
          }
        ],
        quiz: [
          {
            qType: "scenario",
            question: "Stock XYZ is trading at ₹510, but you only want to buy it if it drops to ₹495. Which order should you place?",
            options: ["Market Order", "Limit Order at ₹495", "Random Order", "Dividend Order"],
            correct: 1,
            explanation: "A Limit Order guarantees price control—it only executes at ₹495 or better.",
            funnyExample: "A Limit Order is like haggling at a street market and walking away unless the vendor matches your price!"
          },
          {
            qType: "mcq",
            question: "How is Market Capitalization (Market Cap) calculated?",
            options: [
              "Current Share Price × Total Number of Outstanding Shares",
              "CEO's Salary + Office Rent",
              "Total Debt ÷ Number of Employees",
              "Daily Trading Volume × 365"
            ],
            correct: 0,
            explanation: "Market Cap measures the total market value of a company's equity.",
            funnyExample: "If a company has 1 crore shares at ₹100 each, the whole pizza is worth ₹100 crore!"
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Level 3: Technical Analysis",
    subtitle: "Candlestick Charts, Support & Resistance, RSI, MACD & Volume",
    badge: "Technical Analyst",
    color: "from-purple-500 to-fuchsia-600",
    lessons: [
      {
        id: "l3-1",
        title: "Reading Japanese Candlesticks 🕯️",
        xp: 25,
        isAssessment: false,
        slides: [
          {
            heading: "Green vs. Red Candles",
            body: "Each candlestick shows 4 prices for a period: Open, High, Low, and Close (OHLC). A Green candle means the price closed HIGHER than it opened (buyers won). A Red candle means it closed LOWER than it opened (sellers won).",
            analogy: "The thick rectangle is the 'body' of the tug-of-war; the thin lines (wicks/shadows) show how far each side pushed before the bell rang."
          },
          {
            heading: "Support, Resistance & Volume 🧱",
            body: "Support is a price floor where buyers repeatedly step in. Resistance is a price ceiling where sellers take profits. High Volume confirms that big institutions—not just 3 guys in pajamas—are backing the move.",
            analogy: "Think of price like a rubber ball bouncing between the floor (Support) and the ceiling (Resistance)."
          }
        ],
        quiz: [
          {
            qType: "candle",
            candleType: "bullish_marubozu",
            question: "Look at this tall Green Candlestick with almost no wicks. What does it signal?",
            options: [
              "Strong buying pressure from open to close",
              "Nobody traded the stock today",
              "Extreme panic selling",
              "The company went bankrupt"
            ],
            correct: 0,
            explanation: "A tall green candle (Bullish Marubozu) shows buyers dominated the entire session without letting sellers push prices down.",
            funnyExample: "Buyers sprinted from the starting line to the finish tape without even stopping to tie their shoelaces!"
          },
          {
            qType: "candle",
            candleType: "hammer",
            question: "Identify this candlestick with a small body at the top and a long lower wick after a downtrend:",
            options: [
              "Shooting Star",
              "Bullish Hammer (potential reversal up)",
              "Flatline Doji",
              "Bearish Engulfing"
            ],
            correct: 1,
            explanation: "A Hammer shows sellers pushed the price way down, but buyers hammered it right back up before the close!",
            funnyExample: "Sellers dug a deep hole, and buyers showed up with a trampoline!"
          }
        ]
      },
      {
        id: "l3-assess",
        title: "Level 3 Assessment: Indicators & Trends",
        xp: 70,
        isAssessment: true,
        slides: [
          {
            heading: "RSI, MACD & Moving Averages 📈",
            body: "Moving Averages smooth out noisy price data to reveal the trend. RSI (Relative Strength Index, 0-100) tells you if a stock is Overbought (>70) or Oversold (<30). MACD tracks momentum shifts.",
            analogy: "If a stock sprints up to RSI 85 without resting, it's panting heavily and likely needs a breather!"
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "An RSI reading above 70 typically suggests that a stock may be:",
            options: ["Overbought (stretched upward)", "Oversold (deeply discounted)", "Delisted", "Zero volatility"],
            correct: 0,
            explanation: "RSI > 70 indicates strong recent buying that may be overextended in the short term.",
            funnyExample: "At RSI 85, the stock has eaten 6 tubs of ice cream—a tummy ache pullback wouldn't be surprising!"
          },
          {
            qType: "mcq",
            question: "When a stock breaks ABOVE a strong Resistance level with huge trading volume, what often happens?",
            options: [
              "Old resistance can turn into new support",
              "The exchange cancels all trades",
              "Dividends double automatically",
              "Volume becomes negative"
            ],
            correct: 0,
            explanation: "High-volume breakouts signal strong demand, often flipping prior resistance into a new floor.",
            funnyExample: "Once the ball smashes through the glass ceiling onto the second floor, that ceiling becomes the new floor!"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Level 4: Fundamental Analysis",
    subtitle: "Revenue vs Profit, Balance Sheet, P/E Ratio, EPS & Debt-to-Equity",
    badge: "Fundamental Analyst",
    color: "from-amber-500 to-orange-600",
    lessons: [
      {
        id: "l4-1",
        title: "Financial Statements, P/E & EPS",
        xp: 30,
        isAssessment: false,
        slides: [
          {
            heading: "Revenue vs. Net Profit 💰",
            body: "Revenue (Top Line) is all the money coming in from sales. Net Profit (Bottom Line) is what's actually left after paying salaries, rent, raw materials, interest, and taxes.",
            analogy: "Selling ₹1 Crore of lemonade sounds epic—until you realize lemons and sugar cost ₹1.1 Crore!"
          },
          {
            heading: "EPS & P/E Ratio 🏷️",
            body: "EPS (Earnings Per Share) = Net Profit ÷ Total Shares. P/E Ratio = Share Price ÷ EPS. P/E tells you how many rupees investors are paying for every ₹1 of annual profit.",
            analogy: "If a samosa stall earns ₹10/year and sells for ₹150, its P/E is 15x—it takes 15 years of current profit to pay back your price."
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "Company A trades at ₹200 per share and earns an EPS of ₹10. What is its P/E ratio?",
            options: ["20x", "2000x", "0.05x", "10x"],
            correct: 0,
            explanation: "P/E Ratio = Share Price (₹200) ÷ EPS (₹10) = 20.",
            funnyExample: "You're paying ₹20 for every ₹1 of annual earnings—pretty reasonable if the business is growing!"
          },
          {
            qType: "mcq",
            question: "What does a very high Debt-to-Equity ratio warn you about?",
            options: [
              "The company relies heavily on borrowed money, increasing financial risk",
              "The company has zero loans",
              "The stock price can never fall",
              "Employees get paid in gold bars"
            ],
            correct: 0,
            explanation: "High debt means heavy interest obligations, which can crush profits during economic slowdowns.",
            funnyExample: "Buying a fancy sports car on 5 maxed-out credit cards looks cool until the monthly bills arrive!"
          }
        ]
      },
      {
        id: "l4-assess",
        title: "Level 4 Assessment: Company Valuation",
        xp: 80,
        isAssessment: true,
        slides: [
          {
            heading: "Balance Sheet Health Check 🩺",
            body: "Assets = Liabilities + Shareholders' Equity. Strong companies grow Revenue & EPS consistently while keeping Debt-to-Equity manageable.",
            analogy: "A Balance Sheet is a financial selfie—it freezes everything the company owns and owes on one specific day."
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "Which financial statement shows a company's Assets, Liabilities, and Equity at a point in time?",
            options: ["Balance Sheet", "Weather Forecast", "Candlestick Chart", "Order Book"],
            correct: 0,
            explanation: "The Balance Sheet snapshots what a company owns (assets) vs owes (liabilities).",
            funnyExample: "Think of the Balance Sheet as weighing your backpack: snacks (assets) minus heavy rocks (liabilities)!"
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Level 5: Intermediate Trading & Risk",
    subtitle: "Intraday vs Swing, Stop-Loss, Position Sizing & Diversification",
    badge: "Risk Manager",
    color: "from-rose-500 to-red-600",
    lessons: [
      {
        id: "l5-1",
        title: "Stop-Loss & Portfolio Diversification",
        xp: 30,
        isAssessment: true,
        slides: [
          {
            heading: "The Golden Rule: Protect Your Capital 🛡️",
            body: "A Stop-Loss is an automatic exit order that caps your loss if a trade goes wrong. Never risk more than 1%–2% of your total capital on a single trade!",
            analogy: "A Stop-Loss is the seatbelt in your car—you don't put it on because you WANT to crash; you wear it so a fender-bender doesn't ruin your life."
          },
          {
            heading: "Don't Put All Your Eggs in One Basket 🧺",
            body: "Diversification means spreading investments across different sectors (IT, Banking, Healthcare, FMCG) so one bad sector doesn't wipe out your portfolio.",
            analogy: "If you only sell umbrellas, sunny days ruin you. Sell umbrellas AND sunglasses!"
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "If your portfolio drops by 50%, what percentage gain do you need just to get back to break-even?",
            options: ["50%", "100%", "25%", "75%"],
            correct: 1,
            explanation: "If ₹10,000 drops 50% to ₹5,000, you must double ₹5,000 (+100%) to reach ₹10,000 again!",
            funnyExample: "Math is brutal when you lose big—that's why professionals worship Stop-Losses!"
          },
          {
            qType: "scenario",
            question: "Priya puts 100% of her savings into a single tiny airline stock. Oil prices spike and the stock crashes 60%. What mistake did Priya make?",
            options: [
              "Lack of portfolio diversification and risk management",
              "She used too many charts",
              "She bought on a Tuesday",
              "She checked NIFTY 50"
            ],
            correct: 0,
            explanation: "Concentrating 100% in one stock exposes you to catastrophic single-company risk.",
            funnyExample: "Priya put all her eggs in one airplane overhead bin during turbulence!"
          }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Level 6: Advanced Market Knowledge",
    subtitle: "Options & Futures, Market Psychology, Quant & Algorithmic Trading",
    badge: "Quant Strategist",
    color: "from-cyan-500 to-blue-700",
    lessons: [
      {
        id: "l6-1",
        title: "Derivatives, Psychology & Algo Trading",
        xp: 35,
        isAssessment: true,
        slides: [
          {
            heading: "Options & Futures (Handle With Care!) ⚠️",
            body: "Derivatives derive their value from an underlying asset. A Call Option gives the right to buy at a set price; a Put Option gives the right to sell (often used as portfolio insurance).",
            analogy: "Buying a Put Option is like buying fire insurance on your house—if a crash happens, the insurance pays out!"
          },
          {
            heading: "FOMO, Panic & Algorithmic Trading 🤖",
            body: "Retail traders often lose due to FOMO (buying tops) and Panic (selling bottoms). Algorithmic trading uses rule-based computer programs to execute trades without emotion.",
            analogy: "An algorithm doesn't sweat, cry, or revenge-trade after losing money—it just follows the math."
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "Which derivative contract gives the buyer the right (not obligation) to SELL an asset at a predetermined price?",
            options: ["Put Option", "Call Option", "Savings Bond", "IPO Form"],
            correct: 0,
            explanation: "A Put Option gains value when the underlying stock falls, making it useful for hedging.",
            funnyExample: "A Put Option is like a guaranteed 'return receipt' if your stock drops in value!"
          }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Level 7: AI & Professional Quant Analysis",
    subtitle: "Machine Learning, Time-Series, LSTM, Backtesting & Explainable AI",
    badge: "AI Market Scientist",
    color: "from-violet-600 to-indigo-900",
    lessons: [
      {
        id: "l7-1",
        title: "ML, LSTM, Backtesting & Explainable AI",
        xp: 50,
        isAssessment: true,
        slides: [
          {
            heading: "Time-Series & LSTM Neural Networks 🧠",
            body: "Stock prices are sequential time-series data. LSTM (Long Short-Term Memory) networks are specialized deep learning models designed to remember long-term sequential patterns while filtering short-term noise.",
            analogy: "Standard models have goldfish memory; LSTM keeps a notebook of important clues from weeks ago!"
          },
          {
            heading: "Backtesting & Explainable AI (XAI) 🔍",
            body: "Backtesting tests an AI strategy on historical market data—watching out for overfitting (memorizing the past instead of generalizing). Explainable AI (SHAP/feature importance) reveals WHY the AI made a prediction.",
            analogy: "If an AI model gets 99% accuracy on past data by memorizing dates, it's like memorizing last year's exam answers instead of learning math!"
          }
        ],
        quiz: [
          {
            qType: "mcq",
            question: "What is the biggest danger when an AI trading model is 'overfitted' to historical data?",
            options: [
              "It memorizes past noise and fails badly in live future markets",
              "It runs too fast on GPUs",
              "It refuses to trade on Mondays",
              "It automatically buys gold"
            ],
            correct: 0,
            explanation: "Overfitting occurs when a model learns random historical quirks rather than true predictive relationships.",
            funnyExample: "An overfitted model thinks 'whenever it rains in Mumbai and a cat sneezes, NIFTY rises 2%'!"
          },
          {
            qType: "mcq",
            question: "Why is Explainable AI (XAI) vital in modern financial analysis?",
            options: [
              "It shows which features (RSI, Volume, Earnings) drove the model's prediction",
              "It makes charts prettier",
              "It replaces stock exchanges",
              "It guarantees 100% risk-free profits"
            ],
            correct: 0,
            explanation: "XAI builds trust and risk oversight by opening the 'black box' of machine learning predictions.",
            funnyExample: "Nobody trusts a doctor who says 'Take these 12 pills' without explaining why—same with AI!"
          }
        ]
      }
    ]
  }
];

// ============================================================================
// 2. SIMULATED MARKET STOCKS + AI FORECAST ENGINE DATA
// ============================================================================
const INITIAL_STOCKS = [
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    sector: "IT Services",
    price: 3940.0,
    prevClose: 3895.0,
    pe: 29.4,
    marketCap: "₹14.2L Cr",
    roe: "48.2%",
    debtToEquity: 0.08,
    history: [3810, 3835, 3820, 3860, 3895, 3915, 3940],
    ai: {
      signal: "BULLISH",
      confidence: 82,
      target7d: 4045,
      support: 3840,
      resistance: 3990,
      model: "LSTM + Sentiment Ensemble",
      drivers: ["Strong RSI Momentum (61.4)", "Low Debt/Equity (0.08)", "Institutional Accumulation +14%"]
    }
  },
  {
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd.",
    sector: "Banking",
    price: 1685.0,
    prevClose: 1672.0,
    pe: 18.6,
    marketCap: "₹12.8L Cr",
    roe: "16.9%",
    debtToEquity: 0.85,
    history: [1630, 1645, 1660, 1652, 1672, 1679, 1685],
    ai: {
      signal: "ACCUMULATE",
      confidence: 78,
      target7d: 1735,
      support: 1640,
      resistance: 1710,
      model: "XGBoost Fundamental + Tech",
      drivers: ["Attractive Valuation (P/E 18.6 vs 5Y Avg)", "Golden Crossover on 50-DMA", "Steady Deposit Growth"]
    }
  },
  {
    symbol: "RELIANCE",
    name: "Reliance Industries",
    sector: "Energy & Telecom",
    price: 2980.0,
    prevClose: 3005.0,
    pe: 27.1,
    marketCap: "₹20.1L Cr",
    roe: "10.4%",
    debtToEquity: 0.41,
    history: [3040, 3025, 3010, 3020, 3005, 2990, 2980],
    ai: {
      signal: "NEUTRAL / CONSOLIDATING",
      confidence: 71,
      target7d: 3010,
      support: 2945,
      resistance: 3040,
      model: "Time-Series ARIMA + LSTM",
      drivers: ["Testing Key Support at ₹2945", "RSI Neutral (46.2)", "Awaiting Retail Margin Catalyst"]
    }
  },
  {
    symbol: "SUNPHARMA",
    name: "Sun Pharmaceutical",
    sector: "Healthcare",
    price: 1820.0,
    prevClose: 1790.0,
    pe: 34.2,
    marketCap: "₹4.3L Cr",
    roe: "17.5%",
    debtToEquity: 0.05,
    history: [1740, 1755, 1770, 1765, 1790, 1808, 1820],
    ai: {
      signal: "BULLISH",
      confidence: 85,
      target7d: 1885,
      support: 1770,
      resistance: 1850,
      model: "Deep LSTM + Volume Breakout",
      drivers: ["High-Volume Resistance Breakout", "Specialty Pharma Earnings Beat", "Virtually Debt-Free (0.05)"]
    }
  },
  {
    symbol: "HINDUNILVR",
    name: "Hindustan Unilever",
    sector: "FMCG",
    price: 2490.0,
    prevClose: 2480.0,
    pe: 54.0,
    marketCap: "₹5.8L Cr",
    roe: "20.1%",
    debtToEquity: 0.02,
    history: [2450, 2460, 2455, 2470, 2480, 2485, 2490],
    ai: {
      signal: "DEFENSIVE HOLD",
      confidence: 74,
      target7d: 2520,
      support: 2440,
      resistance: 2530,
      model: "Low-Beta Factor Model",
      drivers: ["Low Market Beta (0.58) — Crash Cushion", "High P/E Valuation Cap", "Steady Rural Demand Recovery"]
    }
  },
  {
    symbol: "TATAMOTORS",
    name: "Tata Motors Ltd.",
    sector: "Automobile & EV",
    price: 945.0,
    prevClose: 968.0,
    pe: 11.4,
    marketCap: "₹3.5L Cr",
    roe: "28.4%",
    debtToEquity: 0.92,
    history: [995, 988, 980, 975, 968, 955, 945],
    ai: {
      signal: "OVERSOLD BOUNCE WATCH",
      confidence: 76,
      target7d: 985,
      support: 930,
      resistance: 990,
      model: "Mean-Reversion Quant Net",
      drivers: ["RSI Approaching Oversold (33.1)", "Low P/E Ratio (11.4x)", "EV Market Share Leadership"]
    }
  }
];

type AIMentorMood = "happy" | "excited" | "sarcastic" | "warning";
type CandlestickType = "bullish_marubozu" | "hammer" | "shooting_star" | "bearish_engulfing";
type Lesson = (typeof CURRICULUM_LEVELS)[number]["lessons"][number];
type CurriculumLevel = (typeof CURRICULUM_LEVELS)[number];
type Stock = (typeof INITIAL_STOCKS)[number];
type Holding = { qty: number; avgPrice: number };
type Holdings = Record<string, Holding>;
type Transaction = {
  symbol: string;
  side: "BUY" | "SELL";
  orderType: "MARKET" | "LIMIT";
  qty: number;
  price: number;
  time: string;
};
type TradeRequest = {
  symbol: string;
  side: "BUY" | "SELL";
  orderType: "MARKET" | "LIMIT";
  qty: number;
  price: number;
  stopLoss: number | null;
};
type TradeResult = { ok: boolean; text: string };
type LessonModalState = { lesson: Lesson; levelTitle: string };
type QuizFeedback = { isRight: boolean; text: string };
type PortfolioResult = { finalVal: number; riskScore: string };
type AllocationKey = "tech" | "bank" | "fmcg" | "penny";
type MentorMessage = { from: "pip" | "user"; text: string };

interface AIMentorBannerProps {
  mood?: AIMentorMood;
  message: string;
  onAskClick?: () => void;
}
interface LessonModalProps {
  lesson: Lesson;
  levelTitle: string;
  onClose: () => void;
  onCompleteLesson: (lessonId: string, earnedXP: number, accuracy: number) => void;
}
interface GameProps { onWin: () => void }
interface MiniGamesArcadeProps { onAwardGameXP: (gameName: string, xp: number) => void }
interface VirtualTradingHubProps {
  unlocked: boolean;
  totalXP: number;
  convertedXP: number;
  virtualCash: number;
  onConvertXP: (xpCost: number, cashGain: number) => void;
  holdings: Holdings;
  onExecuteTrade: (trade: TradeRequest) => TradeResult;
  transactions: Transaction[];
  watchlist: string[];
  onToggleWatchlist: (symbol: string) => void;
  onGoLearn: () => void;
}
interface RewardsAndLeaderboardProps {
  totalXP: number;
  completedLessons: string[];
  gamesWon: number;
  streak: number;
  onViewCert: (level: CurriculumLevel) => void;
}
interface MentorChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  userLevel: number;
}

// ============================================================================
 // 3. ANIMATED AI MENTOR ("PROF. PIP") COMPONENT
// ============================================================================
const AIMentorBanner = ({ mood = "happy", message, onAskClick }: AIMentorBannerProps) => {
  const moods: Record<AIMentorMood, { emoji: string; badge: string; ring: string; badgeStyle: string; animation: string }> = {
    happy: {
      emoji: "🦉",
      badge: "Prof. Pip • AI Market Mentor",
      ring: "border-emerald-200 bg-white shadow-sm",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      animation: "animate-bounce"
    },
    excited: {
      emoji: "🚀",
      badge: "Prof. Pip • HYPED!",
      ring: "border-amber-200 bg-amber-50/60 shadow-sm",
      badgeStyle: "bg-amber-100 text-amber-800 border border-amber-200",
      animation: "animate-pulse"
    },
    sarcastic: {
      emoji: "🧐",
      badge: "Prof. Pip • Raised Eyebrow",
      ring: "border-indigo-200 bg-indigo-50/50 shadow-sm",
      badgeStyle: "bg-indigo-100 text-indigo-800 border border-indigo-200",
      animation: ""
    },
    warning: {
      emoji: "🚨",
      badge: "Prof. Pip • Risk Alert!",
      ring: "border-rose-200 bg-rose-50/70 shadow-sm",
      badgeStyle: "bg-rose-100 text-rose-800 border border-rose-200",
      animation: "animate-pulse"
    }
  };

  const current = moods[mood] || moods.happy;

  return (
    <div className={`rounded-2xl border p-4 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-4 ${current.ring}`}>
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-3xl shadow-md shrink-0 ${current.animation}`}>
        {current.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span className={`font-display inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${current.badgeStyle}`}>
            {current.badge}
          </span>
          {onAskClick && (
            <button
              onClick={onAskClick}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-600 flex items-center gap-1 underline underline-offset-2"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Chat with Prof. Pip
            </button>
          )}
        </div>
        <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-800">
          "{message}"
        </p>
      </div>
    </div>
  );
};

// ============================================================================
// 4. INTERACTIVE SVG CANDLESTICK & CHART RENDERERS
// ============================================================================
const CandlestickSVG = ({ type = "bullish_marubozu" }: { type?: CandlestickType }) => {
  const configs: Record<CandlestickType, { color: string; wickTop: number; wickBot: number; bodyY: number; bodyH: number; label: string }> = {
    bullish_marubozu: {
      color: "#059669",
      wickTop: 22,
      wickBot: 138,
      bodyY: 26,
      bodyH: 108,
      label: "OHLC: Open ₹100 → High ₹118 → Close ₹117"
    },
    hammer: {
      color: "#059669",
      wickTop: 28,
      wickBot: 145,
      bodyY: 32,
      bodyH: 26,
      label: "Long lower shadow = Buyers rejected lower prices!"
    },
    shooting_star: {
      color: "#e11d48",
      wickTop: 18,
      wickBot: 136,
      bodyY: 106,
      bodyH: 26,
      label: "Long upper shadow = Sellers rejected higher prices!"
    },
    bearish_engulfing: {
      color: "#e11d48",
      wickTop: 20,
      wickBot: 142,
      bodyY: 28,
      bodyH: 106,
      label: "Large Red body completely engulfs prior green candle"
    }
  };

  const cfg = configs[type] || configs.bullish_marubozu;

  return (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col items-center">
      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">{cfg.label}</span>
      <svg viewBox="0 0 240 170" className="w-full max-w-[260px] h-40">
        {[35, 70, 105, 140].map((y) => (
          <line key={y} x1="20" y1={y} x2="220" y2={y} stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" />
        ))}
        {type === "bearish_engulfing" && (
          <g>
            <line x1="88" y1="55" x2="88" y2="112" stroke="#059669" strokeWidth="3" />
            <rect x="74" y="64" width="28" height="40" rx="4" fill="#059669" />
          </g>
        )}
        <g>
          <line
            x1={type === "bearish_engulfing" ? 142 : 120}
            y1={cfg.wickTop}
            x2={type === "bearish_engulfing" ? 142 : 120}
            y2={cfg.wickBot}
            stroke={cfg.color}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect
            x={type === "bearish_engulfing" ? 124 : 98}
            y={cfg.bodyY}
            width={type === "bearish_engulfing" ? 36 : 44}
            height={cfg.bodyH}
            rx="6"
            fill={cfg.color}
          />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// 5. LESSON & INTERACTIVE QUIZ MODAL COMPONENT
// ============================================================================
const LessonModal = ({ lesson, levelTitle, onClose, onCompleteLesson }: LessonModalProps) => {
  const [stage, setStage] = useState("slides");
  const [slideIdx, setSlideIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState<string[]>([]);

  const currentSlide = lesson.slides[slideIdx];
  const currentQ = lesson.quiz[qIdx];

  const handleSelectOption = (idx: number) => {
    if (answered) return;
    setSelectedOpt(idx);
    setAnswered(true);
    if (idx === currentQ.correct) {
      setScore((s) => s + 1);
    } else {
      setMistakes((prev) => [...prev, currentQ.question]);
    }
  };

  const handleNextQuestion = () => {
    if (qIdx + 1 < lesson.quiz.length) {
      setQIdx(qIdx + 1);
      setSelectedOpt(null);
      setAnswered(false);
    } else {
      setStage("summary");
    }
  };

  const accuracy = Math.round((score / lesson.quiz.length) * 100);
  const passed = accuracy >= 50;
  const earnedXP = passed ? lesson.xp + (accuracy === 100 ? 10 : 0) : 5;

  const handleRetry = () => {
    setStage("quiz");
    setQIdx(0);
    setSelectedOpt(null);
    setAnswered(false);
    setScore(0);
    setMistakes([]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden my-8">
        {/* Top Progress Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-4 bg-slate-50/70">
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-200/70 text-slate-500"
            aria-label="Close Lesson"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                style={{
                  width: `${
                    stage === "slides"
                      ? ((slideIdx + 1) / (lesson.slides.length + lesson.quiz.length)) * 100
                      : stage === "quiz"
                      ? ((lesson.slides.length + qIdx + 1) / (lesson.slides.length + lesson.quiz.length)) * 100
                      : 100
                  }%`
                }}
              />
            </div>
          </div>
          <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" /> +{lesson.xp} XP
          </span>
        </div>

        {/* STAGE 1: BITE-SIZED LEARNING SLIDES */}
        {stage === "slides" && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                {levelTitle} • Card {slideIdx + 1} of {lesson.slides.length}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {currentSlide.heading}
              </h2>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700">
              {currentSlide.body}
            </p>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <div className="text-xs font-bold uppercase text-amber-800 mb-0.5">Real-World Analogy</div>
                <p className="text-sm text-amber-950">{currentSlide.analogy}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                disabled={slideIdx === 0}
                onClick={() => setSlideIdx((i) => i - 1)}
                className="px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-600 disabled:opacity-30 hover:bg-slate-100 flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <button
                onClick={() => {
                  if (slideIdx + 1 < lesson.slides.length) {
                    setSlideIdx((i) => i + 1);
                  } else {
                    setStage("quiz");
                  }
                }}
                className="px-6 py-3 rounded-2xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition"
              >
                {slideIdx + 1 < lesson.slides.length ? "Next Concept" : "Start Interactive Quiz"}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: INTERACTIVE QUIZ */}
        {stage === "quiz" && (
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                {currentQ.qType === "candle"
                  ? "🕯️ Identify the Candlestick"
                  : currentQ.qType === "scenario"
                  ? "🎭 Real-World Scenario"
                  : currentQ.qType === "tf"
                  ? "⚡ True or False"
                  : "🧠 Concept Check"}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                Question {qIdx + 1} / {lesson.quiz.length}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {currentQ.question}
            </h3>

            {currentQ.qType === "candle" && <CandlestickSVG type={(currentQ as { candleType?: CandlestickType }).candleType} />}

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                let btnStyle =
                  "border-slate-200 hover:border-emerald-500 bg-slate-50/70 hover:bg-emerald-50/40 text-slate-800";
                if (answered) {
                  if (idx === currentQ.correct) {
                    btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                  } else if (idx === selectedOpt) {
                    btnStyle = "border-rose-500 bg-rose-50 text-rose-900";
                  } else {
                    btnStyle = "border-slate-200 opacity-50 text-slate-500";
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition flex items-center justify-between gap-3 ${btnStyle}`}
                  >
                    <span className="text-sm sm:text-base">{opt}</span>
                    {answered && idx === currentQ.correct && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {answered && idx === selectedOpt && idx !== currentQ.correct && <X className="w-5 h-5 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  selectedOpt === currentQ.correct
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-rose-50 border-rose-200"
                }`}
              >
                <div className="font-bold text-sm flex items-center gap-2">
                  {selectedOpt === currentQ.correct ? (
                    <span className="text-emerald-800">🎉 Spot On! Here's why:</span>
                  ) : (
                    <span className="text-rose-800">🦉 Prof. Pip says: Not quite! Let's break it down:</span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-700">{currentQ.explanation}</p>
                <p className="text-xs italic text-amber-800 pt-1">
                  😂 {currentQ.funnyExample}
                </p>
              </div>
            )}

            {answered && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-3 rounded-2xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg flex items-center gap-2"
                >
                  {qIdx + 1 < lesson.quiz.length ? "Next Question" : "See Quiz Results"}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 3: QUIZ SUMMARY & XP REWARD */}
        {stage === "summary" && (
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-4xl shadow-lg">
              {passed ? "🏆" : "📚"}
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {passed ? "Lesson Conquered!" : "Almost There! Keep Practicing"}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {passed
                  ? "Prof. Pip is proud! Your XP and streak progress have been recorded."
                  : "Score at least 50% to complete this lesson and unlock the next node."}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Score</div>
                <div className="font-mono text-xl font-black text-slate-900">
                  {score}/{lesson.quiz.length}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs text-emerald-700">Accuracy</div>
                <div className="font-mono text-xl font-black text-emerald-700">{accuracy}%</div>
              </div>
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
                <div className="text-xs text-amber-800">XP Earned</div>
                <div className="font-mono text-xl font-black text-amber-700">+{earnedXP} XP</div>
              </div>
            </div>

            {mistakes.length > 0 && (
              <div className="text-left p-4 rounded-2xl bg-rose-50 border border-rose-200">
                <div className="text-xs font-bold uppercase text-rose-700 mb-1">Concepts to Review:</div>
                <ul className="text-xs text-slate-700 list-disc pl-4 space-y-1">
                  {mistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleRetry}
                className="px-5 py-3 rounded-2xl font-bold text-sm border border-slate-300 hover:bg-slate-100 text-slate-700 flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Retry Quiz
              </button>
              {passed && (
                <button
                  onClick={() => onCompleteLesson(lesson.id, earnedXP, accuracy)}
                  className="px-6 py-3 rounded-2xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 flex items-center gap-2"
                >
                  Claim +{earnedXP} XP & Continue <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 6. SEVEN FUNNY EDUCATIONAL MINI-GAMES ARCADE
// ============================================================================
const MiniGamesArcade = ({ onAwardGameXP }: MiniGamesArcadeProps) => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const gamesList = [
    {
      id: "bull_bear",
      title: "1. Bull vs. Bear Blitz",
      concept: "Market Sentiment & News Impact",
      icon: "🐂",
      color: "from-emerald-500 to-teal-600",
      desc: "Read breaking market headlines and slam Bullish or Bearish before time runs out!"
    },
    {
      id: "candle_detective",
      title: "2. Candlestick Detective",
      concept: "OHLC Price Action Patterns",
      icon: "🕯️",
      color: "from-purple-500 to-indigo-600",
      desc: "Put on your trench coat and decode what secret message each candlestick is whispering."
    },
    {
      id: "escape_room",
      title: "3. Stock Market Escape Room",
      concept: "P/E, Market Cap & Indices",
      icon: "🔐",
      color: "from-amber-500 to-orange-600",
      desc: "You're locked inside Dalal Street's vault! Solve 3 financial riddles to crack the keypad."
    },
    {
      id: "crash_survivor",
      title: "4. Market Crash Survivor",
      concept: "Stop-Loss & Emotional Discipline",
      icon: "🪂",
      color: "from-rose-500 to-red-600",
      desc: "A sudden -25% panic sell-off hits! Make smart risk-management decisions to save your capital."
    },
    {
      id: "build_portfolio",
      title: "5. Build Your Portfolio",
      concept: "Asset Allocation & Diversification",
      icon: "🧺",
      color: "from-cyan-500 to-blue-600",
      desc: "Distribute ₹1,00,000 across 4 sectors to survive a simulated 5-year economic rollercoaster."
    },
    {
      id: "jargon_battle",
      title: "6. Financial Jargon Battle",
      concept: "IPO, Short Selling, Dividend, Blue-Chip",
      icon: "⚔️",
      color: "from-fuchsia-500 to-pink-600",
      desc: "Defeat the Wall Street Jargon Monster by picking the real definition over hilarious fake ones!"
    },
    {
      id: "chart_detective",
      title: "7. Chart Detective",
      concept: "Uptrend, Downtrend & Breakout Zones",
      icon: "📈",
      color: "from-lime-500 to-emerald-600",
      desc: "Inspect real price trajectories and spot Support floors, Resistance ceilings, and Trend reversals."
    }
  ];

  return (
    <div className="space-y-6">
      {!activeGame ? (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <Gamepad2 className="w-7 h-7 text-emerald-600" /> Financial Arcade & Brain Games
              </h2>
              <p className="text-sm text-slate-600">
                Every mini-game teaches a real market skill—no mindless button mashing! Earn +25 XP per win.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gamesList.map((g) => (
              <div
                key={g.id}
                onClick={() => setActiveGame(g.id)}
                className="group cursor-pointer rounded-3xl border border-slate-200 bg-white p-5 hover:border-emerald-500 transition-all hover:-translate-y-1 shadow-sm hover:shadow-lg"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${g.color} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition`}>
                    {g.icon}
                  </div>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                    +25 XP
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-700 transition">
                  {g.title}
                </h3>
                <div className="font-display text-[11px] font-semibold uppercase tracking-wider text-indigo-600 mt-0.5 mb-2">
                  Teaches: {g.concept}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
            <button
              onClick={() => setActiveGame(null)}
              className="flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-emerald-700"
            >
              <ChevronLeft className="w-4 h-4" /> Back to All 7 Games
            </button>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">Educational Mini-Game • +25 XP Reward</span>
          </div>

          {activeGame === "bull_bear" && <BullVsBearGame onWin={() => onAwardGameXP("Bull vs. Bear Blitz", 25)} />}
          {activeGame === "candle_detective" && <CandlestickDetectiveGame onWin={() => onAwardGameXP("Candlestick Detective", 25)} />}
          {activeGame === "escape_room" && <EscapeRoomGame onWin={() => onAwardGameXP("Stock Market Escape Room", 25)} />}
          {activeGame === "crash_survivor" && <CrashSurvivorGame onWin={() => onAwardGameXP("Market Crash Survivor", 25)} />}
          {activeGame === "build_portfolio" && <BuildPortfolioGame onWin={() => onAwardGameXP("Build Your Portfolio", 25)} />}
          {activeGame === "jargon_battle" && <JargonBattleGame onWin={() => onAwardGameXP("Financial Jargon Battle", 25)} />}
          {activeGame === "chart_detective" && <ChartDetectiveGame onWin={() => onAwardGameXP("Chart Detective", 25)} />}
        </div>
      )}
    </div>
  );
};

// --- Mini-Game 1: Bull vs Bear ---
const BullVsBearGame = ({ onWin }: GameProps) => {
  const scenarios = [
    {
      headline: "RBI cuts interest rates unexpectedly & GDP growth forecast jumps to 7.4%!",
      answer: "BULL",
      why: "Lower interest rates make borrowing cheaper for companies and boost consumer spending—classic Bullish fuel!"
    },
    {
      headline: "Global crude oil spikes +35% overnight and inflation hits a 5-year high.",
      answer: "BEAR",
      why: "High oil and inflation squeeze corporate profit margins and force central banks to tighten—Bearish pressure!"
    },
    {
      headline: "Company X reports +42% quarterly profit growth and announces a bonus share issue.",
      answer: "BULL",
      why: "Strong earnings growth and shareholder-friendly actions attract heavy institutional buying!"
    }
  ];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<QuizFeedback | null>(null);

  const handleChoice = (choice: "BULL" | "BEAR") => {
    const isRight = choice === scenarios[idx].answer;
    if (isRight) setScore((s) => s + 1);
    setFeedback({
      isRight,
      text: scenarios[idx].why
    });
  };

  const next = () => {
    setFeedback(null);
    if (idx + 1 < scenarios.length) {
      setIdx(idx + 1);
    } else {
      onWin();
      setIdx(0);
      setScore(0);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 text-center">
      <div className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">Scenario {idx + 1} of {scenarios.length} • Score: {score}</div>
      <div className="font-display p-6 rounded-2xl bg-slate-50 border border-slate-200 text-lg font-bold text-slate-900">
        📰 "{scenarios[idx].headline}"
      </div>
      {!feedback ? (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleChoice("BULL")}
            className="p-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg shadow-md transition"
          >
            🐂 BULLISH (Up)
          </button>
          <button
            onClick={() => handleChoice("BEAR")}
            className="p-5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-lg shadow-md transition"
          >
            🐻 BEARISH (Down)
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className={`p-4 rounded-2xl border ${feedback.isRight ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-rose-50 border-rose-200 text-rose-900"}`}>
            <div className="font-bold mb-1">{feedback.isRight ? "✅ Nailed the market reaction!" : "❌ Market moved the other way!"}</div>
            <p className="text-sm">{feedback.text}</p>
          </div>
          <button onClick={next} className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm">
            {idx + 1 < scenarios.length ? "Next Headline →" : "Claim +25 XP 🎉"}
          </button>
        </div>
      )}
    </div>
  );
};

// --- Mini-Game 2: Candlestick Detective ---
const CandlestickDetectiveGame = ({ onWin }: GameProps) => {
  const cases = [
    {
      type: "hammer",
      prompt: "This candle appeared after a 5-day losing streak. What happened during the session?",
      options: [
        "Sellers pushed price down, but buyers roared back before close (Bullish Hammer)",
        "Buyers gave up and went home",
        "Trading was halted all day"
      ],
      correct: 0
    },
    {
      type: "shooting_star",
      prompt: "This red candle appeared at the top of a big rally. What is it warning?",
      options: [
        "Buyers tried to push higher, but sellers slammed the price back down (Shooting Star)",
        "Guaranteed 500% rally tomorrow",
        "Company announced a dividend"
      ],
      correct: 0
    }
  ];
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="font-mono flex justify-between text-xs font-bold text-purple-700">
        <span>CASE #{step + 1} / {cases.length}</span>
        <span>CANDLESTICK DETECTIVE</span>
      </div>
      <CandlestickSVG type={cases[step].type as CandlestickType} />
      <p className="font-bold text-base text-slate-900">{cases[step].prompt}</p>
      <div className="space-y-2">
        {cases[step].options.map((o, i) => (
          <button
            key={i}
            onClick={() => {
              if (i === cases[step].correct) {
                setSolved(true);
              }
            }}
            className="w-full text-left p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-purple-500 hover:bg-purple-50/40 text-sm text-slate-800 transition"
          >
            {o}
          </button>
        ))}
      </div>
      {solved && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
          <span className="text-sm font-bold">🕵️ Case Solved! Great eye!</span>
          <button
            onClick={() => {
              setSolved(false);
              if (step + 1 < cases.length) setStep(step + 1);
              else {
                onWin();
                setStep(0);
              }
            }}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs"
          >
            {step + 1 < cases.length ? "Next Case" : "Claim +25 XP"}
          </button>
        </div>
      )}
    </div>
  );
};

// --- Mini-Game 3: Stock Market Escape Room ---
const EscapeRoomGame = ({ onWin }: GameProps) => {
  const locks = [
    {
      lock: "Keypad 1: Index Vault",
      clue: "Enter the number of heavyweight companies inside India's NIFTY 50 index:",
      answer: "50"
    },
    {
      lock: "Keypad 2: Valuation Laser",
      clue: "A stock costs ₹300 and its EPS is ₹15. What is its P/E Ratio? (Enter number only)",
      answer: "20"
    }
  ];
  const [lockIdx, setLockIdx] = useState(0);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");

  const tryUnlock = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() === locks[lockIdx].answer) {
      setInput("");
      setMsg("");
      if (lockIdx + 1 < locks.length) {
        setLockIdx(lockIdx + 1);
      } else {
        onWin();
        setLockIdx(0);
      }
    } else {
      setMsg("🚨 Alarm buzzes! Check your financial math and try again.");
    }
  };

  return (
    <form onSubmit={tryUnlock} className="max-w-md mx-auto space-y-4 text-center">
      <div className="font-mono inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">
        {locks[lockIdx].lock} ({lockIdx + 1}/{locks.length})
      </div>
      <p className="text-base font-bold text-slate-900">{locks[lockIdx].clue}</p>
      <input
        type="text"
        value={input}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
        placeholder="Enter numeric code..."
        className="font-mono w-full text-center text-xl font-black p-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:border-amber-500 outline-none"
      />
      {msg && <p className="text-xs text-rose-600 font-semibold">{msg}</p>}
      <button type="submit" className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-sm">
        🔓 Unlock Vault Door
      </button>
    </form>
  );
};

// --- Mini-Game 4: Market Crash Survivor ---
const CrashSurvivorGame = ({ onWin }: GameProps) => {
  const [capital, setCapital] = useState(100000);
  const [round, setRound] = useState(1);
  const [log, setLog] = useState("Breaking News: Global markets plunge -18% in 48 hours!");

  const act = (strategy: "panic" | "stoploss" | "rebalance" | "finish") => {
    if (round === 1) {
      if (strategy === "panic") {
        setCapital(78000);
        setLog("You panic-sold at the exact bottom and locked in a -₹22,000 loss!");
      } else if (strategy === "stoploss") {
        setCapital(95000);
        setLog("Smart! Your pre-set Stop-Loss protected 95% of your capital.");
      } else {
        setCapital(104000);
        setLog("You held quality blue-chips and kept cash ready—rebound put you in profit!");
      }
      setRound(2);
    } else {
      onWin();
      setRound(1);
      setCapital(100000);
      setLog("Breaking News: Global markets plunge -18% in 48 hours!");
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 text-white">
        <span className="font-display text-xs font-bold uppercase text-rose-400">Crash Simulation</span>
        <span className="font-mono text-lg font-black text-emerald-400">Capital: ₹{capital.toLocaleString("en-IN")}</span>
      </div>
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
        🦉 Prof. Pip: {log}
      </div>
      {round === 1 ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button onClick={() => act("panic")} className="p-4 rounded-2xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100 text-rose-900 text-xs font-bold transition">
            😱 Panic Sell Everything Right Now
          </button>
          <button onClick={() => act("stoploss")} className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100 text-emerald-900 text-xs font-bold transition">
            🛡️ Honor Disciplined Stop-Loss Rules
          </button>
          <button onClick={() => act("rebalance")} className="p-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 hover:bg-cyan-100 text-cyan-900 text-xs font-bold transition">
            🧘 Stay Calm & Hold Quality Leaders
          </button>
        </div>
      ) : (
        <button onClick={() => act("finish")} className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm">
          Complete Crash Drill & Claim +25 XP 🎉
        </button>
      )}
    </div>
  );
};

// --- Mini-Game 5: Build Your Portfolio ---
const BuildPortfolioGame = ({ onWin }: GameProps) => {
  const [alloc, setAlloc] = useState<Record<AllocationKey, number>>({ tech: 40, bank: 30, fmcg: 20, penny: 10 });
  const [result, setResult] = useState<PortfolioResult | null>(null);

  const total = alloc.tech + alloc.bank + alloc.fmcg + alloc.penny;

  const simulate = () => {
    if (total !== 100) return;
    const finalVal = Math.round(
      1000 * (alloc.tech * 1.65 + alloc.bank * 1.52 + alloc.fmcg * 1.38 + alloc.penny * 0.25)
    );
    const riskScore = alloc.penny > 25 ? "High Gamble Risk ⚠️" : "Well-Diversified Pro Portfolio 🛡️";
    setResult({ finalVal, riskScore });
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-slate-900">Allocate 100% of ₹1,00,000 across 4 Buckets:</h4>
        <span className={`font-mono text-xs font-black px-2.5 py-1 rounded-full ${total === 100 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
          Total: {total}%
        </span>
      </div>
      {[
        { key: "tech", label: "💻 Quality IT Leaders" },
        { key: "bank", label: "🏦 Large-Cap Banking" },
        { key: "fmcg", label: "🛒 Defensive FMCG" },
        { key: "penny", label: "🎰 'Get-Rich-Quick' Penny Tip" }
      ].map((item) => (
        <div key={item.key} className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>{item.label}</span>
            <span className="font-mono">{alloc[item.key as AllocationKey]}% (₹{(alloc[item.key as AllocationKey] * 1000).toLocaleString("en-IN")})</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={alloc[item.key as AllocationKey]}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAlloc({ ...alloc, [item.key as AllocationKey]: Number(e.target.value) })}
            className="w-full accent-emerald-600"
          />
        </div>
      ))}
      <div className="flex gap-3">
        <button
          disabled={total !== 100}
          onClick={simulate}
          className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-black text-sm"
        >
          Simulate 5 Years
        </button>
        {result && (
          <button onClick={onWin} className="px-5 py-3 rounded-xl bg-emerald-600 text-white font-black text-sm">
            Claim +25 XP
          </button>
        )}
      </div>
      {result && (
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
          <div className="text-xs text-slate-500">5-Year Portfolio Value</div>
          <div className="font-mono text-2xl font-black text-emerald-600">₹{result.finalVal.toLocaleString("en-IN")}</div>
          <div className="text-xs font-bold text-amber-700">{result.riskScore}</div>
        </div>
      )}
    </div>
  );
};

// --- Mini-Game 6: Financial Jargon Battle ---
const JargonBattleGame = ({ onWin }: GameProps) => {
  const [hp, setHp] = useState(100);
  const terms = [
    {
      term: "BLUE-CHIP STOCK",
      options: [
        "Shares of a nationally recognized, financially sound, well-established company",
        "A stock that only trades in blue ink",
        "A brand-new startup run out of a garage"
      ],
      correct: 0
    },
    {
      term: "IPO (Initial Public Offering)",
      options: [
        "The first sale of stock by a private company to the public",
        "Instant Pizza Order on the trading floor",
        "A government tax on savings accounts"
      ],
      correct: 0
    }
  ];
  const [tIdx, setTIdx] = useState(0);

  const strike = (optIdx: number) => {
    if (optIdx === terms[tIdx].correct) {
      if (tIdx + 1 < terms.length) {
        setHp(50);
        setTIdx(tIdx + 1);
      } else {
        setHp(0);
        onWin();
        setHp(100);
        setTIdx(0);
      }
    }
  };

  return (
    <div className="max-w-lg mx-auto text-center space-y-4">
      <div className="p-4 rounded-2xl bg-fuchsia-50 border border-fuchsia-200">
        <div className="text-4xl mb-1">👾</div>
        <div className="font-mono font-black text-fuchsia-800">JARGON MONSTER HP: {hp}%</div>
        <div className="w-full h-2.5 bg-fuchsia-200 rounded-full mt-2 overflow-hidden">
          <div className="h-full bg-fuchsia-600 transition-all" style={{ width: `${hp}%` }} />
        </div>
      </div>
      <div className="font-display text-lg font-black text-slate-900">DECODE: "{terms[tIdx].term}"</div>
      <div className="space-y-2">
        {terms[tIdx].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => strike(i)}
            className="w-full text-left p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-fuchsia-500 hover:bg-fuchsia-50/40 text-sm text-slate-800 transition"
          >
            ⚔️ {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Mini-Game 7: Chart Detective ---
const ChartDetectiveGame = ({ onWin }: GameProps) => {
  const [done, setDone] = useState(false);
  return (
    <div className="max-w-lg mx-auto space-y-4 text-center">
      <h4 className="font-bold text-slate-900">Inspect this chart: Higher Highs & Higher Lows! What trend is this?</h4>
      <svg viewBox="0 0 300 120" className="w-full h-32 bg-slate-50 rounded-xl p-2 border border-slate-200">
        <polyline
          fill="none"
          stroke="#059669"
          strokeWidth="4"
          points="15,100 65,75 100,88 155,48 195,62 275,18"
        />
      </svg>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setDone(true)}
          className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 font-bold text-sm text-emerald-800 hover:bg-emerald-100"
        >
          📈 Confirmed Uptrend
        </button>
        <button className="p-3 rounded-xl bg-slate-100 border border-slate-200 font-bold text-sm text-slate-500">
          📉 Sideways Flatline
        </button>
      </div>
      {done && (
        <button
          onClick={() => {
            onWin();
            setDone(false);
          }}
          className="w-full py-3 rounded-xl bg-emerald-600 text-white font-black text-sm"
        >
          Spot On! Claim +25 XP 🎉
        </button>
      )}
    </div>
  );
};

// ============================================================================
// 7. UNLOCKABLE VIRTUAL PAPER TRADING & AI PREDICTION TERMINAL
// ============================================================================
const VirtualTradingHub = ({
  unlocked,
  totalXP,
  convertedXP,
  virtualCash,
  onConvertXP,
  holdings,
  onExecuteTrade,
  transactions,
  watchlist,
  onToggleWatchlist,
  onGoLearn
}: VirtualTradingHubProps) => {
  const [stocks, setStocks] = useState<Stock[]>(INITIAL_STOCKS);
  const [selectedSymbol, setSelectedSymbol] = useState("TCS");
  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const [orderType, setOrderType] = useState<"MARKET" | "LIMIT">("MARKET");
  const [qty, setQty] = useState(2);
  const [limitPrice, setLimitPrice] = useState("");
  const [stopLoss, setStopLoss] = useState("");
  const [tradeMsg, setTradeMsg] = useState<TradeResult | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setStocks((prev) =>
        prev.map((st) => {
          const delta = (Math.random() - 0.48) * (st.price * 0.004);
          const nextPrice = Math.max(10, Number((st.price + delta).toFixed(2)));
          return {
            ...st,
            price: nextPrice,
            history: [...st.history.slice(-14), nextPrice]
          };
        })
      );
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const activeStock = stocks.find((s) => s.symbol === selectedSymbol) || stocks[0];

  const portfolioStats = useMemo(() => {
    let invested = 0;
    let currentVal = 0;
    const items = Object.entries(holdings)
      .filter(([, h]) => h.qty > 0)
      .map(([sym, h]) => {
        const live = stocks.find((s) => s.symbol === sym)?.price || h.avgPrice;
        const cost = h.qty * h.avgPrice;
        const val = h.qty * live;
        invested += cost;
        currentVal += val;
        return {
          symbol: sym,
          qty: h.qty,
          avgPrice: h.avgPrice,
          livePrice: live,
          value: val,
          pnl: val - cost,
          pnlPct: ((val - cost) / cost) * 100,
          sector: stocks.find((s) => s.symbol === sym)?.sector || "Equity"
        };
      });
    return {
      items,
      invested,
      currentVal,
      totalPnL: currentVal - invested,
      netWorth: virtualCash + currentVal
    };
  }, [holdings, stocks, virtualCash]);

  const availableXPToConvert = Math.max(0, totalXP - convertedXP);

  if (!unlocked) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12 px-6 rounded-3xl border-2 border-dashed border-slate-300 bg-white space-y-5 shadow-sm">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center">
          <Lock className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">
          Virtual Trading Terminal is Locked 🔒
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          At <strong>StockQuest AI</strong>, you earn your trading keys! Complete the <strong>Level 1 Final Assessment</strong> (or earn 150 XP) to unlock your ₹10,000 paper trading starter account.
        </p>
        <div className="max-w-sm mx-auto space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>Current Progress</span>
            <span className="font-mono text-emerald-700">{Math.min(totalXP, 150)} / 150 XP</span>
          </div>
          <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all"
              style={{ width: `${Math.min(100, (totalXP / 150) * 100)}%` }}
            />
          </div>
        </div>
        <button
          onClick={onGoLearn}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-lg"
        >
          Go to Level 1 Lessons →
        </button>
      </div>
    );
  }

  const handleOrderSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const execPrice =
      orderType === "LIMIT" && Number(limitPrice) > 0 ? Number(limitPrice) : activeStock.price;
    const res = onExecuteTrade({
      symbol: activeStock.symbol,
      side,
      orderType,
      qty: Number(qty),
      price: execPrice,
      stopLoss: stopLoss ? Number(stopLoss) : null
    });
    setTradeMsg(res);
  };

  const priceDiff = activeStock.price - activeStock.prevClose;
  const priceDiffPct = (priceDiff / activeStock.prevClose) * 100;

  return (
    <div className="space-y-6">
      {/* Paper Trading Compliance Disclaimer */}
      <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3 text-xs text-amber-900">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
          <span>
            <strong>Educational Paper Trading Simulator:</strong> Simulated market feed for learning only. Virtual ₹ cannot be withdrawn or exchanged for real money.
          </span>
        </div>
      </div>

      {/* Top Virtual Wallet + XP-to-Cash Converter */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">Virtual Cash Available</div>
          <div className="font-mono text-2xl font-black text-emerald-600 mt-1">
            ₹{virtualCash.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Ready to deploy</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">Invested Portfolio Value</div>
          <div className="font-mono text-2xl font-black text-slate-900 mt-1">
            ₹{portfolioStats.currentVal.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className={`font-mono text-[11px] font-bold mt-1 ${portfolioStats.totalPnL >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
            Unrealized P&L: {portfolioStats.totalPnL >= 0 ? "+" : ""}₹{portfolioStats.totalPnL.toFixed(2)}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">Total Virtual Net Worth</div>
          <div className="font-mono text-2xl font-black text-indigo-600 mt-1">
            ₹{portfolioStats.netWorth.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className="font-mono text-[11px] text-slate-400 mt-1">{portfolioStats.items.length} active positions</div>
        </div>

        {/* XP Conversion Card (Does NOT deduct Total XP!) */}
        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-amber-800">
              <span>XP → Virtual Cash</span>
              <span className="font-mono">100 XP = ₹10,000</span>
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1">
              Convertible XP: <span className="font-mono text-amber-700">{availableXPToConvert} XP</span>
            </div>
            <p className="text-[10px] text-slate-600 mt-0.5">
              Never reduces your Total XP (<span className="font-mono">{totalXP} XP</span>) or level rank!
            </p>
          </div>
          <button
            disabled={availableXPToConvert < 100}
            onClick={() => onConvertXP(100, 10000)}
            className="font-mono mt-2 w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-black text-xs transition"
          >
            {availableXPToConvert >= 100 ? "Convert 100 XP → +₹10,000" : "Earn 100 XP to Convert"}
          </button>
        </div>
      </div>

      {/* Main Trading Workstation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Market Watchlist (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-4 space-y-3 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 px-1">
            NSE / Simulated Market Watch
          </h3>
          <div className="space-y-2">
            {stocks.map((st) => {
              const diff = st.price - st.prevClose;
              const pct = (diff / st.prevClose) * 100;
              const active = st.symbol === selectedSymbol;
              const isWatched = watchlist.includes(st.symbol);
              return (
                <div
                  key={st.symbol}
                  onClick={() => setSelectedSymbol(st.symbol)}
                  className={`p-3 rounded-2xl cursor-pointer border transition flex items-center justify-between ${
                    active
                      ? "border-emerald-500 bg-emerald-50/70"
                      : "border-slate-100 hover:border-slate-300 bg-slate-50/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-black text-sm text-slate-900">{st.symbol}</span>
                      <button
                        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                          e.stopPropagation();
                          onToggleWatchlist(st.symbol);
                        }}
                        className={`text-xs ${isWatched ? "text-amber-500" : "text-slate-400"}`}
                        title="Toggle Watchlist"
                      >
                        ★
                      </button>
                    </div>
                    <div className="text-[11px] text-slate-500">{st.sector} • <span className="font-mono">P/E {st.pe}</span></div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-sm text-slate-900">₹{st.price.toFixed(2)}</div>
                    <div className={`font-mono text-xs font-bold ${diff >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      {diff >= 0 ? "+" : ""}
                      {pct.toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center: Chart + Fundamentals + AI Prediction Engine (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-black text-slate-900">{activeStock.name}</h3>
                <span className="text-xs text-slate-500"><span className="font-mono font-bold text-slate-700">{activeStock.symbol}</span> • {activeStock.sector}</span>
              </div>
              <div className="text-right">
                <div className="font-mono text-2xl font-black text-slate-900">₹{activeStock.price.toFixed(2)}</div>
                <div className={`font-mono text-xs font-bold ${priceDiff >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {priceDiff >= 0 ? "▲" : "▼"} ₹{Math.abs(priceDiff).toFixed(2)} ({priceDiffPct.toFixed(2)}%)
                </div>
              </div>
            </div>

            {/* Interactive SVG Sparkline Chart */}
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200">
              <svg viewBox="0 0 320 110" className="w-full h-28">
                {(() => {
                  const minP = Math.min(...activeStock.history) * 0.998;
                  const maxP = Math.max(...activeStock.history) * 1.002;
                  const pts = activeStock.history
                    .map((val, i) => {
                      const x = 10 + (i / (activeStock.history.length - 1)) * 300;
                      const y = 95 - ((val - minP) / (maxP - minP || 1)) * 80;
                      return `${x},${y}`;
                    })
                    .join(" ");
                  return (
                    <>
                      <polyline
                        fill="none"
                        stroke={priceDiff >= 0 ? "#059669" : "#e11d48"}
                        strokeWidth="3"
                        strokeLinecap="round"
                        points={pts}
                      />
                    </>
                  );
                })()}
              </svg>
            </div>

            {/* Fundamental Snapshot */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500">P/E Ratio</div>
                <div className="font-mono text-xs font-black text-slate-900">{activeStock.pe}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500">Mkt Cap</div>
                <div className="font-mono text-xs font-black text-slate-900">{activeStock.marketCap}</div>
              </div>
              <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-[10px] text-emerald-700">ROE</div>
                <div className="font-mono text-xs font-black text-emerald-700">{activeStock.roe}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500">Debt/Eq</div>
                <div className="font-mono text-xs font-black text-slate-900">{activeStock.debtToEquity}</div>
              </div>
            </div>
          </div>

          {/* AI Stock Trend Prediction & Explainable AI (XAI) Card */}
          <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl border border-indigo-200 p-5 text-white space-y-3 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-cyan-400" />
                <span className="font-display text-xs font-black uppercase tracking-wider text-cyan-300">
                  AI Quant Forecast ({activeStock.ai.model})
                </span>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                {activeStock.ai.confidence}% Confidence
              </span>
            </div>

            <div className="flex items-center justify-between bg-white/10 p-3 rounded-2xl">
              <div>
                <div className="text-[11px] text-slate-300">7-Day AI Outlook</div>
                <div className="font-mono text-lg font-black text-emerald-400">{activeStock.ai.signal}</div>
              </div>
              <div className="font-mono text-right text-xs space-y-0.5">
                <div>AI Target: <span className="font-bold text-cyan-300">₹{activeStock.ai.target7d}</span></div>
                <div className="text-slate-300">Supp: ₹{activeStock.ai.support} | Res: ₹{activeStock.ai.resistance}</div>
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase text-indigo-300 mb-1">
                Explainable AI (SHAP Drivers):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeStock.ai.drivers.map((d, i) => (
                  <span key={i} className="text-[11px] px-2.5 py-1 rounded-lg bg-indigo-500/25 border border-indigo-400/30 text-indigo-100">
                    ✓ {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Order Execution Ticket (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 p-5 space-y-4 shadow-sm">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100">
            <button
              type="button"
              onClick={() => setSide("BUY")}
              className={`py-2 rounded-xl font-black text-xs transition ${
                side === "BUY" ? "bg-emerald-600 text-white shadow" : "text-slate-600"
              }`}
            >
              BUY
            </button>
            <button
              type="button"
              onClick={() => setSide("SELL")}
              className={`py-2 rounded-xl font-black text-xs transition ${
                side === "SELL" ? "bg-rose-600 text-white shadow" : "text-slate-600"
              }`}
            >
              SELL
            </button>
          </div>

          <form onSubmit={handleOrderSubmit} className="space-y-3">
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Order Type</label>
              <select
                value={orderType}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setOrderType(e.target.value as "MARKET" | "LIMIT")}
                className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs font-bold text-slate-900"
              >
                <option value="MARKET">Market Order (Instant)</option>
                <option value="LIMIT">Limit Order (Target Price)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">Quantity (Shares)</label>
              <input
                type="number"
                min="1"
                max="500"
                value={qty}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQty(Math.max(1, Number(e.target.value)))}
                className="font-mono w-full p-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm font-black text-slate-900"
              />
            </div>

            {orderType === "LIMIT" && (
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Limit Price (₹)</label>
                <input
                  type="number"
                  step="0.5"
                  value={limitPrice}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLimitPrice(e.target.value)}
                  placeholder={activeStock.price.toFixed(2)}
                  className="font-mono w-full p-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm font-bold text-slate-900"
                />
              </div>
            )}

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                Optional Stop-Loss (₹) 🛡️
              </label>
              <input
                type="number"
                step="1"
                value={stopLoss}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStopLoss(e.target.value)}
                placeholder={`e.g. ${Math.round(activeStock.price * 0.95)}`}
                className="font-mono w-full p-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Est. Order Value</span>
                <span className="font-mono font-black text-slate-900">
                  ₹{((orderType === "LIMIT" && Number(limitPrice) > 0 ? Number(limitPrice) : activeStock.price) * qty).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Owned Qty</span>
                <span className="font-mono font-bold text-slate-800">{holdings[activeStock.symbol]?.qty || 0} shares</span>
              </div>
            </div>

            {tradeMsg && (
              <div className={`p-2.5 rounded-xl text-xs font-semibold border ${tradeMsg.ok ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-rose-50 border-rose-200 text-rose-800"}`}>
                {tradeMsg.text}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3 rounded-2xl font-black text-sm shadow-md transition ${
                side === "BUY"
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                  : "bg-rose-600 hover:bg-rose-500 text-white"
              }`}
            >
              {side} {qty} {activeStock.symbol}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom: Holdings + Trading Challenges + Order History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-600" /> Your Holdings & Risk Check
            </h3>
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {new Set(portfolioStats.items.map((i) => i.sector)).size} Sectors
            </span>
          </div>

          {portfolioStats.items.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">
              No stocks held yet. Buy your first stock above—try diversifying across at least 3 sectors!
            </p>
          ) : (
            <div className="space-y-2">
              {portfolioStats.items.map((item) => (
                <div key={item.symbol} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-mono font-black text-sm text-slate-900">{item.symbol} <span className="text-slate-500 font-normal">× {item.qty}</span></div>
                    <div className="font-mono text-slate-500">Avg: ₹{item.avgPrice.toFixed(2)} • LTP: ₹{item.livePrice.toFixed(2)}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-black text-sm text-slate-900">₹{item.value.toFixed(2)}</div>
                    <div className={`font-mono font-bold ${item.pnl >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      {item.pnl >= 0 ? "+" : ""}₹{item.pnl.toFixed(2)} ({item.pnlPct.toFixed(1)}%)
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-3 shadow-sm">
          <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-600" /> Recent Order Book & Trading Challenges
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className={`p-2.5 rounded-xl border font-semibold ${new Set(portfolioStats.items.map((i) => i.sector)).size >= 3 ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-slate-50 text-slate-600"}`}>
              {new Set(portfolioStats.items.map((i) => i.sector)).size >= 3 ? "✅" : "🎯"} Challenge: Hold 3+ Sectors
            </div>
            <div className={`p-2.5 rounded-xl border font-semibold ${portfolioStats.items.some((i) => (stocks.find((s) => s.symbol === i.symbol)?.pe || 99) < 20) ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-slate-50 text-slate-600"}`}>
              {portfolioStats.items.some((i) => (stocks.find((s) => s.symbol === i.symbol)?.pe || 99) < 20) ? "✅" : "🎯"} Challenge: Buy Value Stock (P/E &lt; 20)
            </div>
          </div>

          <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
            {transactions.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">No executed trades yet.</p>
            ) : (
              transactions.map((tx: Transaction, idx: number) => (
                <div key={idx} className="font-mono flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-800">
                    <strong className={tx.side === "BUY" ? "text-emerald-600" : "text-rose-600"}>{tx.side}</strong> {tx.qty} {tx.symbol} ({tx.orderType})
                  </span>
                  <span className="text-slate-500">@ ₹{tx.price.toFixed(2)} • {tx.time}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. ACHIEVEMENTS, CERTIFICATES & LEADERBOARD VIEW
// ============================================================================
const RewardsAndLeaderboard = ({ totalXP, completedLessons, gamesWon, streak, onViewCert }: RewardsAndLeaderboardProps) => {
  const badges = [
    { id: "first", title: "First Steps", desc: "Complete your very first stock market lesson", unlocked: completedLessons.length >= 1, icon: "🌱" },
    { id: "trader", title: "Paper Trader Unlocked", desc: "Pass Level 1 Assessment & unlock trading", unlocked: completedLessons.includes("l1-assess") || totalXP >= 150, icon: "🔓" },
    { id: "arcade", title: "Candlestick Detective", desc: "Win at least 1 educational mini-game", unlocked: gamesWon >= 1, icon: "🕯️" },
    { id: "tech", title: "Technical Analyst", desc: "Master Level 3 Candlestick & Indicator lessons", unlocked: completedLessons.includes("l3-assess"), icon: "📊" },
    { id: "fund", title: "Fundamental Analyst", desc: "Conquer Level 4 Balance Sheets & P/E Ratios", unlocked: completedLessons.includes("l4-assess"), icon: "🏛️" },
    { id: "risk", title: "Risk Manager", desc: "Complete Level 5 Stop-Loss & Diversification", unlocked: completedLessons.includes("l5-1"), icon: "🛡️" },
    { id: "ai", title: "AI Market Scientist", desc: "Complete Level 7 LSTM & Explainable AI", unlocked: completedLessons.includes("l7-1"), icon: "🤖" }
  ];

  const leaderboard = [
    { name: "Aarav Sharma", xp: 640, badge: "Quant Strategist", avatar: "🦊" },
    { name: "You (Learner)", xp: totalXP, badge: "Rising Investor", avatar: "🦉", isUser: true },
    { name: "Diya Nair", xp: 290, badge: "Technical Analyst", avatar: "🐼" },
    { name: "Kabir Verma", xp: 185, badge: "Market Explorer", avatar: "🦁" },
    { name: "Sneha Patel", xp: 110, badge: "First Steps", avatar: "🐨" }
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="space-y-8">
      {/* Achievement Badges */}
      <div className="space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Trophy className="w-7 h-7 text-amber-500" /> Achievement Badges & Credentials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-5 rounded-3xl border transition shadow-sm ${
                b.unlocked
                  ? "bg-gradient-to-br from-amber-50 to-emerald-50 border-amber-300"
                  : "bg-white border-slate-200 opacity-60"
              }`}
            >
              <div className="text-3xl mb-2">{b.unlocked ? b.icon : "🔒"}</div>
              <div className="font-extrabold text-base text-slate-900">{b.title}</div>
              <p className="text-xs text-slate-600 mt-1">{b.desc}</p>
              <div className="mt-3 text-[11px] font-bold uppercase">
                {b.unlocked ? <span className="text-emerald-700">✓ Unlocked</span> : <span className="text-slate-400">Locked</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Earned Certificates */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-600" /> Official Level Completion Certificates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CURRICULUM_LEVELS.map((lvl) => {
            const assess = lvl.lessons.find((l) => l.isAssessment);
            const earned = assess && completedLessons.includes(assess.id);
            return (
              <div
                key={lvl.id}
                className={`p-4 rounded-2xl border flex flex-col justify-between ${
                  earned ? "border-emerald-300 bg-emerald-50/70" : "border-slate-200 bg-slate-50/60 opacity-70"
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-emerald-700">LEVEL {lvl.id} CREDENTIAL</div>
                  <div className="font-extrabold text-sm text-slate-900 mt-0.5">{lvl.badge}</div>
                </div>
                {earned ? (
                  <button
                    onClick={() => onViewCert(lvl)}
                    className="mt-3 w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs"
                  >
                    View & Print Certificate 🎓
                  </button>
                ) : (
                  <div className="mt-3 text-[11px] text-slate-500">Pass Level {lvl.id} Assessment to earn</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* League Leaderboard */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Crown className="w-5 h-5 text-amber-500" /> Emerald League Leaderboard
          </h2>
          <span className="font-mono text-xs font-bold text-orange-600 flex items-center gap-1">
            <Flame className="w-4 h-4" /> {streak} Day Streak
          </span>
        </div>
        <div className="space-y-2">
          {leaderboard.map((user, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-3.5 rounded-2xl border ${
                user.isUser
                  ? "border-emerald-400 bg-emerald-50/80"
                  : "border-slate-100 bg-slate-50/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono w-6 text-center font-black text-sm text-slate-500">#{idx + 1}</span>
                <span className="text-2xl">{user.avatar}</span>
                <div>
                  <div className="font-extrabold text-sm text-slate-900">{user.name}</div>
                  <div className="text-[11px] text-slate-500">{user.badge}</div>
                </div>
              </div>
              <div className="font-mono font-black text-sm text-amber-700">{user.xp} XP</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 9. INTERACTIVE AI MENTOR CHAT DRAWER
// ============================================================================
const MentorChatDrawer = ({ isOpen, onClose, userLevel }: MentorChatDrawerProps) => {
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      from: "pip",
      text: `Hoot! I'm Prof. Pip (Level ${userLevel} Mode). Ask me anything—like "What is P/E ratio?", "How does Stop-Loss work?", or "What is LSTM?"!`
    }
  ]);
  const [input, setInput] = useState("");

  if (!isOpen) return null;

  const getSmartReply = (q: string) => {
    const low = q.toLowerCase();
    if (low.includes("pe") || low.includes("p/e")) {
      return "P/E Ratio = Share Price ÷ Earnings Per Share! Think of it like buying a lemonade stand: if it earns ₹10/year and costs ₹150, P/E is 15. Lower P/E can mean a bargain—unless the lemonade tastes terrible!";
    }
    if (low.includes("stop") || low.includes("loss") || low.includes("risk")) {
      return "A Stop-Loss is your financial parachute! Never risk more than 1%–2% of your account on a single trade, and always diversify across at least 3 sectors.";
    }
    if (low.includes("nifty") || low.includes("sensex")) {
      return "NIFTY 50 tracks the top 50 companies on NSE, while SENSEX tracks the top 30 on BSE. They're the heartbeat monitors of the Indian stock market!";
    }
    if (low.includes("lstm") || low.includes("ai")) {
      return "LSTM (Long Short-Term Memory) is a recurrent neural network built for time-series sequences. In our Virtual Trading hub, we combine LSTM with Explainable AI so you see WHY a trend is predicted!";
    }
    if (low.includes("candle")) {
      return "Green candle = Close > Open (buyers won). Red candle = Close < Open (sellers won). Long lower wicks like a Hammer show buyers defending support!";
    }
    return "Great question! Remember the 3 golden rules: 1) Never invest money you need next month, 2) Check P/E & Debt-to-Equity before buying, and 3) Practice in our Virtual Trading tab first!";
  };

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { from: "user", text: userMsg }, { from: "pip", text: getSmartReply(userMsg) }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 sm:w-96 rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
      <div className="p-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-2 font-black text-sm">
          <span className="text-xl">🦉</span> Prof. Pip • AI Market Mentor
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/20">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-4 h-64 overflow-y-auto space-y-2.5 text-xs bg-slate-50/70">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
              m.from === "pip"
                ? "bg-white border border-slate-200 text-slate-800 shadow-sm"
                : "bg-emerald-600 text-white font-semibold ml-auto"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          placeholder="Ask about P/E, RSI, NIFTY, LSTM..."
          className="flex-1 px-3 py-2 rounded-xl bg-slate-100 text-slate-900 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button type="submit" className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

// ============================================================================
// 10. MAIN APPLICATION: STOCKQUEST AI
// ============================================================================
export default function App() {
  const loadState = <T,>(key: string, fallback: T): T => {
    try {
      const saved = localStorage.getItem(`stockquest_${key}`);
      return saved !== null ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  const [darkMode, setDarkMode] = useState(() => loadState("lightThemeMode", false));
  const [activeTab, setActiveTab] = useState("learn");
  const [totalXP, setTotalXP] = useState(() => loadState("totalXP", 40));
  const [convertedXP, setConvertedXP] = useState(() => loadState("convertedXP", 0));
  const [streak, setStreak] = useState(() => loadState("streak", 3));
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => loadState<string[]>("completedLessons", []));
  const [gamesWon, setGamesWon] = useState(() => loadState("gamesWon", 0));
  const [virtualCash, setVirtualCash] = useState(() => loadState("virtualCash", 10000));
  const [holdings, setHoldings] = useState<Holdings>(() => loadState<Holdings>("holdings", {}));
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadState<Transaction[]>("transactions", []));
  const [watchlist, setWatchlist] = useState<string[]>(() => loadState<string[]>("watchlist", ["TCS", "HDFCBANK"]));
  const [demoUnlockAll, setDemoUnlockAll] = useState(false);

  const [activeLessonModal, setActiveLessonModal] = useState<LessonModalState | null>(null);
  const [mentorOpen, setMentorOpen] = useState(false);
  const [mentorMood, setMentorMood] = useState<AIMentorMood>("happy");
  const [mentorText, setMentorText] = useState(
    "Welcome to StockQuest AI! Complete Level 1 lessons to earn XP and unlock your ₹10,000 Virtual Trading Terminal!"
  );
  const [celebrationToast, setCelebrationToast] = useState<string | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<CurriculumLevel | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem("stockquest_lightThemeMode", JSON.stringify(darkMode));
      localStorage.setItem("stockquest_totalXP", JSON.stringify(totalXP));
      localStorage.setItem("stockquest_convertedXP", JSON.stringify(convertedXP));
      localStorage.setItem("stockquest_streak", JSON.stringify(streak));
      localStorage.setItem("stockquest_completedLessons", JSON.stringify(completedLessons));
      localStorage.setItem("stockquest_gamesWon", JSON.stringify(gamesWon));
      localStorage.setItem("stockquest_virtualCash", JSON.stringify(virtualCash));
      localStorage.setItem("stockquest_holdings", JSON.stringify(holdings));
      localStorage.setItem("stockquest_transactions", JSON.stringify(transactions));
      localStorage.setItem("stockquest_watchlist", JSON.stringify(watchlist));
    } catch {
      // Ignore storage quota issues
    }
  }, [darkMode, totalXP, convertedXP, streak, completedLessons, gamesWon, virtualCash, holdings, transactions, watchlist]);

  const triggerToast = (msg: string) => {
    setCelebrationToast(msg);
    setTimeout(() => setCelebrationToast(null), 3500);
  };

  const isLevelUnlocked = (levelId: number) => {
    if (demoUnlockAll || levelId === 1) return true;
    const prevLevel = CURRICULUM_LEVELS.find((l) => l.id === levelId - 1);
    if (!prevLevel) return false;
    const prevAssess = prevLevel.lessons.find((l) => l.isAssessment);
    return prevAssess ? completedLessons.includes(prevAssess.id) : false;
  };

  const tradingUnlocked =
    demoUnlockAll || completedLessons.includes("l1-assess") || totalXP >= 150;

  const currentUserLevel = useMemo(() => {
    let highest = 1;
    CURRICULUM_LEVELS.forEach((lvl) => {
      if (isLevelUnlocked(lvl.id)) highest = lvl.id;
    });
    return highest;
  }, [completedLessons, demoUnlockAll]);

  const handleCompleteLesson = (lessonId: string, earnedXP: number, accuracy: number) => {
    const firstTime = !completedLessons.includes(lessonId);
    if (firstTime) {
      setCompletedLessons((prev) => [...prev, lessonId]);
      setTotalXP((x) => x + earnedXP);
      setStreak((s) => s + 1);
      triggerToast(`🎉 Lesson Complete! +${earnedXP} XP Earned!`);
    } else {
      setTotalXP((x) => x + 5);
      triggerToast(`🔁 Practice Complete! +5 Bonus XP!`);
    }

    if (lessonId === "l1-assess") {
      setMentorMood("excited");
      setMentorText(
        "WOOT! You passed Level 1 and unlocked Virtual Paper Trading with ₹10,000 starter cash! Head to the Virtual Trade tab to place your first trade!"
      );
    } else {
      setMentorMood("happy");
      setMentorText(
        `Awesome ${accuracy}% accuracy! You're one step closer to mastering the stock market.`
      );
    }
    setActiveLessonModal(null);
  };

  const handleAwardGameXP = (gameName: string, xp: number) => {
    setTotalXP((x) => x + xp);
    setGamesWon((g) => g + 1);
    setMentorMood("excited");
    setMentorText(`You crushed "${gameName}" and earned +${xp} XP! Learning finance should always be this fun.`);
    triggerToast(`🎮 ${gameName} Won! +${xp} XP`);
  };

  const handleConvertXP = (xpCost: number, cashGain: number) => {
    if (totalXP - convertedXP < xpCost) return;
    setConvertedXP((c) => c + xpCost);
    setVirtualCash((v) => v + cashGain);
    setMentorMood("happy");
    setMentorText(
      `Converted ${xpCost} XP into +₹${cashGain.toLocaleString("en-IN")} virtual trading capital! Your Total XP (${totalXP}) stays untouched.`
    );
    triggerToast(`💰 +₹${cashGain.toLocaleString("en-IN")} Virtual Cash Added!`);
  };

  const handleExecuteTrade = ({ symbol, side, orderType, qty, price, stopLoss }: TradeRequest): TradeResult => {
    const cost = qty * price;
    if (side === "BUY") {
      if (cost > virtualCash) {
        setMentorMood("sarcastic");
        setMentorText("Hold your horses! You don't have enough virtual cash for that order. Reduce quantity or earn more XP to convert!");
        return { ok: false, text: "Insufficient virtual cash balance." };
      }
      if (cost > virtualCash * 0.7 && Object.keys(holdings).length === 0) {
        setMentorMood("warning");
        setMentorText(
          `Risk Alert! You just put ${Math.round((cost / (virtualCash + cost)) * 100)}% of your cash into ${symbol}. Remember Level 5: diversify across sectors!`
        );
      } else {
        setMentorMood("happy");
        setMentorText(
          `Nice execution on ${symbol}! ${stopLoss ? `Love seeing that Stop-Loss at ₹${stopLoss} 🛡️` : "Pro tip: Consider setting a Stop-Loss to protect downside!"}`
        );
      }
      setVirtualCash((c) => c - cost);
      setHoldings((prev) => {
        const existing = prev[symbol] || { qty: 0, avgPrice: 0 };
        const newQty = existing.qty + qty;
        const newAvg = (existing.qty * existing.avgPrice + cost) / newQty;
        return { ...prev, [symbol]: { qty: newQty, avgPrice: newAvg } };
      });
    } else {
      const existing = holdings[symbol];
      if (!existing || existing.qty < qty) {
        return { ok: false, text: `You only own ${existing?.qty || 0} shares of ${symbol}.` };
      }
      setVirtualCash((c) => c + cost);
      setHoldings((prev) => {
        const rem = prev[symbol].qty - qty;
        return { ...prev, [symbol]: { qty: rem, avgPrice: rem > 0 ? prev[symbol].avgPrice : 0 } };
      });
      setMentorMood("happy");
      setMentorText(`Sold ${qty} shares of ${symbol} at ₹${price.toFixed(2)}. Cash is back in your virtual wallet!`);
    }

    setTransactions((prev) => [
      {
        symbol,
        side,
        orderType,
        qty,
        price,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      },
      ...prev
    ]);
    return { ok: true, text: `${side} order for ${qty} ${symbol} executed @ ₹${price.toFixed(2)}!` };
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <TypographyThemeInjector />
      <div className="stockquest-theme min-h-screen bg-[#F8FAFC] text-slate-900 transition-colors duration-300 pb-20 md:pb-8">
        {/* Celebratory Popup Toast */}
        {celebrationToast && (
          <div className="font-display fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-sm shadow-2xl animate-bounce">
            {celebrationToast}
          </div>
        )}

        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-emerald-500/20">
                📈
              </div>
              <div>
                <span className="font-display font-black text-lg tracking-tight text-slate-900">
                  Stock<span className="text-emerald-600">Quest</span> AI
                </span>
                <span className="font-mono hidden sm:inline-block ml-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Learn • Earn • Trade
                </span>
              </div>
            </div>

            {/* Desktop Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              {[
                { id: "learn", label: "Learn Path", icon: BookOpen },
                { id: "arcade", label: "7 Mini-Games", icon: Gamepad2 },
                { id: "trade", label: tradingUnlocked ? "Virtual Trade & AI" : "Trading (Locked)", icon: TrendingUp },
                { id: "rewards", label: "Badges & League", icon: Trophy }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                      active
                        ? "bg-white text-emerald-700 shadow-sm border border-slate-200/60"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-4 h-4" /> {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Gamification Stats Pills + Controls */}
            <div className="flex items-center gap-2">
              <div className="font-mono flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-orange-50 text-orange-700 border border-orange-200 font-black text-xs" title="Learning Streak">
                <Flame className="w-4 h-4 fill-current" /> {streak}d
              </div>
              <div className="font-mono flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 font-black text-xs" title="Total Learning XP">
                <Zap className="w-4 h-4 fill-current" /> {totalXP} XP
              </div>

              <button
                onClick={() => setDemoUnlockAll((v) => !v)}
                className={`hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                  demoUnlockAll
                    ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
                title="Toggle Sandbox Unlock for Testing All 7 Levels"
              >
                <Unlock className="w-3.5 h-3.5" /> {demoUnlockAll ? "All Unlocked" : "Demo Unlock"}
              </button>

              <button
                onClick={() => setDarkMode((d: boolean) => !d)}
                className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
                aria-label="Toggle Contrast Accent"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
          {/* Prof. Pip AI Mentor Banner */}
          <AIMentorBanner
            mood={mentorMood}
            message={mentorText}
            onAskClick={() => setMentorOpen(true)}
          />

          {/* TAB 1: DUOLINGO-STYLE LEARNING JOURNEY */}
          {activeTab === "learn" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left 8 Columns: Winding Level Path */}
              <div className="lg:col-span-8 space-y-8">
                {CURRICULUM_LEVELS.map((level) => {
                  const unlocked = isLevelUnlocked(level.id);
                  return (
                    <div
                      key={level.id}
                      className={`rounded-3xl border overflow-hidden transition ${
                        unlocked
                          ? "border-slate-200 bg-white shadow-sm"
                          : "border-slate-200/80 bg-slate-100/70 opacity-80"
                      }`}
                    >
                      {/* Level Banner Header */}
                      <div className={`p-5 bg-gradient-to-r ${level.color} text-white flex items-center justify-between gap-4`}>
                        <div>
                          <div className="text-xs font-black uppercase tracking-wider opacity-95">
                            {unlocked ? `Level ${level.id} • Unlocked` : `Level ${level.id} • Locked`}
                          </div>
                          <h2 className="text-xl font-extrabold">{level.title}</h2>
                          <p className="text-xs opacity-95 mt-0.5">{level.subtitle}</p>
                        </div>
                        <div className="text-3xl">{unlocked ? "🎯" : "🔒"}</div>
                      </div>

                      {/* Winding Duolingo Lesson Nodes */}
                      <div className="p-6 flex flex-col items-center space-y-6 relative bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]">
                        {level.lessons.map((lesson, idx) => {
                          const isDone = completedLessons.includes(lesson.id);
                          const offsets = ["translate-x-0", "-translate-x-10 sm:-translate-x-16", "translate-x-10 sm:translate-x-16"];
                          const offsetClass = offsets[idx % offsets.length];

                          return (
                            <div key={lesson.id} className={`flex flex-col items-center ${offsetClass}`}>
                              <button
                                disabled={!unlocked}
                                onClick={() => setActiveLessonModal({ lesson, levelTitle: level.title })}
                                className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black shadow-lg border-b-4 transition transform active:translate-y-1 ${
                                  !unlocked
                                    ? "bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed"
                                    : isDone
                                    ? "bg-emerald-500 border-emerald-700 text-white hover:scale-105"
                                    : lesson.isAssessment
                                    ? "bg-amber-400 border-amber-600 text-slate-950 animate-pulse hover:scale-105"
                                    : "bg-indigo-600 border-indigo-800 text-white hover:scale-105"
                                }`}
                              >
                                {!unlocked ? (
                                  <Lock className="w-7 h-7" />
                                ) : isDone ? (
                                  <Check className="w-8 h-8 stroke-[3]" />
                                ) : lesson.isAssessment ? (
                                  <Trophy className="w-8 h-8" />
                                ) : (
                                  <Play className="w-8 h-8 fill-current" />
                                )}
                              </button>
                              <div className="mt-2 text-center max-w-[210px] bg-white/95 px-2.5 py-1 rounded-xl border border-slate-200/80 shadow-xs">
                                <div className="font-display text-xs font-extrabold text-slate-900">{lesson.title}</div>
                                <div className="font-mono text-[11px] font-bold text-amber-700">+{lesson.xp} XP</div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right 4 Columns: Personalized Learner Dashboard Sidebar */}
              <div className="lg:col-span-4 space-y-5">
                {/* User Progress Card */}
                <div className="p-5 rounded-3xl bg-white border border-slate-200 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-base text-slate-900">Your Learning Stats</h3>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Level {currentUserLevel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200">
                      <div className="font-mono text-xl font-black text-amber-700">{totalXP}</div>
                      <div className="text-[11px] text-amber-900 font-medium">Total XP Earned</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200">
                      <div className="font-mono text-xl font-black text-emerald-700">{completedLessons.length}</div>
                      <div className="text-[11px] text-emerald-900 font-medium">Lessons Mastered</div>
                    </div>
                  </div>

                  {/* Virtual Trading Unlock Status */}
                  <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-indigo-950">
                      <span>Virtual Trading Access</span>
                      <span>{tradingUnlocked ? "UNLOCKED ✅" : "LOCKED 🔒"}</span>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      {tradingUnlocked
                        ? "You've unlocked paper trading! Practice strategies risk-free."
                        : "Pass Level 1 Assessment (or earn 150 XP) to unlock your ₹10,000 trading wallet."}
                    </p>
                    <button
                      onClick={() => setActiveTab("trade")}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-xs"
                    >
                      {tradingUnlocked ? "Open Trading Terminal →" : "View Unlock Progress"}
                    </button>
                  </div>
                </div>

                {/* Daily Missions Card */}
                <div className="p-5 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-sm">
                  <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" /> Daily Missions
                  </h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <span className="text-slate-700 font-medium">Complete 1 Learning Lesson</span>
                      <span className="font-mono font-bold text-emerald-700">{completedLessons.length > 0 ? "Done ✅" : "+20 XP"}</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <span className="text-slate-700 font-medium">Win 1 Arcade Mini-Game</span>
                      <button onClick={() => setActiveTab("arcade")} className="font-bold text-indigo-600 underline">Play →</button>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <span className="text-slate-700 font-medium">Reach 150 XP Milestone</span>
                      <span className="font-mono font-bold text-amber-700">{Math.min(totalXP, 150)}/150</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: 7 FUNNY EDUCATIONAL GAMES */}
          {activeTab === "arcade" && (
            <MiniGamesArcade onAwardGameXP={handleAwardGameXP} />
          )}

          {/* TAB 3: VIRTUAL PAPER TRADING & AI FORECAST */}
          {activeTab === "trade" && (
            <VirtualTradingHub
              unlocked={tradingUnlocked}
              totalXP={totalXP}
              convertedXP={convertedXP}
              virtualCash={virtualCash}
              onConvertXP={handleConvertXP}
              holdings={holdings}
              onExecuteTrade={handleExecuteTrade}
              transactions={transactions}
              watchlist={watchlist}
              onToggleWatchlist={(sym: string) =>
                setWatchlist((w: string[]) => (w.includes(sym) ? w.filter((x: string) => x !== sym) : [...w, sym]))
              }
              onGoLearn={() => setActiveTab("learn")}
            />
          )}

          {/* TAB 4: ACHIEVEMENTS, CERTIFICATES & LEADERBOARD */}
          {activeTab === "rewards" && (
            <RewardsAndLeaderboard
              totalXP={totalXP}
              completedLessons={completedLessons}
              gamesWon={gamesWon}
              streak={streak}
              onViewCert={(lvl: CurriculumLevel) => setActiveCertificate(lvl)}
            />
          )}
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 py-2">
          {[
            { id: "learn", label: "Learn", icon: BookOpen },
            { id: "arcade", label: "Games", icon: Gamepad2 },
            { id: "trade", label: "Trade", icon: TrendingUp },
            { id: "rewards", label: "Ranks", icon: Trophy }
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex flex-col items-center gap-0.5 text-[11px] font-bold ${
                  activeTab === t.id ? "text-emerald-600" : "text-slate-500"
                }`}
              >
                <Icon className="w-5 h-5" />
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* Lesson & Interactive Quiz Modal */}
        {activeLessonModal && (
          <LessonModal
            lesson={activeLessonModal.lesson}
            levelTitle={activeLessonModal.levelTitle}
            onClose={() => setActiveLessonModal(null)}
            onCompleteLesson={handleCompleteLesson}
          />
        )}

        {/* Certificate Preview Modal */}
        {activeCertificate && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white border-4 border-amber-400 rounded-3xl max-w-lg w-full p-8 text-center text-slate-900 space-y-4 shadow-2xl">
              <div className="text-5xl">🎓</div>
              <div className="text-xs font-black uppercase tracking-widest text-amber-700">
                StockQuest AI Academy Certificate
              </div>
              <h2 className="text-2xl font-black">{activeCertificate.badge}</h2>
              <p className="text-sm text-slate-600">
                This certifies successful mastery of <strong>{activeCertificate.title}</strong> and verified financial literacy assessment completion.
              </p>
              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={() => setActiveCertificate(null)}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs"
                >
                  Close Certificate
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating AI Mentor Chat Drawer */}
        <MentorChatDrawer
          isOpen={mentorOpen}
          onClose={() => setMentorOpen(false)}
          userLevel={currentUserLevel}
        />
      </div>
    </div>
  );
}
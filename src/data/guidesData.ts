export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  seoTitle?: string;
  subtitle: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: 'Banking Fees' | 'Forex Education' | 'Global Economy' | 'Money Transfers';
  summary: string;
  keyTakeaways: string[];
  content: Array<{
    heading: string;
    paragraphs: string[];
    callout?: {
      type: 'tip' | 'warning' | 'info';
      title: string;
      text: string;
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
  }>;
  faq?: Array<{
    question: string;
    answer: string;
  }>;
}

export const GUIDES: GuideArticle[] = [
  {
    id: 'guide-1',
    slug: 'hidden-bank-exchange-rate-fees',
    title: 'Understanding Currency Conversion Fees and Exchange-Rate Spreads',
    seoTitle: 'Currency Conversion Fees and Exchange-Rate Spreads | CurrenFlow',
    subtitle: 'How the exchange rate, transfer fee and final amount affect an international payment.',
    author: 'CurrenFlow Editorial Team',
    authorRole: 'Website team',
    date: 'December 4, 2026',
    readTime: '5 min read',
    category: 'Banking Fees',
    summary: 'Learn how to compare reference rates, provider exchange rates, explicit fees and final amounts received.',
    keyTakeaways: [
      'The exchange rate and any separate fees both affect the total cost of a currency conversion.',
      'A provider may offer a rate that differs from an indicative market reference rate.',
      'Compare the final amount the recipient receives, not just the advertised transfer fee.',
      'CurrenFlow reference rates are informational and are not executable transaction quotes.'
    ],
    content: [
      {
        heading: 'Why the advertised transfer fee is not the whole cost',
        paragraphs: [
          'A currency transfer can involve more than one cost. A provider may charge an explicit transfer fee, use an exchange rate that differs from an independent reference rate, or pass on intermediary and receiving-bank charges.',
          'A transfer advertised with no separate commission is not necessarily fee-free. The exchange rate and the final amount delivered are important parts of the comparison.',
          'The exact pricing structure varies by provider, destination, payment method, currency pair and time. Check the quote and fee disclosure for the transaction you plan to make.'
        ],
        callout: {
          type: 'info',
          title: 'A practical comparison',
          text: 'Compare the total amount you pay with the final amount the recipient gets. Include the exchange rate, transfer fee and any disclosed intermediary or receiving charges.'
        }
      },
      {
        heading: 'An illustrative conversion example',
        paragraphs: [
          'Suppose an independent reference rate is 1 USD = 0.9200 EUR. A calculation using that reference rate would convert 1,000 USD to 920 EUR before fees.',
          'Now consider an illustrative provider quote of 1 USD = 0.9150 EUR with a separate 5 USD fee charged on top. The quoted conversion would deliver 915 EUR, while the sender would pay 1,005 USD in total.',
          'These figures are examples to explain the calculation only. They are not quotes from a bank, money-transfer company or exchange service.'
        ],
        table: {
          headers: ['Illustrative scenario', 'Exchange rate', 'Separate fee', 'Recipient amount'],
          rows: [
            ['Reference-rate calculation', '1 USD = 0.9200 EUR', 'Not included', '920 EUR'],
            ['Example provider quote', '1 USD = 0.9150 EUR', '5 USD', '915 EUR']
          ]
        }
      },
      {
        heading: 'How to compare two provider quotes',
        paragraphs: [
          'First, check how much will be debited from your account, including any fee paid separately. Next, check the exchange rate and the amount the recipient is expected to receive.',
          'Ask whether intermediary banks, card networks or the receiving provider may deduct additional charges. Confirm whether the displayed quote is guaranteed and how long it remains valid.',
          'You can use an indicative reference rate as a comparison point, but confirm the executable rate and final charges directly with the provider before authorizing a transaction.'
        ]
      }
    ],
    faq: [
      {
        question: 'Why can a provider rate differ from a reference exchange rate?',
        answer: 'Providers may set customer exchange rates that include a spread and may also charge separate fees. Pricing depends on the provider, currency pair, payment method and transaction details.'
      },
      {
        question: 'Does CurrenFlow provide a guaranteed transfer quote?',
        answer: 'No. CurrenFlow provides indicative currency-conversion information. Confirm the final exchange rate, fees and amount received with the bank or transfer provider handling your transaction.'
      }
    ]
  },
  {
    id: 'guide-2',
    slug: 'mid-market-vs-retail-exchange-rates',
    title: 'Mid-Market vs. Retail Exchange Rates: A Complete Practical Guide',
    seoTitle: 'Mid-Market vs Retail Exchange Rates Guide',
    subtitle: 'Learn what the mid-market reference rate means and how provider quotes can differ.',
    author: 'CurrenFlow Editorial Team',
    authorRole: 'Website team',
    date: 'November 24, 2026',
    readTime: '5 min read',
    category: 'Forex Education',
    summary: 'Understand the difference between a mid-market reference rate and rates or fees offered by banks, exchange offices and cards.',
    keyTakeaways: [
      'The mid-market rate (also called the interbank rate) is the midpoint between global buy (bid) and sell (ask) prices.',
      'It can be a useful reference point when comparing quotes, but it is not necessarily the rate available to an individual customer.',
      'Retail exchange rates are intentionally widened by financial intermediaries to build in an invisible profit margin.',
      'Using the mid-market rate as your baseline is essential to avoid overpaying when traveling, remitting, or investing.'
    ],
    content: [
      {
        heading: 'What Exactly Is the Mid-Market Rate?',
        paragraphs: [
          'In global financial markets, currencies are traded continuously 24 hours a day, 5 days a week. Central banks, sovereign wealth funds, and multinational corporations trade billions of dollars, euros, yen, and pounds on the interbank market.',
          'In this wholesale market, there are two live prices at any moment: the "bid" (the highest price a buyer will pay) and the "ask" (the lowest price a seller will accept).',
          'The mid-market exchange rate is the exact mathematical midpoint between those bid and ask prices. It is a reference midpoint between bid and ask prices. It is not necessarily an executable rate for a retail customer.'
        ],
        callout: {
          type: 'info',
          title: 'The Interbank Benchmark',
          text: 'Different websites and data providers may display rates from different sources and at different update times. Check the source and timestamp shown with a rate.'
        }
      },
      {
        heading: 'Why Consumers Don’t Automatically Get the Mid-Market Rate',
        paragraphs: [
          'When an everyday consumer walks into a bank branch, uses an overseas ATM, or swaps paper cash at an airport kiosk, they are not trading multi-million-dollar blocks.',
          'Instead, retail providers buy currency at wholesale mid-market prices and resell it to consumers at a widened retail rate. The gap between what they paid for the currency and what they charge you is their gross profit margin.',
          'The difference varies by provider, currency pair, location, payment method and time. Check the actual quote rather than assuming a standard percentage.'
        ]
      },
      {
        heading: '3 Rules to Protect Your Wallet',
        paragraphs: [
          '1. Always choose to be billed in the local currency when paying at foreign card terminals or ATMs (avoid Dynamic Currency Conversion).',
          '2. Check the exchange rate and all fees attached to a travel or multi-currency card before using it.',
          '3. Use an independent reference rate as one comparison point, then confirm the final quote and fees with your provider.'
        ]
      }
    ],
    faq: [
      {
        question: 'Can everyday individuals access the mid-market rate directly?',
        answer: 'Some providers offer customer rates close to a mid-market reference rate and charge a separate fee. Pricing differs, so compare the total debit and the amount received.'
      }
    ]
  },
  {
    id: 'guide-3',
    slug: 'how-central-banks-impact-forex',
    title: 'How Central Banks Influence Everyday Exchange Rates (Fed, ECB, BoE, RBI)',
    seoTitle: 'How Central Banks Impact Exchange Rates',
    subtitle: 'An accessible analysis of interest rates, monetary policy, and inflation, and how they dictate currency fluctuations.',
    author: 'CurrenFlow Editorial Team',
    authorRole: 'Website team',
    date: 'November 24, 2026',
    readTime: '7 min read',
    category: 'Global Economy',
    summary: 'How central bank interest rate decisions (Fed, ECB, BoE, RBI) influence foreign exchange rates and your purchasing power.',
    keyTakeaways: [
      'Higher benchmark interest rates attract foreign capital, generally strengthening a nation\'s currency.',
      'Inflation erodes purchasing power; when inflation is persistently high, a currency tends to depreciate over time.',
      'The US Federal Reserve, European Central Bank, Bank of England, and Reserve Bank of India are the key rate drivers for major pairs.',
      'Monitoring central bank interest rate meetings can help you time large overseas transfers to maximize your conversion value.'
    ],
    content: [
      {
        heading: 'The Central Bank Mandate',
        paragraphs: [
          'Every major world currency is managed by a central monetary authority: the Federal Reserve (the Fed) in the US, the European Central Bank (ECB) in the Eurozone, the Bank of England (BoE) in the UK, and the Reserve Bank of India (RBI) in India.',
          'While central banks do not set daily retail exchange rates, their macroeconomic policy levers—specifically benchmark interest rates, open market operations, and money supply adjustments—are the primary catalysts that drive exchange rate volatility worldwide.'
        ]
      },
      {
        heading: 'Interest Rates: The Engine of Currency Valuation',
        paragraphs: [
          'The single most powerful determinant of a currency\'s short- to medium-term value is its benchmark interest rate. Global investors, hedge funds, and sovereign wealth managers seek the best risk-adjusted yield on their capital.',
          'When a central bank raises its benchmark rate, sovereign bonds and fixed-income assets in that nation yield higher returns. Foreign investors must buy the local currency to purchase those bonds, driving up demand and strengthening the exchange rate.',
          'Conversely, when a central bank cuts rates to stimulate borrowing, global capital frequently migrates to higher-yielding economies, pushing the currency down.'
        ],
        callout: {
          type: 'tip',
          title: 'Timing Major Transfers',
          text: 'If you have an upcoming large transfer (such as foreign university tuition or overseas property payments), check the economic calendar for Fed, ECB, or BoE policy announcements. Exchange rates experience their sharpest volatility within 2 hours of rate decisions.'
        }
      },
      {
        heading: 'Inflation and Purchasing Power Parity (PPP)',
        paragraphs: [
          'Over longer multi-year horizons, exchange rates adjust toward Purchasing Power Parity (PPP)—the economic principle that an identical basket of goods should cost the same in two countries once converted to a common currency.',
          'If a country experiences 8% annual inflation while a trading partner experiences 2%, goods in the higher-inflation country become comparatively expensive. Over time, that country\'s currency must depreciate to restore fair trade balance.'
        ]
      }
    ],
    faq: [
      {
        question: 'Why does the US Dollar rise when the Federal Reserve raises rates?',
        answer: 'Higher US interest rates make US Treasuries and dollar-denominated assets more attractive to global investors. To invest in those assets, institutional funds worldwide must buy US Dollars, driving up its value against other currencies.'
      }
    ]
  },
  {
    id: 'guide-4',
    slug: 'international-money-transfer-mistakes',
    title: 'Top 7 Costly Mistakes When Transferring Money Abroad (And How to Avoid Them)',
    seoTitle: '7 Costly Money Transfer Mistakes to Avoid',
    subtitle: 'From ATM Dynamic Currency Conversion to weekend bank spreads, avoid the pitfalls that drain your funds.',
    author: 'CurrenFlow Editorial Team',
    authorRole: 'Website team',
    date: 'November 24, 2026',
    readTime: '6 min read',
    category: 'Money Transfers',
    summary: 'Avoid expensive hidden currency conversion fees, SWIFT intermediary deductions, and poor transfer timing with expert tips.',
    keyTakeaways: [
      'Compare the DCC amount with the amount your card issuer would charge in local currency before choosing.',
      'Check your provider's weekend pricing policy because some providers may apply different rates or fees outside regular market hours.',
      'Some international bank transfers may pass through correspondent banks, which can deduct fees depending on the route and institutions involved.',
      'Set automated exchange rate alerts so you don\'t convert during market dips.'
    ],
    content: [
      {
        heading: 'Mistake 1: Accepting Dynamic Currency Conversion (DCC)',
        paragraphs: [
          'When paying at a restaurant, hotel, or retail store in a foreign country, the card terminal will often ask: "Would you like to pay in USD or EUR?"',
          'Choosing your home currency (USD) triggers Dynamic Currency Conversion (DCC). The merchant\'s local card processor, rather than your bank, sets the conversion rate on the spot. The conversion rate offered through DCC may include a margin or fee. Compare the displayed total with the rate and charges from your card issuer.',
          'Golden Rule: Always choose the local currency of the country where you are physically standing (e.g. EUR in Germany, GBP in London, JPY in Tokyo). Your home card issuer will execute the conversion at standard interbank rates, saving you significant money.'
        ],
        callout: {
          type: 'warning',
          title: 'Always Choose Local Currency',
          text: 'Never let a foreign ATM or point-of-sale terminal convert to your home currency. Always select the local legal tender.'
        }
      },
      {
        heading: 'Mistake 2: Transferring Money on Weekends',
        paragraphs: [
          'Global interbank foreign exchange desks trade continuously from Sunday evening (New York time) through Friday afternoon. On Saturday and Sunday, institutional trading floors are closed.',
          'Some providers may apply weekend pricing adjustments or use different rates when markets are less active. Policies vary, so check the terms before confirming a transaction.',
          'Whenever possible, schedule your currency conversions during standard weekday market hours when liquidity is highest and spreads are narrowest.'
        ]
      },
      {
        heading: 'Mistake 3: Forgetting SWIFT Correspondent Intermediary Fees',
        paragraphs: [
          'Traditional international wire transfers travel across the legacy SWIFT network. Unless both sending and receiving banks share direct reciprocal accounts, your money passes through one to three intermediary correspondent banks.',
          'An intermediary bank may deduct a processing charge from the transfer while it is in transit. The amount and whether a deduction applies depend on the banks and payment route. If you are paying an exact invoice, overseas mortgage, or university tuition, this unexpected deduction can leave your payment short.',
          'Modern peer-to-peer and local bank networks bypass correspondent hops entirely, ensuring the exact amount arrives at the destination.'
        ]
      }
    ],
    faq: [
      {
        question: 'How can I prevent intermediary banks from taking money from my wire?',
        answer: 'When filling out a SWIFT wire transfer with your bank, request the "OUR" fee instruction (sender pays all fees). Alternatively, use modern digital transfer providers that execute payouts through local domestic clearing systems (like ACH or SEPA) instead of SWIFT.'
      }
    ]
  },
  {
    id: 'guide-5',
    slug: 'understanding-currency-pairs-forex-spreads',
    title: 'Understanding Currency Pairs, Forex Spreads, and Pips: A Practical Reference',
    seoTitle: 'Currency Pairs, Forex Spreads & Pips',
    subtitle: 'Demystifying the foundational terminology used in currency conversion and foreign exchange markets.',
    author: 'CurrenFlow Editorial Team',
    authorRole: 'Website team',
    date: 'November 24, 2026',
    readTime: '5 min read',
    category: 'Forex Education',
    summary: 'A clear guide to currency pair notation, base vs quote currencies, pips, and calculating real bid-ask forex spreads.',
    keyTakeaways: [
      'Currency pairs always display the Base Currency first, followed by the Quote Currency (e.g., EUR/USD).',
      'The quotation indicates exactly how much Quote Currency is required to purchase one single unit of Base Currency.',
      'A "pip" is the standard unit of measurement in forex, typically representing 0.0001 (or 0.01 for JPY pairs).',
      'Understanding bid/ask spreads gives you full transparency when comparing exchange rates offered by banks and brokers.'
    ],
    content: [
      {
        heading: 'Anatomy of a Currency Pair: Base vs. Quote Currency',
        paragraphs: [
          'Every foreign exchange transaction involves simultaneously buying one currency and selling another. That is why quotes always appear as pairs.',
          'In any currency pair notation, the first currency listed is the Base Currency, and the second currency is the Quote (or Counter) Currency.',
          'For example, in the quotation EUR/USD = 1.0850:',
          '• The Base Currency is EUR (Euro).',
          '• The Quote Currency is USD (US Dollar).',
          '• The quotation means: 1 Euro equals 1.0850 US Dollars.'
        ]
      },
      {
        heading: 'What Is a Pip?',
        paragraphs: [
          'A "pip" stands for "Percentage in Point" or "Price Interest Point." In foreign exchange markets, it is the standardized unit used to measure the smallest standard price increment between two currencies.',
          'For most major currency pairs, one pip equals 0.0001 of the quote currency. For instance, if EUR/USD moves from 1.0850 to 1.0851, it has moved by 1 pip.',
          'Japanese Yen (JPY) pairs are a notable exception: because the Yen trades at lower numerical unit values, one pip corresponds to the second decimal place (0.01).'
        ],
        callout: {
          type: 'info',
          title: 'Inverse Rate Mathematics',
          text: 'If USD/EUR is 0.9200, the inverse rate (EUR/USD) is simply 1 divided by 0.9200, which equals 1.0869.'
        }
      },
      {
        heading: 'Why Spreads Matter to Everyday Consumers',
        paragraphs: [
          'The spread is the difference between the Bid (selling price) and Ask (buying price). In institutional wholesale markets, major pairs like EUR/USD or USD/JPY trade with razor-thin spreads of 0.1 to 0.5 pips.',
          'When retail banks quote exchange rates to consumers, they artificially widen this spread by 200 to 500 pips. Knowing how to read currency pairs and calculating the pip spread allows you to instantly recognize when a provider is giving you an unfair conversion rate.'
        ]
      }
    ],
    faq: [
      {
        question: 'What is the difference between a pip and a pipette?',
        answer: 'A pipette (or fractional pip) is one-tenth of a pip, representing the fifth decimal place (0.00001) in most currency pairs. Major brokers and interbank feeds quote to 5 decimal places to reflect ultra-tight institutional liquidity.'
      }
    ]
  }
];

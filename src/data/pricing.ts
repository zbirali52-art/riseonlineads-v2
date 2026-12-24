import type { PricingTier } from '../utils/types';

export const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    priceMonthly: 2500,
    priceAnnual: 24000,
    features: [
      '1 service channel (Google Ads or Meta Ads)',
      'Up to 3 ad campaigns',
      'Conversion tracking setup',
      'Monthly performance report',
      'Email support (48h response)',
      'Landing page optimization review',
    ],
    cta: 'Start With Starter',
  },
  {
    name: 'Growth',
    priceMonthly: 4500,
    priceAnnual: 43200,
    popular: true,
    features: [
      '2 service channels (Google Ads + Meta/TikTok Ads)',
      'Up to 8 ad campaigns',
      'Full call tracking + recording',
      'Custom landing page build (1)',
      'Bi-weekly strategy calls',
      'Budget reallocation automation',
      'Competitor auction monitoring',
      'Priority support (24h response)',
    ],
    cta: 'Start With Growth',
  },
  {
    name: 'Dominator',
    priceMonthly: 7500,
    priceAnnual: 72000,
    features: [
      'All channels — Google, Meta, TikTok, SEO',
      'Unlimited campaigns & ad sets',
      'Custom website design & build',
      'Full SEO program (12-month roadmap)',
      'Dedicated account strategist',
      'Weekly performance calls',
      'Creative production included',
      'ClearPath CRM platform access',
      'Same-day support (8h response)',
    ],
    cta: 'Go Dominator',
  },
];

export const faqs = [
  {
    q: 'How long before we see results?',
    a: 'Paid ads can start producing qualified leads within 7–14 days once tracking, creative, and landing pages are live. SEO typically shows meaningful movement at month 3 and compounds significantly from month 6 onward. We set expectations honestly before you sign — no overnight promises.',
  },
  {
    q: 'Do you work with land clearing companies specifically?',
    a: 'That is all we do. Rise is exclusively focused on land clearing, forestry mulching, and site preparation contractors. Every keyword list, negative list, ad creative, and landing page we build is tuned for your specific industry — not generic home services boilerplate.',
  },
  {
    q: 'What is the minimum ad budget required?',
    a: 'For Google Ads in the land clearing niche we recommend a minimum of $2,500–$3,500/month in ad spend on top of our management fee. Below that, the data is too thin to optimize meaningfully. We will tell you honestly if your budget is not enough.',
  },
  {
    q: 'Do I keep ownership of my accounts and website?',
    a: 'Always. Your Google Ads account, Meta Business Manager, domain, website, and all creative assets are yours. If you ever leave, you leave with everything. We do not hold your business hostage.',
  },
  {
    q: 'How do you measure a "booked job"?',
    a: 'We track the full funnel — call, form, booking, and qualified lead — using server-side conversion tracking and CRM integration. Your ClearPath dashboard shows cost per lead, cost per booked job, and revenue attributed to each campaign.',
  },
  {
    q: 'What if the niche is too small for ads to work?',
    a: 'Then we will tell you before you spend a dollar. In some rural markets, SEO and referral partnerships outperform paid ads. We will recommend the right mix, even when it means less revenue for us in the short term.',
  },
  {
    q: 'Is there a contract or commitment?',
    a: 'Monthly plans are month-to-month after the initial 90-day onboarding. Annual plans are prepaid at a 20% discount. The onboarding period exists because good campaigns need time to gather signal — not because we lock you in.',
  },
  {
    q: 'Can you work with my existing website?',
    a: 'Yes. We can optimize your current site for conversion, redesign it, or build a new one from scratch. If your current site is already converting well, we will not try to sell you a rebuild — we will tell you that too.',
  },
];

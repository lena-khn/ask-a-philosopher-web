// Business model: decided 2026-11-27, updated by the owner 2026-12-08 ($5.99/month, yearly plan, 7-day trial, Premium removes the daily limits).
export const PRICES = { monthly: 5.99, yearly: 24, trialDays: 7, currency: 'USD' } as const;

export const FREE_FEATURES = [
  'Every book in the library, free to read — offline too',
  '10 philosophers: Socrates, Plato, Aristotle, Marcus Aurelius, Seneca, Epictetus, Nietzsche, Buddha, Ibn Sina and Alexander',
  '10 chat messages a day',
  '5 AI book explanations a day',
  '1 Socratic Mentor session, 1 Debate and 1 Symposium a day',
  'Daily passage, Notebook and citations on every answer',
];

export const PREMIUM_FEATURES = [
  `All 30 philosophers — Lao Tzu, Kant, Spinoza, Confucius, Diogenes and more`,
  'AI reader tools: ask about any passage, or have it explained simply',
  'No daily limits on chats, mentor sessions, debates and symposiums',
  `Start with a ${PRICES.trialDays}-day free trial`,
];

export const COMPARE: [string, string, string][] = [
  ['Library & offline reading', 'All books', 'All books'],
  ['Philosophers', '10', 'All 30'],
  ['Chat messages', '10 a day', 'Unlimited'],
  ['AI book explanations', '5 a day', 'Unlimited'],
  ['Socratic Mentor', '1 a day', 'Unlimited'],
  ['Debates', '1 a day', 'Unlimited'],
  ['Symposiums', '1 a day', 'Unlimited'],
  ['Sources & citations', 'Yes', 'Yes'],
  ['Daily passage & Notebook', 'Yes', 'Yes'],
];

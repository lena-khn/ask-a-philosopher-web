// Business model decided 2026-11-27 (see project notes). Limits are planned; the owner has not switched them on yet.
export const PRICES = { monthly: 4.99, yearly: 29.99, trialDays: 7, currency: 'USD' } as const;

export const FREE_FEATURES = [
  'Every book in the library, free to read — offline too',
  '10 philosophers: Socrates, Plato, Aristotle, Marcus Aurelius, Seneca, Epictetus, Nietzsche, Buddha, Ibn Sina and Alexander',
  '10 chat messages a day',
  '5 AI book explanations a day',
  '1 Socratic Mentor session and 1 Symposium debate a day',
  'Daily passage, Notebook and citations on every answer',
];

export const PREMIUM_FEATURES = [
  `All 30 philosophers — Lao Tzu, Kant, Spinoza, Confucius, Diogenes and more`,
  'AI reader tools: ask about any passage, or have it explained simply',
  'Much higher daily limits for chats, mentor sessions and debates',
  'Long-term memory: philosophers remember your earlier conversations',
  `Start with a ${PRICES.trialDays}-day free trial`,
];

export const COMPARE: [string, string, string][] = [
  ['Library & offline reading', 'All books', 'All books'],
  ['Philosophers', '10', 'All 30'],
  ['Chat messages', '10 a day', 'Higher limit'],
  ['AI book explanations', '5 a day', 'Higher limit'],
  ['Socratic Mentor', '1 a day', 'Higher limit'],
  ['Symposium debates', '1 a day', 'Higher limit'],
  ['Sources & citations', 'Yes', 'Yes'],
  ['Daily passage & Notebook', 'Yes', 'Yes'],
  ['Long-term memory', '—', 'Yes'],
];

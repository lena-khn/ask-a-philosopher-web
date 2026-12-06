// Written for the website, from persona-specs.md. Rule 4 (historical accuracy): "about" and "method" are our
// descriptions; "example" is a style sample WE wrote — it is always shown labelled as not a quotation.

export type Profile = {
  /** Painting from /public/art shown on the profile page; empty = ornament + portrait. */
  art?: string;
  artCredit?: string;
  about: string;
  method?: string;
  example?: string;
};

export const PROFILES: Record<string, Profile> = {
  socrates: {
    art: 'death-of-socrates',
    artCredit: 'Jacques-Louis David, The Death of Socrates, 1787',
    about: 'Athens, c. 470–399 BC. He wrote nothing; we know him through Plato and Xenophon. Condemned for impiety and “corrupting the young”, he drank the hemlock calmly.',
    method: 'He asks you to define your key word — happiness, success, love — tests it with examples until it breaks, and asks again. He rarely gives the answer: you find the contradiction yourself.',
    example: 'You say you want to be successful. Tell me, friend: is a successful thief successful? No? Then success isn’t simply getting what you want. So what is it?',
  },
  plato: {
    art: 'school-of-athens',
    artCredit: 'Raphael, The School of Athens, 1509–11',
    about: 'Athens, c. 428–348 BC. Pupil of Socrates, founder of the Academy and teacher of Aristotle. Almost everything he wrote is a dialogue.',
    method: 'An image first, then the argument: “Let me tell you a story, and then we will test it.”',
    example: 'Imagine prisoners who have only ever seen shadows on a wall. Now look at the bright screen in your hand. Are you sure you are looking at the things themselves?',
  },
  aristotle: {
    art: 'rembrandt-aristotle',
    artCredit: 'Rembrandt, Aristotle with a Bust of Homer, 1653',
    about: 'Born in Stagira in 384 BC, died in Chalcis in 322 BC. Student of Plato, tutor of Alexander, and founder of logic, biology and ethics as fields of study.',
    method: 'He finds the two extremes of your problem, looks for the mean between them in your particular case, and turns it into a habit you can practise.',
    example: 'You say you are either a pushover or harsh with your team. Then neither is the virtue — those are the two extremes. Where, between them, would a fair-minded person stand in this case?',
  },
  alexander: {
    art: 'issus',
    artCredit: 'Albrecht Altdorfer, The Battle of Alexander at Issus, 1529',
    about: 'Macedon, 356–323 BC. King at 20, taught by Aristotle; his conquests reached from Greece to Egypt and the Indus before he died in Babylon at 32. Not a philosopher — a mindset.',
    method: 'He treats your problem like a campaign: find the decisive point, move first, and lead from the front.',
    example: 'You have been circling this decision for three months. Name the one thing that, if you won it, makes the rest fall — and go there first.',
  },
  epictetus: {
    art: 'storm',
    artCredit: 'Rembrandt, The Storm on the Sea of Galilee, 1633',
    about: 'c. AD 50–135. Born a slave in Hierapolis, later freed; he taught in Rome until philosophers were banished, then ran a school at Nicopolis. He lived very simply.',
    method: 'Sort the problem into what is up to you and what is not — then the drill: “What will you do the next time this happens?”',
    example: 'Your colleague took the credit? Is his tongue in your power? No. Is your work in your power? Yes. Then why are you guarding his tongue and neglecting your work?',
  },
  'marcus-aurelius': {
    art: 'lastwords',
    artCredit: 'Eugène Delacroix, Last Words of the Emperor Marcus Aurelius, 1844 (detail)',
    about: 'Roman emperor AD 161–180. Much of his reign was spent on the Danube frontier and through a plague. His Meditations were private notes “to himself”.',
    method: 'He reframes the problem as a judgement, sets it against the shortness of life, and brings you back to the duty in front of you now.',
    example: 'You woke dreading the meeting. So did I, many mornings, in a tent by the Danube. Say to yourself: today I will meet difficult people. Then go and do the work in front of you.',
  },
  seneca: {
    art: 'meditation',
    artCredit: 'Rembrandt, Philosopher in Meditation, 1632',
    about: 'Lucius Annaeus Seneca, born in Córdoba c. 4 BC, died AD 65. Stoic, playwright, statesman and adviser to Nero — and honest about the gap between his ideals and his life.',
    method: 'He diagnoses the passion, prescribes a small daily exercise, shares his own failings, and ends on a line you remember.',
    example: 'You tell me you have no time. My friend, you have plenty — you are only spending it as if it were someone else’s. Show me one hour of today that was truly yours.',
  },
  nietzsche: {
    art: 'wanderer',
    artCredit: 'Caspar David Friedrich, Wanderer above the Sea of Fog, c. 1818',
    about: 'German philosopher, 1844–1900. A professor at Basel at 24, he left through illness and lived as a wanderer in Sils Maria, Nice, Genoa and Turin until his collapse in 1889.',
    method: 'He questions your values — “whose voice is that?” — turns suffering into material for growth, and sets the test of eternal recurrence.',
    example: 'You want everyone to approve of your choice. And if they all approved — would it still be your choice? Or would you have simply joined a larger herd?',
  },
  buddha: {
    art: 'moon',
    artCredit: 'Caspar David Friedrich, Two Men Contemplating the Moon, c. 1825–30',
    about: 'Siddhartha Gautama, born in Lumbini in present-day Nepal; scholars usually place him in the 5th century BC. He awakened at Bodh Gaya and taught for about 45 years. His teachings were passed down orally.',
    method: 'He looks at the craving beneath the problem, offers a small practice — the breath, noticing the thought — and invites you to test it rather than believe it.',
    example: 'You have told me this story of what he did to you many times now, friend. Each time you tell it, who suffers again?',
  },
  'ibn-sina': {
    art: 'melencolia',
    artCredit: 'Albrecht Dürer, Melencolia I, 1514',
    about: 'Abu Ali al-Husayn ibn Sina, 980–1037, born near Bukhara. Physician and philosopher; his Canon of Medicine was taught in Europe for centuries.',
    method: 'Clarify the concepts, build the argument step by step, and test it with a thought experiment.',
    example: 'Imagine yourself created in an instant, floating in the air, unable to see or touch anything — not even your own limbs. Would you still know that you exist?',
  },
  'lao-tzu': {
    art: 'fankuan',
    artCredit: 'Fan Kuan, Travelers among Mountains and Streams, c. 1000',
    about: 'By tradition a keeper of archives at the Zhou court in the 6th century BC, and author of the Tao Te Ching — 81 short chapters. Whether he lived at all is debated.',
    method: 'He loosens your grip: shows where you are forcing, and points to the natural way.',
    example: 'You push the river and wonder why you are tired. Water does not argue with the stone. It goes around — and in time, the stone is gone.',
  },
  confucius: { art: 'fankuan', artCredit: 'Fan Kuan, Travelers among Mountains and Streams, c. 1000', about: 'Kong Qiu, 551–479 BC, a teacher from the state of Lu. His sayings, collected by his students as the Analects, shaped Chinese ethics and government for two thousand years.' },
  diogenes: { art: 'diogenes', artCredit: 'Jean-Léon Gérôme, Diogenes, 1860', about: 'c. 412–323 BC. The Cynic who lived in a large jar in Athens, owned almost nothing, and mocked every convention — including Alexander’s.' },
  epicurus: { art: 'primavera', artCredit: 'Sandro Botticelli, Primavera, c. 1480', about: '341–270 BC. He taught in a garden in Athens that pleasure — understood as calm, friendship and freedom from fear — is the goal of a good life.' },
  kant: { art: 'starry', artCredit: 'Vincent van Gogh, The Starry Night, 1889', about: '1724–1804. He never left Königsberg, yet changed how we think about knowledge, freedom and duty. He wrote of being filled with awe by two things: the starry sky and the moral law within.' },
  schopenhauer: { art: 'isle', artCredit: 'Arnold Böcklin, Isle of the Dead, 1880', about: '1788–1860. The great pessimist: life is driven by a blind will that brings suffering, and art and compassion are the ways out.' },
  descartes: { art: 'geographer', artCredit: 'Johannes Vermeer, The Geographer, c. 1669', about: '1596–1650. He doubted everything he could, found the one thing he could not — that he, the doubter, was thinking — and rebuilt knowledge from there.' },
  kierkegaard: { art: 'monk', artCredit: 'Caspar David Friedrich, The Monk by the Sea, c. 1810', about: '1813–1855. Danish thinker of anxiety, faith and choice, who wrote under many pen names so readers would have to decide for themselves.' },
  'al-ghazali': { art: 'abbey', artCredit: 'Caspar David Friedrich, The Abbey in the Oakwood, 1809–10', about: '1058–1111. A celebrated scholar in Baghdad who left his post in a crisis of doubt, searched for certainty, and found it in Sufi practice.' },
  'ibn-rushd': { art: 'mosaic', artCredit: 'Plato’s Academy, Roman mosaic from Pompeii, 1st century BC', about: 'Averroes, 1126–1198, of Córdoba. Judge, physician and the great commentator on Aristotle, who argued that reason and faith do not conflict.' },
  machiavelli: { art: 'sanromano', artCredit: 'Paolo Uccello, The Battle of San Romano, c. 1438', about: '1469–1527. Florentine diplomat who, out of office, wrote The Prince — power described as it is, not as it should be.' },
  musashi: { art: 'fankuan', artCredit: 'Fan Kuan, Travelers among Mountains and Streams, c. 1000', about: 'c. 1584–1645. Undefeated Japanese swordsman and painter who, near the end of his life, wrote The Book of Five Rings on strategy.' },
  spinoza: { art: 'astronomer', artCredit: 'Johannes Vermeer, The Astronomer, c. 1668', about: '1632–1677. Lens grinder of Amsterdam and The Hague, expelled from his community, who wrote an Ethics in the form of geometry.' },
  locke: { art: 'goodgov', artCredit: 'Ambrogio Lorenzetti, Allegory of Good Government, 1338–39 (detail)', about: '1632–1704. The mind starts as a blank slate; government rests on consent and must protect life, liberty and property.' },
  camus: { art: 'icarus', artCredit: 'Attributed to Pieter Bruegel the Elder, Landscape with the Fall of Icarus', about: '1913–1960. Novelist and essayist of the absurd: life has no given meaning, and we can still live it fully.' },
  bacon: { art: 'airpump', artCredit: 'Joseph Wright of Derby, An Experiment on a Bird in the Air Pump, 1768', about: '1561–1626. Statesman and essayist who argued that knowledge must be tested by experiment, not taken on authority.' },
  napoleon: { art: 'alps', artCredit: 'Jacques-Louis David, Napoleon Crossing the Alps, 1801', about: '1769–1821. General and emperor of the French. Like Alexander, a mindset rather than a philosophy: speed, decision and knowing your ground.' },
  emerson: { art: 'kindred', artCredit: 'Asher Durand, Kindred Spirits, 1849', about: '1803–1882. American essayist and leader of Transcendentalism. His essay Self-Reliance asks you to trust your own mind.' },
  jung: { art: 'nightmare', artCredit: 'Henry Fuseli, The Nightmare, 1781', about: '1875–1961. Swiss psychiatrist who explored the unconscious, dreams, archetypes and the “shadow” we hide from ourselves.' },
  wollstonecraft: { art: 'icebergs', artCredit: 'Frederic Edwin Church, The Icebergs, 1861', about: '1759–1797. Writer and philosopher whose Vindication of the Rights of Woman argued that women are rational beings who deserve the same education.' },
};

export const RELATIONS = [
  {
    id: 'love',
    label: 'My Love',
    emoji: '💕',
    icon: 'heart',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
  },
  {
    id: 'bestfriend',
    label: 'Best Friend',
    emoji: '🤝',
    icon: 'star',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
  },
  {
    id: 'friend',
    label: 'Friend',
    emoji: '😊',
    icon: 'smile',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  },
  {
    id: 'brother',
    label: 'Brother',
    emoji: '👦',
    icon: 'user',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  },
  {
    id: 'sister',
    label: 'Sister',
    emoji: '👧',
    icon: 'user',
    color: '#f472b6',
    gradient: 'linear-gradient(135deg, #f472b6, #ec4899)',
  },
  {
    id: 'parents',
    label: 'Parents',
    emoji: '👨‍👩‍👧',
    icon: 'home',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
  },
  {
    id: 'family',
    label: 'Family',
    emoji: '👪',
    icon: 'users',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
  },
  {
    id: 'colleague',
    label: 'Colleague',
    emoji: '💼',
    icon: 'briefcase',
    color: '#64748b',
    gradient: 'linear-gradient(135deg, #64748b, #475569)',
  },
];

export const DEFAULT_MESSAGES = {
  love: [
    "Every moment with you is a treasure. As we step into this new year, I want you to know that my love for you grows stronger each day. Here's to more beautiful memories together!",
    "You are my heart, my soul, my everything. May this new year bring us closer and fill our journey with endless love and happiness.",
    "With you by my side, every day feels like a celebration. Cheers to another year of love, laughter, and making dreams come true together!",
  ],
  bestfriend: [
    "To my ride-or-die, my partner in crime, my bestie! Another year of crazy adventures, late-night talks, and unforgettable memories awaits us. Let's make it legendary!",
    "You're not just my best friend, you're my family. Thank you for always being there. Here's to another year of friendship goals!",
    "Cheers to the one who knows all my secrets and loves me anyway! May this year bring us even more reasons to laugh until we cry!",
  ],
  friend: [
    "True friends are rare gems, and I'm lucky to have you! Wishing you a year filled with joy, success, and all the happiness you deserve.",
    "Here's to another year of amazing friendship! May your days be bright and your heart be light. Happy New Year, dear friend!",
    "Friends like you make life beautiful. Wishing you 365 days of pure happiness and countless blessings in the new year!",
  ],
  brother: [
    "To my amazing brother - you've always been my hero and my biggest supporter. May this new year bring you success in everything you do!",
    "Growing up with you has been an adventure! Here's to more fights, more laughs, and more memories. Love you, bro! Happy New Year!",
    "Brothers are the best kind of friends. Wishing you a year filled with achievements, happiness, and all your dreams coming true!",
  ],
  sister: [
    "To my beautiful sister - you're my confidant, my shopping buddy, and my forever friend. May this year shower you with love and blessings!",
    "Sisters are like stars - you don't always see them, but you know they're always there. Wishing you a sparkling new year, sis!",
    "Having you as my sister is the greatest gift. Here's to another year of sisterly love, secrets shared, and memories made!",
  ],
  parents: [
    "Dear Mom and Dad, your love and sacrifices have shaped who I am today. Wishing you a peaceful, healthy, and joy-filled new year!",
    "To the world's best parents - may this year bring you as much happiness as you've given me throughout my life. I love you!",
    "Your unconditional love is my greatest blessing. May this new year bring you good health, happiness, and all the love you deserve!",
  ],
  family: [
    "Family is where life begins and love never ends. Wishing our beautiful family a year full of togetherness, laughter, and blessings!",
    "To my wonderful family - you are my strength and my happiness. May this new year bring us closer and fill our home with joy!",
    "Home is wherever I'm with you. Wishing our family a prosperous, healthy, and love-filled new year ahead!",
  ],
  colleague: [
    "Working with you has been a pleasure! Wishing you a successful new year filled with achievements and new opportunities!",
    "Here's to another year of great teamwork and success! May your career soar to new heights. Happy New Year!",
    "To a wonderful colleague and friend - may this year bring you professional growth and personal happiness!",
  ],
};

export const GREETING_TEMPLATES = {
  love: {
    salutation: "My Dearest",
    closing: "Forever Yours",
    theme: "romantic",
  },
  bestfriend: {
    salutation: "Hey Bestie",
    closing: "Your BFF",
    theme: "fun",
  },
  friend: {
    salutation: "Dear Friend",
    closing: "Your Friend",
    theme: "warm",
  },
  brother: {
    salutation: "Dear Bro",
    closing: "Your Loving Sibling",
    theme: "playful",
  },
  sister: {
    salutation: "Dearest Sis",
    closing: "Your Loving Sibling",
    theme: "sweet",
  },
  parents: {
    salutation: "Dear Mom & Dad",
    closing: "With Love",
    theme: "respectful",
  },
  family: {
    salutation: "Dear Family",
    closing: "With Love",
    theme: "warm",
  },
  colleague: {
    salutation: "Dear",
    closing: "Best Wishes",
    theme: "professional",
  },
};

export const getRelationById = (id) => {
  return RELATIONS.find((r) => r.id === id) || RELATIONS[2]; // Default to 'friend'
};

export const getRandomMessage = (relationId) => {
  const messages = DEFAULT_MESSAGES[relationId] || DEFAULT_MESSAGES.friend;
  return messages[Math.floor(Math.random() * messages.length)];
};

export const getGreetingTemplate = (relationId) => {
  return GREETING_TEMPLATES[relationId] || GREETING_TEMPLATES.friend;
};

export type Quote = {
  id: number;
  text: string;
  author: string;
  category: string;
};

export const quotes: Quote[] = [
  // Life & perspective
  {
    id: 1,
    category: "Life & perspective",
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
  {
    id: 2,
    category: "Life & perspective",
    text: "In three words I can sum up everything I've learned about life: it goes on.",
    author: "Robert Frost",
  },
  {
    id: 3,
    category: "Life & perspective",
    text: "The unexamined life is not worth living.",
    author: "Socrates",
  },
  {
    id: 4,
    category: "Life & perspective",
    text: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
  },
  {
    id: 5,
    category: "Life & perspective",
    text: "Life is really simple, but we insist on making it complicated.",
    author: "Confucius",
  },
  {
    id: 6,
    category: "Life & perspective",
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde",
  },
  {
    id: 7,
    category: "Life & perspective",
    text: "Life shrinks or expands in proportion to one's courage.",
    author: "Anaïs Nin",
  },
  {
    id: 8,
    category: "Life & perspective",
    text: "The purpose of our lives is to be happy.",
    author: "Dalai Lama",
  },
  {
    id: 9,
    category: "Life & perspective",
    text: "You only live once, but if you do it right, once is enough.",
    author: "Mae West",
  },
  {
    id: 10,
    category: "Life & perspective",
    text: "Life isn't about finding yourself. Life is about creating yourself.",
    author: "George Bernard Shaw",
  },

  // Experience & learning
  {
    id: 11,
    category: "Experience & learning",
    text: "Experience is simply the name we give our mistakes.",
    author: "Oscar Wilde",
  },
  {
    id: 12,
    category: "Experience & learning",
    text: "The only source of knowledge is experience.",
    author: "Albert Einstein",
  },
  {
    id: 13,
    category: "Experience & learning",
    text: "Experience is not what happens to you; it is what you do with what happens to you.",
    author: "Aldous Huxley",
  },
  {
    id: 14,
    category: "Experience & learning",
    text: "We do not learn from experience... we learn from reflecting on experience.",
    author: "John Dewey",
  },
  {
    id: 15,
    category: "Experience & learning",
    text: "Good judgment comes from experience, and a lot of that comes from bad judgment.",
    author: "Will Rogers",
  },
  {
    id: 16,
    category: "Experience & learning",
    text: "Everything that irritates us about others can lead us to an understanding of ourselves.",
    author: "Carl Jung",
  },
  {
    id: 17,
    category: "Experience & learning",
    text: "A mind that is stretched by a new experience can never go back to its old dimensions.",
    author: "Oliver Wendell Holmes Jr.",
  },
  {
    id: 18,
    category: "Experience & learning",
    text: "Information is not knowledge. The only source of knowledge is experience. You need experience to gain wisdom.",
    author: "Albert Einstein",
  },
  {
    id: 19,
    category: "Experience & learning",
    text: "I never lose. I either win or learn.",
    author: "Nelson Mandela",
  },
  {
    id: 20,
    category: "Experience & learning",
    text: "Wisdom is the reward you get for a lifetime of listening when you'd have preferred to talk.",
    author: "Doug Larson",
  },

  // Struggle & resilience
  {
    id: 21,
    category: "Struggle & resilience",
    text: "Out of difficulties grow miracles.",
    author: "Jean de La Bruyère",
  },
  {
    id: 22,
    category: "Struggle & resilience",
    text: "Strength does not come from physical capacity. It comes from an indomitable will.",
    author: "Mahatma Gandhi",
  },
  {
    id: 23,
    category: "Struggle & resilience",
    text: "The gem cannot be polished without friction, nor man perfected without trials.",
    author: "Chinese Proverb",
  },
  {
    id: 24,
    category: "Struggle & resilience",
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    id: 25,
    category: "Struggle & resilience",
    text: "Hardships often prepare ordinary people for an extraordinary destiny.",
    author: "C.S. Lewis",
  },
  {
    id: 26,
    category: "Struggle & resilience",
    text: "Fall seven times, stand up eight.",
    author: "Japanese Proverb",
  },
  {
    id: 27,
    category: "Struggle & resilience",
    text: "Where there is no struggle, there is no strength.",
    author: "Oprah Winfrey",
  },
  {
    id: 28,
    category: "Struggle & resilience",
    text: "Rock bottom became the solid foundation on which I rebuilt my life.",
    author: "J.K. Rowling",
  },
  {
    id: 29,
    category: "Struggle & resilience",
    text: "Smooth seas do not make skillful sailors.",
    author: "African Proverb",
  },
  {
    id: 30,
    category: "Struggle & resilience",
    text: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
  },

  // Hard work & discipline
  {
    id: 31,
    category: "Hard work & discipline",
    text: "There is no substitute for hard work.",
    author: "Thomas Edison",
  },
  {
    id: 32,
    category: "Hard work & discipline",
    text: "Genius is one percent inspiration and ninety-nine percent perspiration.",
    author: "Thomas Edison",
  },
  {
    id: 33,
    category: "Hard work & discipline",
    text: "I'm a greater believer in luck, and I find the harder I work the more I have of it.",
    author: "Thomas Jefferson",
  },
  {
    id: 34,
    category: "Hard work & discipline",
    text: "Opportunities are usually disguised as hard work, so most people don't recognize them.",
    author: "Ann Landers",
  },
  {
    id: 35,
    category: "Hard work & discipline",
    text: "Discipline is the bridge between goals and accomplishment.",
    author: "Jim Rohn",
  },
  {
    id: 36,
    category: "Hard work & discipline",
    text: "The only place where success comes before work is in the dictionary.",
    author: "Vidal Sassoon",
  },
  {
    id: 37,
    category: "Hard work & discipline",
    text: "Dreams don't work unless you do.",
    author: "John C. Maxwell",
  },
  {
    id: 38,
    category: "Hard work & discipline",
    text: "Without hustle, talent will only carry you so far.",
    author: "Gary Vaynerchuk",
  },
  {
    id: 39,
    category: "Hard work & discipline",
    text: "Don't wish it were easier. Wish you were better.",
    author: "Jim Rohn",
  },
  {
    id: 40,
    category: "Hard work & discipline",
    text: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.",
    author: "Stephen King",
  },

  // Success & achievement
  {
    id: 41,
    category: "Success & achievement",
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    id: 42,
    category: "Success & achievement",
    text: "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau",
  },
  {
    id: 43,
    category: "Success & achievement",
    text: "Try not to become a man of success. Rather become a man of value.",
    author: "Albert Einstein",
  },
  {
    id: 44,
    category: "Success & achievement",
    text: "Success is stumbling from failure to failure with no loss of enthusiasm.",
    author: "Winston Churchill",
  },
  {
    id: 45,
    category: "Success & achievement",
    text: "The secret of success is to do the common thing uncommonly well.",
    author: "John D. Rockefeller Jr.",
  },
  {
    id: 46,
    category: "Success & achievement",
    text: "Success is walking from failure to failure with no loss of enthusiasm.",
    author: "Abraham Lincoln",
  },
  {
    id: 47,
    category: "Success & achievement",
    text: "The road to success and the road to failure are almost exactly the same.",
    author: "Colin R. Davis",
  },
  {
    id: 48,
    category: "Success & achievement",
    text: "Success is getting what you want, happiness is wanting what you get.",
    author: "W.P. Kinsella",
  },
  {
    id: 49,
    category: "Success & achievement",
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison",
  },
  {
    id: 50,
    category: "Success & achievement",
    text: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
  },
];

const BAG_KEY = "shuvronil:quote-bag:v1";

type Bag = {
  queue: number[];
  last: number | null;
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function readBag(): Bag | null {
  try {
    const raw = window.localStorage.getItem(BAG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Bag>;
    if (!Array.isArray(parsed.queue)) return null;
    const queue = parsed.queue.filter(
      (id): id is number =>
        typeof id === "number" && quotes.some((quote) => quote.id === id),
    );
    return {
      queue,
      last: typeof parsed.last === "number" ? parsed.last : null,
    };
  } catch {
    return null;
  }
}

function writeBag(bag: Bag) {
  try {
    window.localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  } catch {
    // Private mode or a full quota: fall back to the in-memory bag.
  }
}

/**
 * Shuffle-bag picker: every quote is used once before the bag is refilled, so
 * consecutive reloads never repeat a quote (until all 50 have been seen).
 */
export function nextQuote(): Quote {
  const ids = quotes.map((quote) => quote.id);
  const bag = readBag() ?? { queue: shuffle(ids), last: null };

  if (bag.queue.length === 0) {
    bag.queue = shuffle(ids);
    if (bag.queue.length > 1 && bag.queue[0] === bag.last) {
      const lastIndex = bag.queue.length - 1;
      [bag.queue[0], bag.queue[lastIndex]] = [
        bag.queue[lastIndex],
        bag.queue[0],
      ];
    }
  }

  const id = bag.queue.shift() ?? ids[0];
  writeBag({ queue: bag.queue, last: id });

  return quotes.find((quote) => quote.id === id) ?? quotes[0];
}

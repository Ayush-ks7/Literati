export interface RendezvousRead {
  title: string;
  author: string;
  type?: "Book" | "Poem";
  language?: "Hindi" | "English" | "Marathi" | "Telugu";
}

export interface RendezvousSession {
  number: number;
  date: string;
  time: string;
  venue: string;
  chronicler?: string;
  convenor?: string;
  coConvenor?: string;
  photographer?: string;
  reads: RendezvousRead[];
  highlights?: string[];
  recommendations?: RendezvousRead[];
  recommendationsNote?: string;
  featured?: boolean;
}

export const rendezvousSessions: RendezvousSession[] = [
  {
    number: 4,
    date: "2 August 2025",
    time: "10:00 AM – 11:30 AM",
    venue: "Pi Chai, NIT Raipur",
    chronicler: "Tripti Patel",
    convenor: "Sayee Bhakare",
    recommendationsNote: "No additional recommendations were listed in the session report.",
    reads: [
      { title: "The Book Thief", author: "Markus Zusak" },
      { title: "Days at the Morisaki Bookshop", author: "Satoshi Yagisawa" },
      { title: "यार पापा", author: "Divy Prakash Dubey", language: "Hindi" },
      { title: "Omniscient Reader's Viewpoint", author: "Sing Shong" },
      { title: "Build, Don't Talk", author: "Raj Shamani" },
      { title: "Heart Lamp", author: "Banu Mushtaq" },
      {
        title: "The Tragedy of Great Power Politics",
        author: "John J. Mearsheimer",
      },
      {
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
      },
      { title: "The Bell Jar", author: "Sylvia Plath" },
    ],
  },
  {
    number: 5,
    date: "11 October 2025",
    time: "10:00 AM – 11:30 AM",
    venue: "Pi Chai, NIT Raipur",
    convenor: "Madamshetty Eshwar",
    coConvenor: "Sayee Bhakare",
    reads: [
      { title: "The Newsroom Mafia", author: "Oswald Pereira" },
      { title: "The Impossible Question", author: "Jiddu Krishnamurti" },
      { title: "Meditations", author: "Marcus Aurelius" },
      { title: "An Introduction", author: "Kamala Das", type: "Poem" },
      {
        title: "Sonnet 116",
        author: "William Shakespeare",
        type: "Poem",
      },
    ],
    highlights: [
      "Geetanjali",
      "Mechanical behaviour of concrete reinforced with waste tire steel fibres",
    ],
  },
  {
    number: 6,
    date: "8 November 2025",
    time: "10:00 AM – 11:30 AM",
    venue: "Pi Chai, NIT Raipur",
    chronicler: "Sayee Bhakare",
    convenor: "Sayee Bhakare",
    reads: [
      { title: "अक्टूबर जंक्शन", author: "दिव्य प्रकाश दुबे", language: "Hindi" },
      { title: "The Silent Patient", author: "Alex Michaelides" },
      { title: "Atomic Habits", author: "James Clear" },
      { title: "The Kite Runner", author: "Khaled Hosseini" },
      { title: "Sit and Sew", author: "Alice Dunbar Nelson", type: "Poem" },
      { title: "ताई मी कलेक्टर व्हयनू", author: "राजेश पाटील", language: "Marathi" },
    ],
    highlights: ["Feminism in books and movies"],
  },
  {
    number: 10,
    date: "28 March 2026",
    time: "10:00 AM – 11:30 AM",
    venue: "Pi Chai, NIT Raipur",
    chronicler: "Vijwal S V",
    convenor: "Ashhad Sir",
    coConvenor: "Anuj Chandra Jha",
    photographer: "Vidhi Khilaj",
    featured: true,
    recommendationsNote: "No additional recommendations were listed in the session report.",
    reads: [
      { title: "Percy Jackson", author: "Rick Riordan" },
      { title: "राग दरबारी", author: "श्रीलाल शुक्ल", language: "Hindi" },
      {
        title: "The Ones Who Walked Away from Omelas",
        author: "Ursula K. Le Guin",
      },
      { title: "The Vegetarian", author: "Han Kang" },
      { title: "The Dream of a Ridiculous Man", author: "Fyodor Dostoevsky" },
      { title: "The Secret History", author: "Donna Tartt" },
      { title: "Norwegian Wood", author: "Haruki Murakami" },
      { title: "Looking for Alaska", author: "John Green" },
      { title: "Almond", author: "Won Pyeong Sohn" },
      { title: "Raavan", author: "Amish Tripathi" },
      { title: "Siddhartha", author: "Hermann Hesse" },
      { title: "As Long as the Lemon Tree Grows", author: "Zoulfa Katouh" },
    ],
  },
];

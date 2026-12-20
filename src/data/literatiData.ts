export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  orientation?: 'landscape' | 'portrait';
  contain?: boolean;
}

export interface OnlineInitiative {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  cadence?: string;
  highlights?: string[];
  source: string;
  images: GalleryImage[];
}

export interface BookEntry {
  sno: number;
  title: string;
  author: string;
  presentedBy: string;
  remarks: string;
}

export interface ReadersSession {
  id: string;
  title: string;
  date: string;
  time?: string;
  venue?: string;
  convenor?: string;
  coConvenor?: string;
  chronicler?: string;
  photographer?: string;
  summary: string;
  attendanceNote?: string;
  booksTable?: BookEntry[];
  itemsList?: { category: string; items: string[] }[];
  recommendations?: string[];
  notes?: string[];
  images: GalleryImage[];
  source: string;
}

export interface EventEdition {
  label: string;
  date: string;
  time?: string;
  venue?: string;
  theme?: string;
  collaboration?: string;
  participation?: string;
  attendees?: string;
  summary: string;
  sections?: { title: string; content: string }[];
  bullets?: string[];
  winners?: { position: string; name: string; detail?: string }[];
  winnersNote?: string;
  studentImpact?: string;
  societalImpact?: string;
  images: GalleryImage[];
  source: string;
}

export interface MiniEventItem {
  id: string;
  title: string;
  dataUnavailable?: boolean;
  dataUnavailableNote?: string;
  editions: EventEdition[];
}

export interface MunCommittee {
  name: string;
  fullName: string;
  agenda: string;
  chairs?: string;
}

export interface MarathonStation {
  number: string;
  title: string;
  description: string;
  maxPoints?: string;
}

export interface LitfestItem {
  id: string;
  title: string;
  subtitle?: string;
  editions: (EventEdition & {
    editionKey: 'litfest2' | 'litfest1';
    editionBadge: string;
    committees?: MunCommittee[];
    stations?: MarathonStation[];
  })[];
}

export interface TeamMember {
  name: string;
  role: string;
  context: string;
  group: 'faculty' | 'dignitary' | 'coordinator' | 'mun' | 'guest';
}

export interface HallOfFameEntry {
  id: string;
  event: string;
  edition: string;
  date: string;
  note?: string;
  winners: { position: string; rankClass: string; name: string; detail?: string }[];
  source: string;
}

export const CLUB_INFO = {
  name: 'Literati',
  tagline: 'The Official Literary Committee of NIT Raipur',
  institute: 'National Institute of Technology Raipur',
  reportYears: '2025–2026 & 2026–2027',
  missionLead:
    'Literati serves as a vibrant platform for students to explore and cultivate their literary flair through a wide array of creative, intellectual, and cultural engagements. Rooted in the spirit of expression and critical thought, the committee envisions building a campus culture that values the power of words spoken or written and encourages a literary temperament.',
  missionSecondary:
    'In today’s competitive job environment, strong communication skills, analytical thinking, ethical clarity, and cultural literacy are no longer optional but are essential. Our engagements blend reading, writing, dialogue, design, and community work in ways that directly align with holistic student development.',
  signatureQuote:
    'To sharpen communication skills, foster a diplomatic culture, and provide holistic grooming—whether in placement interviews, team discussions, leadership roles, or simply navigating life with empathy and clarity.',
  sourceReports: [
    {
      file: 'Literati Report 2025-26.docx',
      label: 'Annual Report | April 2025 to April 2026',
      covers:
        'Online Presence (including Deshaj & Campus Chronicles), Readers’ Rendezvous Sessions 4–6 & 10, Book Donation Drive, Author Interaction, Izmirli Review, Painting, Essay Writing, Spell Bee 2.0, Design-O-Mania 2.0, LITFEST 2026 (“Jungle Karma”), and Shilpi 9th Edition.',
    },
    {
      file: 'LITFEST 2.0 REPORT.docx',
      label: 'Annual Report | March 2026 to April 2027',
      covers:
        'Online Presence, Readers’ Rendezvous Session 10 & LitFest Special Edition, Spell Bee 3.0, Essay Writing (2026), LITFEST 2.0 (“Blue Pulse” — 29 Oct to 2 Nov 2026), NITRRMUN 2.0, Abyssal Tribunal, Literary Marathon, and Shilpi 10th Edition (“Jungle Karma”).',
    },
  ],
};

export const ONLINE_PRESENCE: OnlineInitiative[] = [
  {
    id: 'deshaj',
    title: 'Deshaj',
    subtitle: 'Celebrating India’s Regional Literature',
    description:
      'The "Deshaj" series by Literati celebrates regional literature by highlighting authors, poets, and linguistic traditions across India, capturing language in its most authentic, lived form. Editions like Himachal Pradesh and Bihar blend poetic narrative with cultural insights, showcasing dialects, traditions, and literary contributions. This is the first-ever initiative by Literati, started this year, to promote diverse literature from all corners and states of India.',
    highlights: ['Regional editions including Himachal Pradesh and Bihar', 'First-ever initiative of its kind by Literati'],
    source: 'Literati Report 2025-26',
    images: [
      {
        src: '/images/deshaj-1.png',
        alt: 'Deshaj regional literature series graphic 1',
        caption: 'Deshaj — Celebrating regional authors, poets, and dialects across India',
        orientation: 'portrait',
        contain: true,
      },
      {
        src: '/images/deshaj-2.jpg',
        alt: 'Deshaj regional literature series graphic 2',
        caption: 'Deshaj — Edition feature from Literati Report 2025-26',
        orientation: 'portrait',
        contain: true,
      },
    ],
  },
  {
    id: 'weekly-vital-reads',
    title: 'Weekly Vital Reads',
    subtitle: 'WVR — Sunday Book Reviews',
    description:
      'The "Weekly Vital Read" (WVR) is a Sunday feature by Literati that offers brief and insightful book reviews on Instagram. It highlights key themes and provides quick recommendations, helping readers discover quality reads while maintaining regular literary engagement.',
    cadence: 'Every Sunday on Instagram',
    source: 'Both Reports',
    images: [
      {
        src: '/images/wvr-1.png',
        alt: 'Weekly Vital Read Instagram book review feature',
        caption: 'Weekly Vital Read (WVR) — Sunday feature on Instagram',
        orientation: 'portrait',
        contain: true,
      },
      {
        src: '/images/wvr-2.png',
        alt: 'Weekly Vital Read feature from LITFEST 2.0 report',
        caption: 'Weekly Vital Read (WVR) — 2026–27 Report Edition',
        orientation: 'portrait',
        contain: true,
      },
    ],
  },
  {
    id: 'campus-chronicles',
    title: 'Campus Chronicles',
    subtitle: 'NIT Raipur’s First Monthly Digital Newspaper',
    description:
      '"Campus Chronicles" is Literati’s monthly digital newspaper covering key campus events, offering a concise overview of activities. Accessible via QR code, it ensures easy reach while fostering awareness and student engagement. It is the first college monthly newspaper in NITRR, which gained strong audience attention and proved to be a successful initiative for the committee.',
    cadence: 'Monthly Digital Edition (QR Code Access)',
    source: 'Literati Report 2025-26',
    images: [
      {
        src: '/images/campus-chronicles-1.jpg',
        alt: 'Campus Chronicles monthly digital newspaper cover',
        caption: 'Campus Chronicles — First college monthly newspaper at NIT Raipur',
        orientation: 'portrait',
        contain: true,
      },
    ],
  },
  {
    id: 'word-of-the-day',
    title: 'Word of the Day',
    subtitle: 'WOTD — Vocabulary & Etymology',
    description:
      'The "Word of the Day" (WOTD) initiative by Literati enriches vocabulary by presenting a word with its meaning, usage, and etymology. It offers concise yet insightful content that enhances language proficiency and sparks curiosity about word origins.',
    source: 'Both Reports',
    images: [
      {
        src: '/images/wotd-1.png',
        alt: 'Word of the Day vocabulary and etymology post',
        caption: 'Word of the Day (WOTD) — Meaning, usage, and etymology',
        orientation: 'portrait',
        contain: true,
      },
      {
        src: '/images/wotd-2.png',
        alt: 'Word of the Day post from LITFEST 2.0 report',
        caption: 'Word of the Day (WOTD) — 2026–27 Report Edition',
        orientation: 'portrait',
        contain: true,
      },
    ],
  },
  {
    id: 'festival-greetings',
    title: 'Festival Greeting and In-Depth Insight',
    subtitle: 'Cultural, Historical & Social Research Posts',
    description:
      'Literati’s festival posts go beyond greetings by offering well-researched cultural, historical, and social insights. By highlighting lesser-known facts, they educate and engage while promoting cultural awareness and intellectual enrichment.',
    source: 'Both Reports',
    images: [
      {
        src: '/images/festival-1.png',
        alt: 'Festival greeting with cultural and historical insight 1',
        caption: 'Festival Greetings with In-Depth Insight',
        orientation: 'portrait',
        contain: true,
      },
      {
        src: '/images/festival-2.png',
        alt: 'Festival greeting with cultural and historical insight 2',
        caption: 'Festival Greetings — Cultural research edition',
        orientation: 'portrait',
        contain: true,
      },
      {
        src: '/images/festival-3.png',
        alt: 'Festival greeting insight from LITFEST 2.0 report',
        caption: 'Festival Greetings — 2026–27 Report Edition',
        orientation: 'landscape',
        contain: true,
      },
    ],
  },
  {
    id: 'reels-for-engagement',
    title: 'Reels for Engagement',
    subtitle: 'Short-Form Video Storytelling on Instagram',
    description:
      'Literati uses Instagram reels as a dynamic tool to promote LITFEST ’26, featuring teasers, speaker introductions, and behind-the-scenes content. With creative storytelling and concise visuals, these reels boost engagement and audience reach, strengthening the committee’s digital presence.',
    source: 'Both Reports',
    images: [
      {
        src: '/images/reels-1.png',
        alt: 'Literati Instagram reel for LITFEST 26 promotion',
        caption: 'Instagram Reels — Teasers, speaker introductions, and BTS',
        orientation: 'portrait',
        contain: true,
      },
      {
        src: '/images/reels-2.png',
        alt: 'Literati Instagram reel from LITFEST 2.0 report',
        caption: 'Reels for Engagement — 2026–27 Report Edition',
        orientation: 'portrait',
        contain: true,
      },
    ],
  },
];

export const EXTRA_ONLINE_INITIATIVE: OnlineInitiative = {
  id: 'thursday-stories',
  title: 'Thursday Stories',
  subtitle: 'Weekly Instagram Micro-Fiction Series',
  description:
    '"Thursday Stories" by Literati, NIT Raipur, is a weekly Instagram series featuring short creative pieces like micro-fiction and reflections. It provides students with a platform to share ideas and engage in storytelling regularly.',
  cadence: 'Weekly on Thursdays',
  source: 'Literati Report 2025-26',
  images: [],
};

export const READERS_RENDEZVOUS_OVERVIEW = {
  title: 'Readers’ Rendezvous',
  description:
    'Readers’ Rendezvous is an initiative of Literati – the Literary Committee of NIT Raipur, created to cultivate a culture of reading and articulating thoughts. Meetings are organised once a month, usually on the 2nd Saturday on campus at Pi Chai. Students across semesters and branches discuss poems, articles, or novels over a cup of chai—ranging from young adult to true crime—with linguistic diversity encouraged across Hindi, English, Marathi, and Telugu.',
  coverImages: [
    {
      src: '/images/rr-cover-2.jpg',
      alt: 'Readers Rendezvous group gathering on campus',
      caption: 'Readers’ Rendezvous — Monthly reading circle at NIT Raipur',
    },
    {
      src: '/images/rr-special-1.jpg',
      alt: 'Readers Rendezvous LitFest Special Edition gathering',
      caption: 'Readers’ Rendezvous — LitFest Special Edition (25 readers)',
      orientation: 'portrait' as const,
    },
  ],
};

export const READERS_SESSIONS: ReadersSession[] = [
  {
    id: 'rr-special',
    title: 'LitFest Special Edition',
    date: 'Date unavailable in report',
    summary:
      'The LitFest Special Edition of Readers’ Rendezvous witnessed its highest-ever participation, bringing together 25 enthusiastic readers for an engaging exchange of books, ideas, and perspectives. The gathering was further enriched by the participation of three research scholars, whose contributions added depth to the discussions.',
    attendanceNote: '25 readers, including 3 research scholars (Highest-ever participation)',
    recommendations: [
      'Banu Mushtaq — Heart Lamp: Selected Stories',
      'Munshi Premchand — Kafan & Sadgati',
      'Rick Riordan — Percy Jackson',
      'Shreelal Shukla — Raag Darbaari',
      'Ursula K. Le Guin — The Ones Who Walked Away from Omelas',
      'Han Kang — The Vegetarian',
      'Donna Tartt — The Secret History',
      'Haruki Murakami — Norwegian Wood',
      'Haruki Murakami — Kafka on the Shore',
      'John Green — Looking for Alaska',
      'Won-pyung Sohn — Almond',
      'Amish Tripathi — Raavan',
      'Jordan Peele — Out There Screaming',
      'Thomas Hardy — Tess of the d’Urbervilles',
      'Khaled Hosseini — And the Mountains Echoed',
      'Arundhati Roy — The Ministry of Utmost Happiness',
      'Colleen Hoover — November 9',
      'Ana Huang — Twisted (series)',
      'Philip Pullman — The Firework-Maker’s Daughter',
      'Emily Brontë — Wuthering Heights',
      'Fyodor Dostoevsky — The Dream of a Ridiculous Man',
      'Leo Tolstoy — The Death of Ivan Ilyich',
      'Franz Kafka — The Trial',
      'Oscar Wilde — The Picture of Dorian Gray',
      'Albert Camus — The Myth of Sisyphus',
      'Albert Camus — The Outsider',
      'Albert Camus — The Plague',
      'Albert Camus — The Fall',
      'William Shakespeare — Julius Caesar',
      'Sylvia Plath — Tulips (poem)',
      'F. Scott Fitzgerald — The Great Gatsby',
      'Rainer Maria Rilke — Letters to a Young Poet',
    ],
    images: [
      {
        src: '/images/rr-special-1.jpg',
        alt: 'Readers Rendezvous LitFest Special Edition photo 1',
        caption: 'Readers’ Rendezvous — LitFest Special Edition',
        orientation: 'portrait',
      },
      {
        src: '/images/rr-special-2.jpg',
        alt: 'Readers Rendezvous LitFest Special Edition photo 2',
        caption: 'Readers’ Rendezvous — LitFest Special Edition discussion',
        orientation: 'portrait',
      },
    ],
    source: 'LITFEST 2.0 REPORT',
  },
  {
    id: 'rr-10',
    title: 'Session 10',
    date: '28th March 2026',
    time: '10:00 AM – 11:30 AM',
    venue: 'Pi Chai, NIT Raipur',
    convenor: 'Ashhad',
    coConvenor: 'Anuj Chandra Jha',
    chronicler: 'Vijwal S V',
    photographer: 'Vidhi Khilaj',
    summary:
      'Marked the last Readers’ Rendezvous of the semester, and the one with the most participation up to that date.',
    booksTable: [
      { sno: 1, title: 'Percy Jackson', author: 'Rick Riordan', presentedBy: 'Vishvesh, 2nd sem', remarks: 'Fantasy genre, themes of light and dark' },
      { sno: 2, title: 'राग दरबारी', author: 'श्रीलाल शुक्ल', presentedBy: 'Mridul, 4th sem', remarks: 'Satire' },
      { sno: 3, title: 'The Ones Who Walked Away from Omelas', author: 'Ursula K. Le Guin', presentedBy: 'Vijwal, 2nd sem', remarks: 'Philosophy of utopia' },
      { sno: 4, title: 'The Vegetarian', author: 'Han Kang', presentedBy: 'Dev, 2nd sem', remarks: 'Very immersive writing' },
      { sno: 5, title: 'The Dream of a Ridiculous Man', author: 'Fyodor Dostoevsky', presentedBy: 'Anuj, 2nd sem', remarks: 'Corruption of innocence in utopia' },
      { sno: 6, title: 'The Secret History', author: 'Donna Tartt', presentedBy: 'Sanya, 2nd sem', remarks: 'Thriller' },
      { sno: 7, title: 'Norwegian Wood', author: 'Haruki Murakami', presentedBy: 'Anupurbha, 2nd sem', remarks: 'Open-ended story, vivid imagery' },
      { sno: 8, title: 'Looking for Alaska', author: 'John Green', presentedBy: 'Vidhi, 2nd sem', remarks: 'Writing focuses on very small details' },
      { sno: 9, title: 'Almond', author: 'Won Pyeong Sohn', presentedBy: 'Harshal, 2nd sem', remarks: 'Dullness in a life without feelings' },
      { sno: 10, title: 'Raavan', author: 'Amish Tripathi', presentedBy: 'Jagriti, 2nd sem', remarks: 'Mythological retelling' },
      { sno: 11, title: 'Siddhartha', author: 'Hermann Hesse', presentedBy: 'Abhinay, 6th sem', remarks: 'Spiritual, enlightenment through attachment' },
      { sno: 12, title: 'As Long as the Lemon Tree Grows', author: 'Zoulfa Katouh', presentedBy: 'Ashhad, 6th sem', remarks: 'Love story in a war background; conflict of nation vs love' },
    ],
    recommendations: [
      'Tess of the d’Urbervilles — Thomas Hardy',
      'And the Mountains Echoed — Khaled Hosseini',
      'The Ministry of Utmost Happiness — Arundhati Roy',
      'November 9 — Colleen Hoover',
      'Twisted (series) — Ana Huang',
      'The Firework-Maker’s Daughter — Philip Pullman',
      'Wuthering Heights — Emily Brontë',
      'Julius Caesar — Shakespeare',
      'Tulips — Sylvia Plath',
      'Izmirli — Firat Sunel',
      'Trial — Franz Kafka',
      'The Death of Ivan Ilyich — Leo Tolstoy',
      'The Picture of Dorian Gray — Oscar Wilde',
      'The Myth of Sisyphus — Camus',
    ],
    images: [],
    source: 'Both Reports',
  },
  {
    id: 'rr-6',
    title: 'Session 6',
    date: '8th November 2025',
    time: '10:00 AM – 11:30 AM',
    venue: 'Pi Chai, NIT Raipur',
    convenor: 'Sayee Bhakare',
    chronicler: 'Sayee Bhakare',
    summary:
      'Marked the last Readers’ Rendezvous of the semester, featuring books and poems across English, Hindi, and Marathi, followed by a passionate discussion on feminism and its reflection in books and movies.',
    booksTable: [
      { sno: 1, title: 'अक्टूबर जंक्शन', author: 'दिव्य प्रकाश दुबे', presentedBy: 'Mridul Sahu, 3rd sem', remarks: 'Romance, thought-provoking' },
      { sno: 2, title: 'The Silent Patient', author: 'Alex Michaelides', presentedBy: 'Vaibhavi, 3rd sem', remarks: 'Psychological thriller' },
      { sno: 3, title: 'Atomic Habits', author: 'James Clear', presentedBy: 'Anish, 3rd sem', remarks: 'Self-help' },
      { sno: 4, title: 'The Kite Runner', author: 'Khaled Hosseini', presentedBy: 'Ashhad, 5th sem', remarks: 'Tragic, heart-wrenching' },
      { sno: 5, title: 'Sit and Sew (poem)', author: 'Alice Dunbar Nelson', presentedBy: 'Sayee, 3rd sem', remarks: 'Frustration with domesticity, horrors of world war' },
      { sno: 6, title: 'ताई मी कलेक्टर व्हयनू', author: 'राजेश पाटील', presentedBy: 'Pranav Patil, 3rd sem', remarks: 'Heart-warming, inspiring' },
    ],
    notes: [
      'Planned addition: Inclusion of Technical Articles & research papers from students across branches.',
      'Planned addition: Interpretation and Discussion of poems/passages exploring figures of speech and themes.',
    ],
    images: [
      { src: '/images/rr-s6-1.jpeg', alt: 'Readers Rendezvous Session 6 photo 1', caption: 'Session 6 — 8th November 2025' },
      { src: '/images/rr-s6-2.jpeg', alt: 'Readers Rendezvous Session 6 photo 2', caption: 'Session 6 — Group deliberation at Pi Chai' },
    ],
    source: 'Literati Report 2025-26',
  },
  {
    id: 'rr-5',
    title: 'Session 5',
    date: '11th October 2025',
    time: '10:00 AM – 11:30 AM',
    venue: 'Pi Chai, NIT Raipur',
    convenor: 'Madamshetty Eshwar',
    coConvenor: 'Sayee Bhakare',
    attendanceNote: '9 students attended',
    summary:
      'The second Readers’ Rendezvous of the semester, covering crime thrillers, philosophy, stoicism, poetry, Geetanjali, and a technical paper on waste tire steel fiber reinforced concrete.',
    itemsList: [
      {
        category: 'Books Discussed',
        items: [
          'Anish (3rd sem) — The Newsroom Mafia by Oswald Pereira (crime thriller on politics, corruption, media)',
          'Eshwar (5th sem) — The Impossible Question by Jiddu Krishnamurti (deep inquiry into the observing mind)',
          'Atulya (3rd sem) — Meditations by Marcus Aurelius (mastering oneself through reason, humility, and acceptance)',
        ],
      },
      {
        category: 'Poems Discussed',
        items: [
          'Sayee (3rd sem) — An Introduction by Kamala Das (self-expression and identity)',
          'Ashhad (5th sem) — Sonnet 116 by William Shakespeare (enduring, unchanging love)',
        ],
      },
      {
        category: 'Other Discussions',
        items: [
          'Explanation of the 90th chapter of Geetanjali by Madamshetty Eshwar.',
          'Technical article: "Evaluation of the Mechanical Behavior of Concrete Reinforced with Waste Tire Steel Fibers (WTSF)".',
        ],
      },
    ],
    images: [
      { src: '/images/rr-s5-1.png', alt: 'Readers Rendezvous Session 5 photo 1', caption: 'Session 5 — 11th October 2025' },
      { src: '/images/rr-s5-2.png', alt: 'Readers Rendezvous Session 5 photo 2', caption: 'Session 5 — Discussion at Pi Chai' },
    ],
    source: 'Literati Report 2025-26',
  },
  {
    id: 'rr-4',
    title: 'Session 4',
    date: '2nd August 2025',
    time: '10:00 AM – 11:30 AM',
    venue: 'Pi Chai, NIT Raipur',
    convenor: 'Sayee Bhakare',
    chronicler: 'Tripti Patel',
    summary:
      'Marked the first Readers’ Rendezvous of the semester, where participants shared fresh perspectives on newly explored reads across genres and languages.',
    booksTable: [
      { sno: 1, title: 'The Book Thief', author: 'Markus Zusak', presentedBy: 'Tripti, 3rd sem', remarks: 'Unique narration with Death as the narrator' },
      { sno: 2, title: 'Days at the Morisaki Bookshop', author: 'Satoshi Yagisawa', presentedBy: 'Kritika, 3rd sem', remarks: 'Self-healing and peaceful' },
      { sno: 3, title: 'यार पापा', author: 'Divy Prakash Dubey', presentedBy: 'Amita, 3rd sem', remarks: 'Intricacies of familial relationships; heart-warming' },
      { sno: 4, title: 'Omniscient Reader’s Viewpoint', author: 'Sing Shong', presentedBy: 'Lucky, 3rd sem', remarks: 'Worldbuilding, fantasy, drama' },
      { sno: 5, title: 'Build, Don’t Talk', author: 'Raj Shamani', presentedBy: 'Prajwal, 3rd sem', remarks: 'Business, self-growth' },
      { sno: 6, title: 'Heart Lamp', author: 'Banu Mushtaq', presentedBy: 'Ashhad, 5th sem', remarks: 'Representation of Muslim household; Booker Prize ’25' },
      { sno: 7, title: 'The Tragedy of Great Power Politics', author: 'John J. Mearsheimer', presentedBy: 'Pranav, 3rd sem', remarks: 'Geopolitics, Great Depression, tariffs, power tactics' },
      { sno: 8, title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', presentedBy: 'Mridul, 3rd sem', remarks: 'Provocative, knowledgeable' },
      { sno: 9, title: 'The Bell Jar', author: 'Sylvia Plath', presentedBy: 'Sayee, 3rd sem', remarks: 'Semi-autobiography; mental health, identity, liberation' },
    ],
    recommendations: [
      'Angarey — Jannat ki Basharat (short story)',
      'Lihaaf — Ismat Chughtai',
      'Khol Do, Thanda Gosht, Bu — Manto',
      'The Ministry of Utmost Happiness — Arundhati Roy',
      'The God of Small Things — Arundhati Roy',
      'The Kite Runner — Khaled Hosseini',
      'A Thousand Splendid Suns — Khaled Hosseini',
      'War and Peace — Leo Tolstoy',
      'Crime and Punishment — Fyodor Dostoevsky',
      'The Handmaid’s Tale — Margaret Atwood',
      'Wuthering Heights — Emily Brontë',
      'Norwegian Wood — Haruki Murakami',
    ],
    images: [
      { src: '/images/rr-s4-1.jpeg', alt: 'Readers Rendezvous Session 4 photo 1', caption: 'Session 4 — 2nd August 2025' },
      { src: '/images/rr-s4-2.jpeg', alt: 'Readers Rendezvous Session 4 photo 2', caption: 'Session 4 — Pi Chai, NIT Raipur' },
    ],
    source: 'Literati Report 2025-26',
  },
];

export const MINI_EVENTS: MiniEventItem[] = [
  {
    id: 'book-donation-drive',
    title: 'Book Donation Drive',
    editions: [
      {
        label: '2025 Edition',
        date: '16th–19th April 2025',
        collaboration: 'Swell Community, Amazon Books, and National Book Trust',
        summary:
          'Organized in collaboration with Amazon Books and the National Book Trust, this initiative collected and donated books for under-resourced schools and public libraries.',
        studentImpact:
          'Instilled leadership and organizational skills while fostering community responsibility.',
        societalImpact:
          'Strengthened the culture of giving and educational equity through literature.',
        images: [
          { src: '/images/book-donation-1.png', alt: 'Book Donation Drive poster or photo 1', caption: 'Book Donation Drive — April 2025' },
          { src: '/images/book-donation-2.png', alt: 'Book Donation Drive photo 2', caption: 'Collaboration with Swell Community, Amazon Books & NBT' },
          { src: '/images/book-donation-3.jpg', alt: 'Book Donation Drive photo 3', caption: 'Book collection initiative', orientation: 'portrait', contain: true },
          { src: '/images/book-donation-4.jpg', alt: 'Book Donation Drive photo 4', caption: 'Book donation highlight', orientation: 'portrait', contain: true },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'author-interaction',
    title: 'Author Interaction',
    editions: [
      {
        label: 'With Dr. Anshul Gupta',
        date: '17th May 2025',
        collaboration: 'Swell Community',
        summary:
          'A thought-provoking interview session with Dr. Anshul Gupta, whose work centers on corporate spirituality. The session explored how literary and spiritual insights can influence leadership and decision-making in professional spaces.',
        studentImpact:
          'Offered a fresh, interdisciplinary perspective connecting literature with entrepreneurship, ethics, and innovation.',
        images: [
          { src: '/images/author-interaction-1.png', alt: 'Author Interaction with Dr. Anshul Gupta graphic', caption: 'Author Interaction — Dr. Anshul Gupta (17 May 2025)', contain: true },
          { src: '/images/author-interaction-2.png', alt: 'Author Interaction live session screenshot', caption: 'Session exploring corporate spirituality & leadership' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'swell-podcast',
    title: 'Swell Podcast',
    dataUnavailable: true,
    dataUnavailableNote:
      'Neither "Literati Report 2025-26.docx" nor "LITFEST 2.0 REPORT.docx" contains details for a Swell Podcast. The reports only mention Swell Community collaborations (Book Donation Drive, Author Interaction, and Izmirli Pre-Launch Critical Review).',
    editions: [],
  },
  {
    id: 'essay-writing',
    title: 'Essay Writing',
    editions: [
      {
        label: 'Vigilance Awareness (2026)',
        date: '27th October 2026',
        time: '11:00 AM – 12:00 Noon',
        venue: 'IT Classroom 1, NIT Raipur',
        theme: 'Probity for Prosperity',
        attendees: 'Faculty In-Charge Dr. Chetna Sharma Rajput; Coordinators, Executives, Volunteers & Participants',
        summary:
          'Held as part of the nationwide observance of Vigilance Awareness Week, aligned with the Central Vigilance Commission’s directive to promote values of integrity, transparency, and accountability within academic institutions. Pens and paper were provided as participation tokens, a token of appreciation was presented by Head Coordinator Eshwar to Dr. Vijay Babu, and refreshments were distributed.',
        images: [
          { src: '/images/essay-vigilance-2026-1.jpg', alt: 'Vigilance Awareness Essay Writing 2026 photo 1', caption: 'Vigilance Awareness — 27th Oct 2026', orientation: 'portrait', contain: true },
          { src: '/images/essay-vigilance-2026-2.jpg', alt: 'Vigilance Awareness Essay Writing 2026 photo 2', caption: 'Probity for Prosperity — IT Classroom 1', orientation: 'portrait', contain: true },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        label: 'Swachhta Se Samriddhi (2026)',
        date: '30th September 2026',
        time: '4:00 PM – 5:00 PM',
        venue: 'IT Classroom 1, NIT Raipur',
        theme: 'Swachhta Se Samriddhi',
        attendees: 'Faculty In-Charge Dr. Y. Vijay Babu; Coordinators, Executives, Volunteers & Participants',
        summary:
          'Encouraged students to express their thoughts on the importance of cleanliness and its role in building a healthier, more sustainable, and prosperous society—covering responsible waste management, environmental conservation, and individual contributions towards a cleaner India.',
        images: [
          { src: '/images/essay-swachhta-2026.png', alt: 'Swachhta Se Samriddhi Essay Writing 2026', caption: 'Swachhta Se Samriddhi — 30th Sep 2026', contain: true },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        label: 'Vigilance Awareness (2025)',
        date: '29th October 2025',
        time: '4:00 PM – 5:00 PM',
        venue: 'IT Classroom 1, NIT Raipur',
        theme: 'Vigilance Awareness – Our Shared Responsibility',
        attendees: 'Dr. Sanjay Kumar, Dr. Y. Vijay Babu, Dr. Chetna Sharma Rajput, Dr. Sudhakar Pandey, Dr. Tirath Prasad Sahu, Dr. Anil Manjhi',
        summary:
          'Held as part of Vigilance Awareness Week. Writing ran from 4:00 PM to 5:10 PM (extended to 5:20 PM for a few). A consolation prize was presented to Ayushi Tiwari by Dr. Vijay Babu, and Head Coordinator Ayush presented a token of appreciation to Dr. Vijay Babu.',
        winners: [{ position: 'Consolation Prize', name: 'Ayushi Tiwari' }],
        images: [
          { src: '/images/essay-vigilance-2025-1.jpeg', alt: 'Vigilance Awareness Essay Writing 2025 photo 1', caption: 'Vigilance Awareness — 29th Oct 2025' },
          { src: '/images/essay-vigilance-2025-2.jpeg', alt: 'Vigilance Awareness Essay Writing 2025 photo 2', caption: 'Participants & faculty at IT Classroom 1' },
        ],
        source: 'Literati Report 2025-26',
      },
      {
        label: 'Swachhta hi Seva (2025)',
        date: '22nd September 2025',
        time: '11:30 AM – 1:30 PM',
        venue: 'IT Classroom 1, NIT Raipur',
        theme: 'Swachhta hi Seva',
        attendees: 'Dr. Sanjay Kumar, Dr. Y. Vijay Babu, Dr. Chetna Sharma Rajput, Dr. Sudhakar Pandey, Dr. Tirath Prasad Sahu, Dr. Anil Manjhi',
        summary:
          'Essay writing commenced at 12:00 PM and concluded at 1:10 PM (extended to 1:15 PM). Dr. Tirath Prasad Sahu delivered an inspiring address. Awards and certificates for the Independence Day Painting Competition winners were also presented by Dr. Sudhakar Pandey.',
        images: [
          { src: '/images/essay-swachhta-2025-1.jpeg', alt: 'Swachhta hi Seva Essay Writing 2025 photo 1', caption: 'Swachhta hi Seva — 22nd Sep 2025' },
          { src: '/images/essay-swachhta-2025-2.jpeg', alt: 'Swachhta hi Seva Essay Writing 2025 photo 2', caption: 'Faculty felicitation & award distribution' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'painting-competition',
    title: 'Painting Competition',
    editions: [
      {
        label: 'Independence Day Edition',
        date: '14th August 2025',
        time: '4:30 PM – 6:00 PM',
        venue: 'IT Classroom 1, NIT Raipur',
        theme: 'Har Ghar Tiranga, Har Ghar Swacchata',
        participation: '33 participants',
        attendees: 'Dr. Sanjay Kumar (PIC), Dr. Y. Vijay Babu, Dr. Chetna Sharma Rajput, Coordinators, Executives & Participants',
        summary:
          'Participants were provided with painting equipment and sheets of paper as participation tokens. Painting began at 4:45 PM and halted at 5:40 PM (with an extension until 5:45 PM). First, second, and third place awards and certificates were later presented during the Swachhta hi Seva event on 22 September 2025.',
        winnersNote: 'Winner names: Data unavailable in report.',
        images: [
          { src: '/images/painting-1.jpeg', alt: 'Painting Competition Har Ghar Tiranga 2025', caption: 'Painting Competition — 14th August 2025 (33 participants)' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'spell-bee',
    title: 'Spell Bee',
    editions: [
      {
        label: 'Spell Bee 3.0',
        date: '28th September 2026 (note: body text prints 2025)',
        time: '3:00 PM – 7:00 PM',
        venue: 'Hira Hall, NIT Raipur',
        attendees: 'Dr. N. V. Ramana Rao (Director), Dr. Samir Bajpai (Head, CDC), Dr. Manoj Chopkar (DSW), Dr. Y. Vijay Babu, Dr. Chetna Sharma, Dr. Sanjay Kumar; Chief Guest: Dr. Anchal Rekhani',
        summary:
          'Conducted across three rounds: pen-and-paper MCQ with a surprise emoji decoding round (followed by an interactive session by Dr. Anchal Rekhani on homesickness, mental well-being, and adapting to institute culture), rapid-fire & dictated spell-writing with an audience round, and the classic oral stage finale.',
        sections: [
          { title: 'Round 1', content: 'Pen-and-paper MCQ round plus a surprise emoji-based word-decoding section, followed by Chief Guest Dr. Anchal Rekhani’s speaker session on homesickness and well-being.' },
          { title: 'Round 2', content: 'Mix of rapid-fire questioning, traditional dictated spell-writing, and an audience round on literature, vocabulary, and general knowledge.' },
          { title: 'Round 3', content: 'Classic oral Spell Bee finale on stage based solely on pronunciation. Addressed by Director Dr. N. V. Ramana Rao.' },
        ],
        winnersNote: 'Top 3 and audience prizes awarded; winner names: Data unavailable in report.',
        studentImpact: 'Strengthened vocabulary and linguistic confidence, sharpening articulation skills crucial for placements and public speaking.',
        societalImpact: 'Encouraged language appreciation and academic competitiveness within a healthy peer environment.',
        images: [
          { src: '/images/spellbee-3-2.jpg', alt: 'Spell Bee 3.0 photo 1', caption: 'Spell Bee 3.0 — Hira Hall, NIT Raipur', orientation: 'portrait', contain: true },
          { src: '/images/spellbee-3-3.jpg', alt: 'Spell Bee 3.0 photo 2', caption: 'Spell Bee 3.0 — Event moments', orientation: 'portrait', contain: true },
          { src: '/images/spellbee-3-1.png', alt: 'Spell Bee 3.0 graphic', caption: 'Spell Bee 3.0 — Report image', contain: true },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        label: 'Spell Bee 2.0',
        date: '6th November 2025',
        time: '2:00 PM – 7:00 PM',
        venue: 'Hira Hall, NIT Raipur',
        attendees: 'Dr. N. V. Ramana Rao (Director), Dr. Manoj Chopkar (DSW), Dr. Y. Vijay Babu, Dr. Chetna Sharma, Dr. Sanjay Kumar; Chief Guest: Dr. Shoeb Khan',
        summary:
          'Featured Round 1 MCQs & surprise emoji decoding, a speaker session by Dr. Shoeb Khan on stress management & mental well-being, Spell Bee Junior for children from junior classes, Round 2 rapid-fire & dictated spellings, an audience round, and the classic oral finale.',
        winnersNote: 'Top 3, audience, and Spell Bee Junior prizes awarded; winner names: Data unavailable in report.',
        studentImpact: 'Strengthened vocabulary and linguistic confidence, sharpening articulation skills crucial for placements and public speaking.',
        societalImpact: 'Encouraged language appreciation and academic competitiveness within a healthy peer environment.',
        images: [
          { src: '/images/spellbee-2-1.png', alt: 'Spell Bee 2.0 photo 1', caption: 'Spell Bee 2.0 — 6th November 2025' },
          { src: '/images/spellbee-2-2.png', alt: 'Spell Bee 2.0 photo 2', caption: 'Round sessions at Hira Hall' },
          { src: '/images/spellbee-2-3.png', alt: 'Spell Bee 2.0 photo 3', caption: 'Audience & speaker engagement' },
          { src: '/images/spellbee-2-4.png', alt: 'Spell Bee 2.0 photo 4', caption: 'Prize distribution' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'design-o-mania',
    title: 'Design-O-Mania',
    editions: [
      {
        label: 'Design-O-Mania 2.0',
        date: '1st–18th January 2026 (Round 1); Round 2 thereafter',
        theme: 'The Jungle Karma (SHILPI 10th Edition Cover)',
        summary:
          'A two-round creative competition aimed at designing the cover page for NIT Raipur’s annual college magazine SHILPI. Round 1 challenged participants to redesign classic book covers, and Round 2 tasked qualifiers with designing the official cover for SHILPI themed "The Jungle Karma".',
        sections: [
          {
            title: 'Round 1 (1st–18th Jan 2026)',
            content:
              'Participants redesigned the cover of a book from a provided list, including popular choices such as Harry Potter and the Chamber of Secrets, The Call of Cthulhu, The Famous Five: Five on a Treasure Island, and The Mysterious Island.',
          },
          {
            title: 'Round 2 (Final Cover Round)',
            content:
              'Qualifiers designed the official cover for SHILPI based on the theme "The Jungle Karma", combining visual creativity with thematic storytelling.',
          },
        ],
        winners: [
          { position: '1st Position', name: 'Harshit Jhariya', detail: 'IT, 4th Sem — Selected as official SHILPI 10th Edition cover' },
          { position: '2nd Position', name: 'Roshan Thakur', detail: 'CHEM, 4th Sem' },
          { position: '3rd Position', name: 'Komma Anushka', detail: 'MME, 2nd Sem' },
        ],
        images: [],
        source: 'Literati Report 2025-26',
      },
    ],
  },
];

export const EXTRA_MINI_EVENT: MiniEventItem = {
  id: 'izmirli-review',
  title: 'Izmirli – Pre-Launch Critical Review',
  editions: [
    {
      label: 'Exclusive Collaboration',
      date: '7th June 2025',
      collaboration: 'Swell Community',
      summary:
        'Before its official market launch, the publishing team entrusted Literati with providing five critical reviews of Izmirli by selected student members—demanding deep literary analysis, contextual understanding, and evaluative critique.',
      studentImpact: 'Developed critical thinking, analytical reasoning, and professional editorial reviewing skills.',
      societalImpact: 'Fostered a culture of responsible reading and strengthened ties with the publishing ecosystem.',
      images: [
        { src: '/images/izmirli-1.jpeg', alt: 'Izmirli pre-launch critical review graphic', caption: 'Izmirli — Pre-Launch Critical Review (7 June 2025)', orientation: 'portrait', contain: true },
      ],
      source: 'Literati Report 2025-26',
    },
  ],
};

export const LITFEST_META = {
  litfest2: {
    title: 'LITFEST 2.0 — Blue Pulse',
    dates: '29th October – 2nd November 2026',
    venue: 'NIT Raipur (Hira Auditorium, Hira Hall, IT Classrooms 1 & 2, PPT Hall, Smart Classrooms)',
    theme: 'Blue Pulse — blending the importance of water with the discipline of thoughtful expression.',
    dignitaries:
      'Dr. N. V. Ramana Rao (Director, Chief Guest), Dr. Samir Bajpai (Head, CDC), Dr. Manoj Chopkar (Dean Student Welfare), Dr. Sanjay Kumar (PIC, Literati), Dr. Y. Vijay Babu & Dr. Chetna Sharma Rajput (Faculty In-Charges).',
    inaugurationImg: {
      src: '/images/litfest2-inauguration.jpg',
      alt: 'LITFEST 2.0 Blue Pulse inauguration ceremony at Hira Auditorium',
      caption: 'LITFEST 2.0 “Blue Pulse” Inauguration — 29th October 2026',
      orientation: 'portrait' as const,
      contain: true,
    },
  },
  litfest1: {
    title: 'LITFEST 2026 — Jungle Karma',
    dates: '4th – 8th February 2026',
    venue: 'NIT Raipur (Hira Auditorium, Hira Hall, IT Classroom, Archi Hall, D2)',
    theme: 'Jungle Karma — blending the untamed creativity of nature with the discipline of thoughtful expression.',
    participation: 'Approximately 200–250 students',
    dignitaries:
      'Dr. N. V. Ramana Rao (Director, Chief Guest), Dr. Shoeb Khan (Consultant Psychiatrist, Guest of Honour), Dr. N. D. Londhe (Registrar), Dr. Samir Bajpai (Head, CDC), Dr. Manoj Chopkar (DSW), Dr. Sanjay Kumar, Dr. Y. Vijay Babu, Dr. Chetna S. Rajput.',
    inaugurationImg: {
      src: '/images/litfest1-inauguration.jpeg',
      alt: 'LITFEST 2026 Jungle Karma inauguration at Hira Auditorium',
      caption: 'LITFEST 2026 “Jungle Karma” Inauguration — 5th February 2026',
    },
  },
};

export const LITFEST_ITEMS: LitfestItem[] = [
  {
    id: 'literary-quiz',
    title: 'Literary Quiz',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: 'LITFEST 2.0 · Blue Pulse',
        label: 'Literary Quiz',
        date: '29th October 2026',
        venue: 'Hira Auditorium',
        participation: 'Approximately 200–250 students',
        summary:
          'Conducted in a pen-and-paper format, the quiz tested analytical thinking, awareness, and quick decision-making under pressure across General Knowledge, Current Affairs, Literature, Sports, and other fields.',
        winnersNote: 'Winner names: Data unavailable in report.',
        studentImpact: 'Strengthened general awareness, analytical reasoning, and competitive aptitude under time constraints.',
        societalImpact: 'Promoted knowledge, culture, intellectual curiosity, and engagement with current affairs.',
        images: [],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        editionKey: 'litfest1',
        editionBadge: 'LITFEST 2026 · Jungle Karma',
        label: 'The Hindu Quiz',
        date: '4th February 2026',
        venue: 'Hira Auditorium',
        collaboration: 'The Hindu Group, Future India Club (FIC), and IPE Hyderabad',
        summary:
          'Marked a milestone as the first edition hosted at NIT Raipur. Conducted in a two-round format (pen-and-paper and buzzer round), testing analytical thinking, awareness, and quick decision-making under pressure.',
        studentImpact: 'Strengthened general awareness, analytical reasoning, and structured thinking.',
        societalImpact: 'Encouraged engagement with current affairs and real-world issues.',
        images: [
          { src: '/images/hindu-quiz-1.jpg', alt: 'The Hindu Quiz at Hira Auditorium', caption: 'The Hindu Quiz — 4th Feb 2026' },
          { src: '/images/hindu-quiz-2.jpg', alt: 'The Hindu Quiz highlight', caption: 'First edition hosted at NIT Raipur', orientation: 'portrait', contain: true },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'story-forge',
    title: 'Story Forge',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: 'LITFEST 2.0 · Blue Pulse',
        label: 'Story Forge',
        date: '30th October 2026',
        time: '11:30 AM – 12:30 PM',
        venue: 'IT Classroom',
        summary:
          'An engaging, timed storytelling competition that challenged participants to transform spontaneous ideas and dynamic prompts into compelling original narratives within a limited timeframe, experimenting across genres, characters, settings, and plotlines.',
        winnersNote: 'Winner names: Data unavailable in report.',
        studentImpact: 'Strengthened creative and critical thinking, narrative structuring, vocabulary, spontaneity, and presentation skills.',
        societalImpact: 'Promoted storytelling as an accessible medium of expression, communication, and cultural exchange.',
        images: [],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        editionKey: 'litfest1',
        editionBadge: 'LITFEST 2026 · Jungle Karma',
        label: 'Story Forge Championship',
        date: '5th February 2026',
        time: '5:00 PM – 7:00 PM',
        venue: 'IT Classroom',
        summary:
          'A timed storytelling competition where participants crafted and presented original stories based on dynamic prompts, testing creativity and adaptability.',
        studentImpact: 'Improved creative thinking, narrative structuring, and linguistic expression.',
        societalImpact: 'Promoted storytelling as a medium of expression and appreciation for creative arts.',
        images: [
          { src: '/images/storyforge1-1.jpeg', alt: 'Story Forge Championship February 2026', caption: 'Story Forge Championship — 5th Feb 2026' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'tube-trolls',
    title: 'Tube Trolls',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: 'LITFEST 2.0 · Blue Pulse',
        label: 'Tube Trolls 6.0 (Parliamentary Debate)',
        date: '30th October 2026',
        venue: 'Hira Hall, NIT Raipur',
        theme: 'Deliberation on Women’s Reservation in India: Nari Shakti Vandan Adhiniyam, Delimitation, and Federal Equity',
        summary:
          'Hosted as a multi-segment showcase anchored by Harsh and Anish, combining an interactive Menti Quiz, Extempore Round (10 finalists selected), and a Parliamentary Debate judged by Dr. Priya Kashyap and Dr. Anu Kumari and moderated by Ashhad Ali.',
        sections: [
          {
            title: 'Round 1: Extempore (2:00 PM – 4:00 PM)',
            content:
              'Participants drew topic slips spanning contemporary social issues, personal reflection, and literature in society. Each got 2 minutes to think and spoke for 1–2 minutes. 10 finalists advanced to Round 2.',
          },
          {
            title: 'Round 2: Parliamentary Debate (11:00 AM – 1:00 PM)',
            content:
              'Judged by Dr. Priya Kashyap and Dr. Anu Kumari, moderated by Ashhad Ali. Focused on 33% women’s reservation, the constitutional framework of the Nari Shakti Vandan Adhiniyam, delimitation, and federal equity.',
          },
        ],
        winners: [
          { position: '1st Position', name: 'Harshvardhan Chandrakar' },
          { position: '2nd Position', name: 'Abhishek Kumar Singh' },
          { position: '3rd Position', name: 'Yash Agrawal' },
        ],
        images: [
          { src: '/images/tubetrolls2-1.png', alt: 'Tube Trolls 6.0 Extempore photo', caption: 'Tube Trolls 6.0 — Extempore Round', orientation: 'portrait', contain: true },
          { src: '/images/tubetrolls2-2.jpg', alt: 'Tube Trolls 6.0 Parliamentary Debate photo', caption: 'Tube Trolls 6.0 — Parliamentary Debate', orientation: 'portrait', contain: true },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        editionKey: 'litfest1',
        editionBadge: 'LITFEST 2026 · Jungle Karma',
        label: 'Tube Trolls Championship',
        date: '4th & 8th February 2026',
        time: '4:30 PM',
        venue: 'Hira Hall',
        summary:
          'A multi-round competition combining general knowledge, current affairs, and public speaking—featuring quiz rounds, extempore speaking, and a parliamentary debate.',
        studentImpact: 'Enhanced public speaking, critical thinking, teamwork, and spontaneous articulation.',
        societalImpact: 'Encouraged civic awareness, informed discussions, and democratic engagement.',
        images: [
          { src: '/images/tubetrolls1-1.jpg', alt: 'Tube Trolls Championship February 2026', caption: 'Tube Trolls Championship — Feb 2026' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'poetry-slam',
    title: 'Poetry Slam',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: 'LITFEST 2.0 · Blue Pulse',
        label: 'Poetry Slam — Voice of Water',
        date: '31st October 2026',
        time: '3:00 PM – 5:00 PM',
        venue: 'Hira Hall, NIT Raipur',
        theme: 'Voice of Water (open themes also permitted)',
        summary:
          'Every piece performed was an original composition in either Hindi or English, giving students a personal and authentic stage for spoken word poetry reflecting the flow, depth, and power symbolizing water.',
        bullets: [
          'Evaluation criteria: Creativity, originality, vocabulary, emotional impact, theme & relevance, structure, flow, rhythm, and overall impression.',
        ],
        winnersNote: 'Winner names: Data unavailable in report.',
        images: [],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        editionKey: 'litfest1',
        editionBadge: 'LITFEST 2026 · Jungle Karma',
        label: 'Poetry Slam',
        date: '7th February 2026',
        venue: 'D2',
        summary:
          'A two-round performance-based competition featuring original poetry and spontaneous poetic face-offs across prepared and improvisational formats.',
        studentImpact: 'Enhanced confidence in self-expression, stage presence, and emotional articulation.',
        societalImpact: 'Provided a platform for voices across languages and themes.',
        images: [
          { src: '/images/poetryslam1-1.jpeg', alt: 'Poetry Slam February 2026', caption: 'Poetry Slam — 7th Feb 2026 at D2', orientation: 'portrait', contain: true },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'literary-marathon',
    title: 'Literary Marathon',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: 'LITFEST 2.0 · Blue Pulse',
        label: 'Literary Marathon',
        date: '2nd November 2026',
        time: '3:30 PM',
        venue: 'PPT Hall, NIT Raipur',
        participation: '36 participants in header (37 stated in prose)',
        summary:
          'Five-station literary challenge carrying a total of 50 points. Participants completed all five stations in the assigned sequence, with ties broken by accuracy and completion time.',
        stations: [
          { number: 'Station 1', title: 'Quote Mapping', description: 'Match literary quotes with their respective authors or books.' },
          { number: 'Station 2', title: 'Quill & Correct', description: 'Correct flawed sentences and identify figures of speech.' },
          { number: 'Station 3', title: 'Word Relay', description: 'Vocabulary challenge using synonyms and antonyms.' },
          { number: 'Station 4', title: 'Title Decoder', description: 'Unscramble scrambled names of books and films.' },
          { number: 'Station 5', title: 'Speed Reading & Recall', description: 'Read a short passage and answer factual questions from memory.' },
        ],
        winnersNote: 'Winner names: Data unavailable in report.',
        images: [
          { src: '/images/marathon2-1.jpg', alt: 'Literary Marathon station 1', caption: 'Literary Marathon — 2nd Nov 2026' },
          { src: '/images/marathon2-2.jpg', alt: 'Literary Marathon station 2', caption: 'PPT Hall stations' },
          { src: '/images/marathon2-3.jpg', alt: 'Literary Marathon participants', caption: 'Participants at work' },
          { src: '/images/marathon2-4.jpg', alt: 'Literary Marathon round', caption: 'Five-station challenge' },
          { src: '/images/marathon2-5.jpg', alt: 'Literary Marathon hall view', caption: 'Score sheet evaluation' },
          { src: '/images/marathon2-6.jpg', alt: 'Literary Marathon conclusion', caption: 'Literary Marathon — Blue Pulse' },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        editionKey: 'litfest1',
        editionBadge: 'LITFEST 2026 · Jungle Karma',
        label: 'The Literary Marathon (Side Quest)',
        date: '4th–8th February 2026',
        venue: 'Various Classrooms',
        summary:
          'Individual 50-point multi-station competition (no external aids permitted). Notably included Chrono-Craft timeline building in the February edition.',
        stations: [
          { number: 'Station 1', title: 'Quote Mapping', description: 'Match quotes to author/book (+1 each, no negative).', maxPoints: '10 pts' },
          { number: 'Station 2', title: 'Chrono-Craft', description: 'Arrange authors/books/events chronologically (-1 per misordered pair).', maxPoints: '15 pts' },
          { number: 'Station 3', title: 'Word Relay', description: 'First 5 valid synonyms or direct associations evaluated.', maxPoints: '5 pts' },
          { number: 'Station 4', title: 'Title Decoder', description: 'Unscramble letters into a complete, correctly spelled book title.', maxPoints: '10 pts' },
          { number: 'Station 5', title: 'Speed Reading & Recall', description: '200–250 word passage with factual recall questions (+2 each).', maxPoints: '10 pts' },
        ],
        images: [
          { src: '/images/litfest1-sidequest-1.jpeg', alt: 'LitFest 2026 Side Quests photo 1', caption: 'Side Quests — Feb 2026' },
          { src: '/images/litfest1-sidequest-2.jpeg', alt: 'LitFest 2026 Side Quests photo 2', caption: 'Participants competing' },
          { src: '/images/litfest1-sidequest-3.jpeg', alt: 'LitFest 2026 Side Quests photo 3', caption: 'Classroom sessions' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'abyssal-tribunal',
    title: 'Abyssal Tribunal',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: 'LITFEST 2.0 · Blue Pulse',
        label: 'Abyssal Tribunal — Trial of Saul Goodman',
        date: '2nd November 2026',
        time: '4:30 PM – 6:00 PM',
        venue: 'PPT Hall – CCC, NIT Raipur',
        attendees: 'Faculty In-Charge: Dr. Chetna Sharma Rajput; Judges: Dr. Premlata Sinha & Dr. Vintee Rawalkar Das',
        summary:
          'An interactive courtroom-style debate competition putting fictional character Saul Goodman (from Better Call Saul) on trial. Teams split into prosecution and defense with a detailed case brief containing background, allegations, relevant events, and eight factual evidences.',
        sections: [
          { title: 'Round 1: Reveal of Character', content: 'Saul Goodman revealed with a case brief & 8 factual evidences; teams had 10–15 minutes to strategize.' },
          { title: 'Round 2: Opening Statements & Rebuttals', content: 'Formal opening statements followed by 30 minutes of courtroom debate, challenges, and rebuttals.' },
          { title: 'Round 3: Closing Arguments & Results', content: 'Two-minute closing statements per side. Scored individually on argument strength, adherence to case file, and speaking skills.' },
        ],
        winners: [
          { position: '1st Position', name: 'Ashhad Ali' },
          { position: '2nd Position', name: 'Ashish' },
          { position: '3rd Position', name: 'Dhawal Shah' },
        ],
        images: [
          { src: '/images/abyssal-1.jpg', alt: 'Abyssal Tribunal courtroom debate at PPT Hall', caption: 'Abyssal Tribunal — Trial of Saul Goodman (2 Nov 2026)' },
          { src: '/images/abyssal-2.jpg', alt: 'Abyssal Tribunal judges and participants', caption: 'Judges Dr. Premlata Sinha & Dr. Vintee Rawalkar Das with finalists' },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
    ],
  },
  {
    id: 'mun',
    title: 'MUN',
    subtitle: 'Model United Nations',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: 'LITFEST 2.0 · Blue Pulse',
        label: 'NIT Raipur MUN 2.0 (NITRRMUN ’26)',
        date: '1st November 2026',
        time: '9:30 AM – 6:30 PM',
        venue: 'Designated Smart Classrooms',
        participation: '110 students across diverse institutes (3+ schools and multiple colleges)',
        summary:
          'The second edition of NIT Raipur’s Model United Nations featured three dynamic committees led by experienced chairs, fostering global diplomacy, negotiation, policy research, and legislative debate.',
        committees: [
          {
            name: 'UNSC',
            fullName: 'United Nations Security Council',
            agenda: 'Military Intervention and Peace Mediation: Challenges to the Maintenance of International Peace and Security.',
            chairs: 'President: Ashhad Ali · Co-President: Aparna',
          },
          {
            name: 'UNHRC',
            fullName: 'United Nations Human Rights Council',
            agenda: 'The Protection of Civil Rights in the Context of Peaceful Protests.',
            chairs: 'President: Devesh Mishra · Vice President: Ashutosh Singh',
          },
          {
            name: 'AIPPM',
            fullName: 'All-India Political Parties Meet',
            agenda: 'Deliberation on Democratic Governance in India: National Security, Public Order, Institutional Accountability, and Civil Liberties.',
            chairs: 'Speaker: Shlok Jha · Deputy Speaker: Kritarth Karambelakar',
          },
        ],
        winnersNote: 'Award / Best Delegate names: Data unavailable in report.',
        studentImpact: 'Developed diplomatic skills, negotiation techniques, policy understanding, public speaking, and structured argumentation.',
        societalImpact: 'Participation from 3+ schools and multiple colleges, enabling inter-institutional networking and civic engagement.',
        images: [
          { src: '/images/mun2-1.jpg', alt: 'NITRRMUN 2.0 session photo 1', caption: 'NITRRMUN 2.0 — 1st November 2026', orientation: 'portrait', contain: true },
          { src: '/images/mun2-2.jpg', alt: 'NITRRMUN 2.0 session photo 2', caption: 'Committee deliberations across smart classrooms', orientation: 'portrait', contain: true },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        editionKey: 'litfest1',
        editionBadge: 'LITFEST 2026 · Jungle Karma',
        label: 'Model United Nations (1st Edition)',
        date: '6th February 2026',
        time: '9:30 AM – 6:30 PM',
        venue: 'Architecture Department, NIT Raipur',
        participation: 'At least 3 schools and several colleges',
        summary:
          'A premier platform for diplomacy and structured debate across moderated/unmoderated caucuses and resolution drafting.',
        committees: [
          {
            name: 'UNHRC',
            fullName: 'United Nations Human Rights Council',
            agenda: 'Racial, religious, and ethnic discrimination with emphasis on minority rights.',
          },
          {
            name: 'Lok Sabha',
            fullName: 'Lok Sabha Simulation',
            agenda: 'Countering terrorism and legislative measures related to anti-state activities.',
          },
        ],
        images: [
          { src: '/images/mun1-1.jpg', alt: 'MUN February 2026 photo 1', caption: 'MUN — 6th Feb 2026, Architecture Dept.' },
          { src: '/images/mun1-2.jpg', alt: 'MUN February 2026 photo 2', caption: 'Delegates in committee session' },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
  {
    id: 'shilpi',
    title: 'SHILPI',
    subtitle: 'Annual College Magazine of NIT Raipur',
    editions: [
      {
        editionKey: 'litfest2',
        editionBadge: '10th Edition · 2026',
        label: 'Shilpi — The Jungle Karma',
        date: '2026 (10th Edition)',
        theme: 'Jungle Karma',
        summary:
          'Shilpi is NIT Raipur’s annual college magazine and Literati’s most signature editorial undertaking. The 10th edition brings together literature, art, photography, and research around wildlife, biodiversity, and environmental conservation. The official cover was designed by Harshit Jhariya (IT, 4th Sem), selected via Design-O-Mania 2.0.',
        bullets: [
          'Endangered Species Spotlight: Habitats, diets, ecological significance, threats, and conservation efforts.',
          'National Parks & Wildlife Sanctuaries: Insights into India’s protected areas and ecosystems.',
          'Stories & Creative Writing: Original stories, poems, essays, and reflections on forests and wildlife.',
          'Multilingual Literature: Contributions in Hindi and regional languages celebrating diverse traditions.',
          'Art & Illustration: Creative artworks depicting wildlife and biodiversity.',
          'Wildlife Photography: Visual storytelling capturing animal behaviour and natural habitats.',
          'Films & Series Recommendations: Curated documentaries, movies, and series on ecological themes.',
          'Conservation Perspectives: Articles on habitat destruction, climate change, and sustainable practices.',
        ],
        studentImpact: 'Built editorial and publishing skills relevant to journalism, content creation, and digital storytelling.',
        societalImpact: 'Promoted literary diversity, scientific temper, and global engagement beyond campus.',
        images: [
          { src: '/images/shilpi-10.png', alt: 'Shilpi 10th Edition cover themed Jungle Karma by Harshit Jhariya', caption: 'Shilpi 10th Edition (2026) — Cover by Harshit Jhariya (IT, 4th Sem)', orientation: 'portrait', contain: true },
        ],
        source: 'LITFEST 2.0 REPORT',
      },
      {
        editionKey: 'litfest1',
        editionBadge: '9th Edition · 2025',
        label: 'Shilpi — Chronicles of Cosmos',
        date: '2025 (9th Edition)',
        theme: 'Chronicles of Cosmos',
        summary:
          'The 9th edition wove together celestial storytelling rooted in space, time, and wonder—notably extending its literary inclusiveness to a global scale by featuring international write-ups from Singapore.',
        bullets: [
          'Character Sketches of historical and modern figures who shaped humanity’s cosmic curiosity.',
          'Timeline of Major Astronomical Events and ISRO’s milestones celebrating India’s space journey.',
          'Theme-specific articles on sci-fi, space exploration, philosophy, and cosmic metaphors.',
          'Movie, series, and sitcom recommendations with deep thematic or astronomical resonance.',
          'Curated Spotify Track Recommendations showcasing lyrical storytelling through music.',
          'International write-ups from Singapore enriching cultural diversity.',
        ],
        images: [
          { src: '/images/shilpi-9.jpeg', alt: 'Shilpi 9th Edition cover themed Chronicles of Cosmos', caption: 'Shilpi 9th Edition (2025) — Chronicles of Cosmos', orientation: 'portrait', contain: true },
        ],
        source: 'Literati Report 2025-26',
      },
    ],
  },
];

export const LITFEST_ARCHIVE_EXTRAS = [
  {
    title: 'Finale Event: Air Crash (8th Feb 2026)',
    description:
      'Grand finale of LITFEST 2026 at Hira Hall (3:00–6:00 PM) where participants assumed fictional or real-life characters and argued why they deserved survival in a crisis scenario.',
    image: { src: '/images/aircrash1-1.jpeg', alt: 'Air Crash finale event at Hira Hall', caption: 'Air Crash Finale — 8th Feb 2026' },
  },
  {
    title: 'Side Quests: Debate & Essay Writing (Feb 2026)',
    description:
      'Two-round Parliamentary + Turncoat Debate format, plus the Essay Writing competition on "the inner voice of the jungle" with 34 attendees.',
    image: { src: '/images/litfest1-sidequest-1.jpeg', alt: 'Side Quests debate and essay event', caption: 'Side Quests — LITFEST 2026' },
  },
  {
    title: 'Fun Quests (4th–8th Feb 2026)',
    description:
      'Held at Archi Hall intermittently throughout LITFEST 2026—featuring Jenga, Chess, Scrabble, Dumb Charades, and Snake & Ladders.',
    image: { src: '/images/litfest1-funquest-1.jpeg', alt: 'Fun Quests games at Archi Hall', caption: 'Fun Quests — Archi Hall' },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  // Faculty
  {
    name: 'Dr. Sanjay Kumar',
    role: 'Professor In-Charge, Literati',
    context: 'Referenced across Literati Report 2025-26 & LITFEST 2.0 Report',
    group: 'faculty',
  },
  {
    name: 'Dr. Y. Vijay Babu',
    role: 'Faculty In-Charge, Literati',
    context: 'Referenced across Literati Report 2025-26 & LITFEST 2.0 Report',
    group: 'faculty',
  },
  {
    name: 'Dr. Chetna Sharma Rajput',
    role: 'Faculty In-Charge, Literati',
    context: 'Referenced across Literati Report 2025-26 & LITFEST 2.0 Report',
    group: 'faculty',
  },
  // Named Student Coordinators & Event Leads
  {
    name: 'Ayush',
    role: 'Head Coordinator',
    context: 'Named in Essay Writing: Vigilance Awareness (29 Oct 2025)',
    group: 'coordinator',
  },
  {
    name: 'Madamshetty Eshwar',
    role: 'Head Coordinator & Convenor',
    context: 'Essay Writing: Vigilance Awareness (2026) · Readers’ Rendezvous Session 5',
    group: 'coordinator',
  },
  {
    name: 'Ashhad Ali',
    role: 'Convenor · UNSC President · Moderator',
    context: 'Readers’ Rendezvous Session 10 · NITRRMUN 2.0 · Tube Trolls 6.0',
    group: 'coordinator',
  },
  {
    name: 'Sayee Bhakare',
    role: 'Convenor & Chronicler',
    context: 'Readers’ Rendezvous Sessions 4, 5 (Co-Convenor) & 6',
    group: 'coordinator',
  },
  {
    name: 'Anuj Chandra Jha',
    role: 'Co-Convenor',
    context: 'Readers’ Rendezvous Session 10 (28 Mar 2026)',
    group: 'coordinator',
  },
  {
    name: 'Tripti Patel',
    role: 'Chronicler',
    context: 'Readers’ Rendezvous Session 4 (2 Aug 2025)',
    group: 'coordinator',
  },
  {
    name: 'Vijwal S V',
    role: 'Chronicler',
    context: 'Readers’ Rendezvous Session 10 (28 Mar 2026)',
    group: 'coordinator',
  },
  {
    name: 'Vidhi Khilaj',
    role: 'Photographer',
    context: 'Readers’ Rendezvous Session 10 (28 Mar 2026)',
    group: 'coordinator',
  },
  {
    name: 'Harsh & Anish',
    role: 'Event Anchors',
    context: 'Tube Trolls 6.0 — LITFEST 2.0 “Blue Pulse”',
    group: 'coordinator',
  },
  // NITRRMUN '26 Executive Board
  {
    name: 'Ashhad Ali',
    role: 'President, UNSC',
    context: 'NITRRMUN 2.0 (1 Nov 2026)',
    group: 'mun',
  },
  {
    name: 'Aparna',
    role: 'Co-President, UNSC',
    context: 'NITRRMUN 2.0 (1 Nov 2026)',
    group: 'mun',
  },
  {
    name: 'Devesh Mishra',
    role: 'President, UNHRC',
    context: 'NITRRMUN 2.0 (1 Nov 2026)',
    group: 'mun',
  },
  {
    name: 'Ashutosh Singh',
    role: 'Vice President, UNHRC',
    context: 'NITRRMUN 2.0 (1 Nov 2026)',
    group: 'mun',
  },
  {
    name: 'Shlok Jha',
    role: 'Speaker, AIPPM',
    context: 'NITRRMUN 2.0 (1 Nov 2026)',
    group: 'mun',
  },
  {
    name: 'Kritarth Karambelakar',
    role: 'Deputy Speaker, AIPPM',
    context: 'NITRRMUN 2.0 (1 Nov 2026)',
    group: 'mun',
  },
  // Institute Dignitaries & Patrons
  {
    name: 'Dr. N. V. Ramana Rao',
    role: 'Director, NIT Raipur',
    context: 'Chief Guest — LITFEST ’26, LITFEST 2.0, Spell Bee 2.0 & 3.0',
    group: 'dignitary',
  },
  {
    name: 'Dr. N. D. Londhe',
    role: 'Registrar, NIT Raipur',
    context: 'LITFEST 2026 (“Jungle Karma”) Inauguration',
    group: 'dignitary',
  },
  {
    name: 'Dr. Manoj Chopkar',
    role: 'Dean, Student Welfare (DSW)',
    context: 'NIT Raipur — LITFEST ’26, LITFEST 2.0, Spell Bee 2.0 & 3.0',
    group: 'dignitary',
  },
  {
    name: 'Dr. Samir Bajpai',
    role: 'Head, Career Development Cell (CDC)',
    context: 'NIT Raipur — LITFEST ’26, LITFEST 2.0 & Spell Bee 3.0',
    group: 'dignitary',
  },
  // Guests & Judges
  {
    name: 'Dr. Shoeb Khan',
    role: 'Consultant Psychiatrist (MBBS, DNB)',
    context: 'Guest of Honour — LITFEST ’26 & Spell Bee 2.0',
    group: 'guest',
  },
  {
    name: 'Dr. Anchal Rekhani',
    role: 'Chief Guest & Speaker',
    context: 'Spell Bee 3.0 (Homesickness & Well-Being Session)',
    group: 'guest',
  },
  {
    name: 'Dr. Anshul Gupta',
    role: 'Guest Author',
    context: 'Author Interaction on Corporate Spirituality (17 May 2025)',
    group: 'guest',
  },
  {
    name: 'Dr. Priya Kashyap & Dr. Anu Kumari',
    role: 'Judges, Parliamentary Debate',
    context: 'Tube Trolls 6.0 — LITFEST 2.0',
    group: 'guest',
  },
  {
    name: 'Dr. Premlata Sinha & Dr. Vintee Rawalkar Das',
    role: 'Judges, Courtroom Debate',
    context: 'Abyssal Tribunal — LITFEST 2.0',
    group: 'guest',
  },
  {
    name: 'Dr. Sudhakar Pandey, Dr. Tirath Prasad Sahu & Dr. Anil Manjhi',
    role: 'Faculty Guests',
    context: 'Essay Writing Competitions (Sep & Oct 2025)',
    group: 'guest',
  },
];

export const HALL_OF_FAME_ENTRIES: HallOfFameEntry[] = [
  {
    id: 'hof-design-o-mania',
    event: 'Design-O-Mania 2.0',
    edition: 'Official Cover — SHILPI 10th Edition (“The Jungle Karma”)',
    date: 'January 2026',
    source: 'Literati Report 2025-26',
    winners: [
      { position: '1st', rankClass: 'rank-1', name: 'Harshit Jhariya', detail: 'IT, 4th Sem · Selected as final SHILPI cover' },
      { position: '2nd', rankClass: 'rank-2', name: 'Roshan Thakur', detail: 'CHEM, 4th Sem' },
      { position: '3rd', rankClass: 'rank-3', name: 'Komma Anushka', detail: 'MME, 2nd Sem' },
    ],
  },
  {
    id: 'hof-tube-trolls-6',
    event: 'Tube Trolls 6.0',
    edition: 'LITFEST 2.0 — “Blue Pulse” (Parliamentary Debate)',
    date: '30th October 2026',
    note: 'Judged by Dr. Priya Kashyap & Dr. Anu Kumari · Moderated by Ashhad Ali',
    source: 'LITFEST 2.0 REPORT',
    winners: [
      { position: '1st', rankClass: 'rank-1', name: 'Harshvardhan Chandrakar' },
      { position: '2nd', rankClass: 'rank-2', name: 'Abhishek Kumar Singh' },
      { position: '3rd', rankClass: 'rank-3', name: 'Yash Agrawal' },
    ],
  },
  {
    id: 'hof-abyssal-tribunal',
    event: 'Abyssal Tribunal',
    edition: 'LITFEST 2.0 — “Blue Pulse” (Trial of Saul Goodman)',
    date: '2nd November 2026',
    note: 'Judged by Dr. Premlata Sinha & Dr. Vintee Rawalkar Das',
    source: 'LITFEST 2.0 REPORT',
    winners: [
      { position: '1st', rankClass: 'rank-1', name: 'Ashhad Ali' },
      { position: '2nd', rankClass: 'rank-2', name: 'Ashish' },
      { position: '3rd', rankClass: 'rank-3', name: 'Dhawal Shah' },
    ],
  },
  {
    id: 'hof-vigilance-2025',
    event: 'Essay Writing — Vigilance Awareness',
    edition: 'Theme: Vigilance Awareness – Our Shared Responsibility',
    date: '29th October 2025',
    note: 'Presented by Dr. Y. Vijay Babu',
    source: 'Literati Report 2025-26',
    winners: [
      { position: 'CP', rankClass: 'rank-3', name: 'Ayushi Tiwari', detail: 'Consolation Prize' },
    ],
  },
];

export const UNLISTED_HOF_EVENTS = [
  { event: 'Painting Competition (Har Ghar Tiranga)', edition: '14th August 2025', detail: '1st, 2nd & 3rd awards presented on 22 Sep 2025' },
  { event: 'Essay Writing — Swachhta hi Seva / Samriddhi', edition: 'Sep 2025 & Sep 2026', detail: 'Results not recorded in report' },
  { event: 'Essay Writing — Vigilance Awareness (2026)', edition: '27th October 2026', detail: 'Results not recorded in report' },
  { event: 'Spell Bee 2.0 & Spell Bee 3.0', edition: 'Nov 2025 & Sep 2026', detail: 'Top 3 & audience prizes awarded; names not listed' },
  { event: 'Literary Quiz & The Hindu Quiz', edition: 'Feb 2026 & Oct 2026', detail: 'Results not recorded in report' },
  { event: 'Story Forge', edition: 'Feb 2026 & Oct 2026', detail: 'Results not recorded in report' },
  { event: 'Poetry Slam', edition: 'Feb 2026 & Oct 2026', detail: 'Results not recorded in report' },
  { event: 'Literary Marathon', edition: 'Feb 2026 & Nov 2026', detail: 'Results not recorded in report' },
  { event: 'MUN & NITRRMUN 2.0', edition: 'Feb 2026 & Nov 2026', detail: 'Best Delegate / awards not recorded in report' },
];


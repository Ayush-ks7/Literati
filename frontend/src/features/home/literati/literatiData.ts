export interface UniversePanel {
  id: string;
  chapter: string;
  eyebrow: string;
  title: string;
  accentNote: string;
  description: string;
  image: string;
  tone: 'burgundy' | 'sage' | 'gold' | 'ink';
}

export interface InitiativeItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  accentColor: string;
  secondaryTint: string;
  image: string;
  ctaLabel: string;
  action: 'events' | 'rendezvous' | 'timeline' | 'mun' | 'shilpi' | 'info';
  externalUrl?: string;
}

export interface ExperienceItem {
  id: string;
  numeral: string;
  title: string;
  scriptLabel: string;
  description: string;
  quoteLine: string;
  image: string;
  accent: 'gold' | 'burgundy' | 'sage' | 'parchment';
}

export interface FeaturedVignette {
  id: string;
  label: string;
  title: string;
  caption: string;
  motif: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
}

export interface LiteratiAssets {
  library: string;
  chai: string;
  poetryInk: string;
  universeArch: string;
  stagePoetry: string;
  diplomacyDesk: string;
}

export function buildUniversePanels(assets: LiteratiAssets): UniversePanel[] {
  return [
    {
      id: 'sanctuary',
      chapter: 'I',
      eyebrow: 'The Sanctuary',
      title: 'Where Quiet Readers Meet Bold Voices',
      accentNote: 'NIT Raipur',
      description:
        'A living commons for students who stay up reading one more chapter, scribbling half-finished verses in margins, or debating an idea long after the bell.',
      image: assets.library,
      tone: 'ink',
    },
    {
      id: 'threshold',
      chapter: 'II',
      eyebrow: 'The Threshold',
      title: 'Every Margin Holds Another Universe',
      accentNote: 'open to all',
      description:
        'Whether you write in English, Hindi, or the language you dream in, Literati gives every curiosity a table, a lamp, and a circle willing to listen.',
      image: assets.universeArch,
      tone: 'burgundy',
    },
    {
      id: 'craft',
      chapter: 'III',
      eyebrow: 'The Craft',
      title: 'Ink, Cadence & Patient Revision',
      accentNote: 'made by hand',
      description:
        'From first drafts on crumpled pages to poised arguments under warm spotlights, we celebrate the slow, joyful discipline of finding the truest sentence.',
      image: assets.poetryInk,
      tone: 'sage',
    },
    {
      id: 'commons',
      chapter: 'IV',
      eyebrow: 'The Commons',
      title: 'Warm Chai & Unhurried Dialogue',
      accentNote: 'shared tables',
      description:
        'Good literature is never solitary for long. Our circles trade annotated copies, fierce perspectives, and quiet laughter over steaming cups.',
      image: assets.chai,
      tone: 'gold',
    },
  ];
}

export function buildInitiatives(assets: LiteratiAssets): InitiativeItem[] {
  return [
    {
      id: 'events',
      index: '01',
      title: 'Events',
      subtitle: 'Flagship Literary Arenas',
      description:
        'Debates, quizzes, spoken word evenings, and creative showdowns that bring sharp thinkers and vivid storytellers onto the same stage.',
      tag: 'Stage & Arena',
      accentColor: '#B79560',
      secondaryTint: 'rgba(183, 149, 96, 0.16)',
      image: assets.stagePoetry,
      ctaLabel: 'Preview Events',
      action: 'events',
    },
    {
      id: 'mini-events',
      index: '02',
      title: 'Mini Events',
      subtitle: 'Sparks Between Semesters',
      description:
        'Intimate campus prompts, spontaneous wordplay sessions, and afternoon literary puzzles designed to keep curiosity alive all year.',
      tag: 'Year-Round',
      accentColor: '#52634E',
      secondaryTint: 'rgba(82, 99, 78, 0.22)',
      image: assets.poetryInk,
      ctaLabel: 'Read Shilpi',
      action: 'shilpi',
    },
    {
      id: 'litfest',
      index: '03',
      title: 'LitFest',
      subtitle: 'The Annual Literary Festival',
      description:
        'Our signature campus celebration uniting competitions, discussions, performances, and creative camaraderie beneath a shared festival sky.',
      tag: 'Flagship Festival',
      accentColor: '#6D2638',
      secondaryTint: 'rgba(109, 38, 56, 0.28)',
      image: assets.universeArch,
      ctaLabel: 'View Timeline',
      action: 'timeline',
    },
    {
      id: 'mun',
      index: '04',
      title: 'MUN',
      subtitle: 'Model United Nations',
      description:
        'Structured diplomacy, global policy debate, and persuasive resolution-writing where students step into the shoes of world delegates.',
      tag: 'Diplomacy',
      accentColor: '#B79560',
      secondaryTint: 'rgba(183, 149, 96, 0.14)',
      image: assets.diplomacyDesk,
      ctaLabel: 'Visit Preview',
      action: 'mun',
      externalUrl: 'https://nitrrmun.in',
    },
    {
      id: 'shilpi',
      index: '05',
      title: 'Shilpi',
      subtitle: 'Editorial & Creative Expression',
      description:
        'The committee’s canvas for crafted prose, poetry, reflections, and visual storytelling — shaping student voices into lasting publications.',
      tag: 'Editorial Craft',
      accentColor: '#E9DDC5',
      secondaryTint: 'rgba(233, 221, 197, 0.14)',
      image: assets.library,
      ctaLabel: 'Explore Preview',
      action: 'info',
    },
    {
      id: 'readers-rendezvous',
      index: '06',
      title: 'Readers Rendezvous',
      subtitle: 'Books, Poems & Chai',
      description:
        'A warm reading-circle gathering to unpack favorite novels, passages, poems, and articles together in unhurried conversation.',
      tag: 'Reading Room',
      accentColor: '#C48A5A',
      secondaryTint: 'rgba(196, 138, 90, 0.18)',
      image: assets.chai,
      ctaLabel: 'Enter Reading Room',
      action: 'rendezvous',
    },
  ];
}

export function buildExperienceGallery(assets: LiteratiAssets): ExperienceItem[] {
  return [
    {
      id: 'reading',
      numeral: '01',
      title: 'Reading',
      scriptLabel: 'dog-eared pages',
      description:
        'Lost hours in forgotten libraries, annotated paperbacks passed friend to friend, and the quiet thrill of meeting yourself in someone else’s sentence.',
      quoteLine: 'A room without books feels unlit inside.',
      image: assets.library,
      accent: 'parchment',
    },
    {
      id: 'poetry',
      numeral: '02',
      title: 'Poetry',
      scriptLabel: 'rhythm & breath',
      description:
        'Sonnets, ghazals, free verse, and spoken lines that hold ache and wonder in the space between two pauses.',
      quoteLine: 'What prose explains, a single image remembers.',
      image: assets.stagePoetry,
      accent: 'burgundy',
    },
    {
      id: 'storytelling',
      numeral: '03',
      title: 'Storytelling',
      scriptLabel: 'voices after dusk',
      description:
        'Tales woven from memory, folklore, and imagination — told aloud until an auditorium leans forward as one.',
      quoteLine: 'Every listener carries the ending home differently.',
      image: assets.universeArch,
      accent: 'gold',
    },
    {
      id: 'creative-writing',
      numeral: '04',
      title: 'Creative Writing',
      scriptLabel: 'ink on parchment',
      description:
        'Flash fiction, essays, letters never sent, and world-building notebooks filled line by patient line.',
      quoteLine: 'Begin with one honest sentence; the rest follows.',
      image: assets.poetryInk,
      accent: 'sage',
    },
    {
      id: 'discussions',
      numeral: '05',
      title: 'Literary Discussions',
      scriptLabel: 'ideas over chai',
      description:
        'Lively disagreements held with grace, unpacking unreliable narrators, philosophies, and questions without easy answers.',
      quoteLine: 'Books grow larger the moment you talk about them.',
      image: assets.chai,
      accent: 'gold',
    },
    {
      id: 'multilingual',
      numeral: '06',
      title: 'Multilingual Expression',
      scriptLabel: 'अनेक स्वर • many tongues',
      description:
        'Celebrating English, Hindi, Urdu, and regional literary traditions — because no single language can hold every shade of feeling.',
      quoteLine: 'Every tongue keeps a weather of its own.',
      image: assets.diplomacyDesk,
      accent: 'burgundy',
    },
  ];
}

export function buildFeaturedMoments(assets: LiteratiAssets): FeaturedVignette[] {
  return [
    {
      id: 'moment-reading-lamp',
      label: 'Vignette I • Archive Motif',
      title: 'The Late-Hour Reading Table',
      caption: 'Illustrated study inspired by quiet library evenings and shared marginalia.',
      motif: 'Reading & Reflection',
      image: assets.library,
      aspect: 'wide',
    },
    {
      id: 'moment-chai',
      label: 'Vignette II • Reading Room',
      title: 'Steam Above an Open Chapter',
      caption: 'The warmth of Readers Rendezvous: one table, familiar poems, and chai.',
      motif: 'Conversation',
      image: assets.chai,
      aspect: 'square',
    },
    {
      id: 'moment-wax-seal',
      label: 'Vignette III • Manuscript Desk',
      title: 'Sealed Drafts & Fresh Nib',
      caption: 'A tribute to creative writing, slow editing, and handwritten keepsakes.',
      motif: 'Creative Writing',
      image: assets.poetryInk,
      aspect: 'tall',
    },
    {
      id: 'moment-podium',
      label: 'Vignette IV • Open Stage',
      title: 'Before the First Stanza',
      caption: 'That hushed golden breath right before a voice fills the room.',
      motif: 'Poetry & Spoken Word',
      image: assets.stagePoetry,
      aspect: 'tall',
    },
    {
      id: 'moment-archway',
      label: 'Vignette V • The Universe',
      title: 'Archway of Infinite Books',
      caption: 'Editorial illustration imagining Literati as a portal into stories.',
      motif: 'Imagination',
      image: assets.universeArch,
      aspect: 'wide',
    },
    {
      id: 'moment-diplomacy',
      label: 'Vignette VI • Debate Chamber',
      title: 'Treaties, Rhetoric & Balance',
      caption: 'Artistic homage to disciplined discourse and diplomatic inquiry.',
      motif: 'Debate & MUN',
      image: assets.diplomacyDesk,
      aspect: 'square',
    },
  ];
}

export const READING_ROOM_PROMPTS = [
  {
    id: 'prompt-1',
    label: 'Table Question I',
    text: 'Which book found you at the exact moment you needed it most?',
  },
  {
    id: 'prompt-2',
    label: 'Table Question II',
    text: 'Read aloud one paragraph, couplet, or sentence that never left your mind.',
  },
  {
    id: 'prompt-3',
    label: 'Table Question III',
    text: 'What story do you wish existed in a language you love?',
  },
];

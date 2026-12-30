export interface ThematicPillar {
  id: 'read' | 'write' | 'discuss' | 'create';
  numeral: string;
  word: string;
  subtitle: string;
  scriptTag: string;
  description: string;
  accentColor: string;
  image: string;
}

export interface WorldVignette {
  id: string;
  roman: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  aspect: 'wide' | 'square' | 'tall';
}

export interface ClubAssets {
  library: string;
  poetryInk: string;
  stagePoetry: string;
  universeArch: string;
  chai: string;
}

export function buildThematicPillars(assets: ClubAssets): ThematicPillar[] {
  return [
    {
      id: 'read',
      numeral: '01',
      word: 'READ',
      subtitle: 'Books • Reading • Knowledge',
      scriptTag: 'quiet curiosity',
      description:
        'Stepping inside pages that broaden perspective, deepen empathy, and build cultural literacy across eras and traditions.',
      accentColor: '#E9DDC5',
      image: assets.library,
    },
    {
      id: 'write',
      numeral: '02',
      word: 'WRITE',
      subtitle: 'Pens • Manuscripts • Creative Expression',
      scriptTag: 'ink & reflection',
      description:
        'Shaping raw ideas into crisp prose, reflective essays, poetry, and lasting pages crafted for thoughtful readers.',
      accentColor: '#B79560',
      image: assets.poetryInk,
    },
    {
      id: 'discuss',
      numeral: '03',
      word: 'DISCUSS',
      subtitle: 'Dialogue • Debates • Ideas',
      scriptTag: 'voices in balance',
      description:
        'Cultivating articulate expression, diplomatic composure, and analytical thinking through open conversation and spirited debate.',
      accentColor: '#8A384D',
      image: assets.stagePoetry,
    },
    {
      id: 'create',
      numeral: '04',
      word: 'CREATE',
      subtitle: 'Art • Design • Imagination',
      scriptTag: 'form & meaning',
      description:
        'Uniting visual craft, editorial design, and storytelling imagination — culminating in our annual magazine, Shilpi.',
      accentColor: '#71846C',
      image: assets.universeArch,
    },
  ];
}

export function buildWorldVignettes(assets: ClubAssets): WorldVignette[] {
  return [
    {
      id: 'vignette-library',
      roman: 'I',
      label: 'Literary Temperament',
      title: 'The Quiet Study',
      caption: 'Illustrated study celebrating deep reading, memory, and intellectual warmth.',
      image: assets.library,
      aspect: 'wide',
    },
    {
      id: 'vignette-manuscript',
      roman: 'II',
      label: 'Written Expression',
      title: 'Ink, Nib & Margin Notes',
      caption: 'Where careful drafts become essays, poetry, and printed pages.',
      image: assets.poetryInk,
      aspect: 'tall',
    },
    {
      id: 'vignette-dialogue',
      roman: 'III',
      label: 'Dialogue & Rhetoric',
      title: 'Under the Lamp Light',
      caption: 'Honoring the pause before a spoken argument and the clarity of empathy.',
      image: assets.stagePoetry,
      aspect: 'tall',
    },
    {
      id: 'vignette-gathering',
      roman: 'IV',
      label: 'Shared Perspectives',
      title: 'Conversations Over Tea',
      caption: 'Books and ideas brought to life around an unhurried table.',
      image: assets.chai,
      aspect: 'square',
    },
    {
      id: 'vignette-arch',
      roman: 'V',
      label: 'Imagination & Craft',
      title: 'Archway of Worlds',
      caption: 'An editorial tribute to the creative spirit behind Shilpi and our campus community.',
      image: assets.universeArch,
      aspect: 'wide',
    },
  ];
}

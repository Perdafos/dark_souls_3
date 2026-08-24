export type Boss = {
  name: string;
  location: string;
  role: string;
  note: string;
  threat: 1 | 2 | 3 | 4 | 5;
};

// Threat is a stylised 1-5 design rating for the infographic, not an
// in-game stat — HP/damage in DS3 scale with NG+ cycle so an exact
// number would be misleading out of context.
export const bosses: Boss[] = [
  {
    name: 'Iudex Gundyr',
    location: 'Cemetery of Ash',
    role: 'Trial',
    note: 'The judge every Unkindled must pass before the ash-strewn road even begins.',
    threat: 2,
  },
  {
    name: 'Abyss Watchers',
    location: 'Farron Keep',
    role: 'Lord of Cinder',
    note: 'A sworn brotherhood turned on itself, three blades trading a single soul.',
    threat: 3,
  },
  {
    name: 'Pontiff Sulyvahn',
    location: 'Irithyll',
    role: 'Guardian',
    note: 'A trespasser-king who bent Anor Londo\'s light to his own reflection.',
    threat: 4,
  },
  {
    name: 'Yhorm the Giant',
    location: 'Profaned Capital',
    role: 'Lord of Cinder',
    note: 'A giant who gave up his throne, waiting to be freed rather than fought.',
    threat: 3,
  },
  {
    name: 'Nameless King',
    location: 'Archdragon Peak',
    role: 'Optional',
    note: 'A storm-riding sovereign erased from the old records for his defiance.',
    threat: 5,
  },
  {
    name: 'Soul of Cinder',
    location: 'Kiln of First Flame',
    role: 'Final Trial',
    note: 'Every Lord who ever linked the fire, folded into a single, shifting blade.',
    threat: 5,
  },
];

export type Covenant = {
  name: string;
  focus: string;
  note: string;
};

export const covenants: Covenant[] = [
  {
    name: 'Way of Blue',
    focus: 'Protection',
    note: 'Calls a guardian to your world when an invader crosses the threshold.',
  },
  {
    name: 'Blade of the Darkmoon',
    focus: 'Judgement',
    note: 'Hunts down those the Way of Blue calls upon, in Anor Londo\'s name.',
  },
  {
    name: 'Warriors of Sunlight',
    focus: 'Cooperation',
    note: 'Leaves summon signs for strangers, chasing the old promise of jolly co-operation.',
  },
  {
    name: 'Watchdogs of Farron',
    focus: 'Territory',
    note: 'Bound to the swamp of Farron Keep, pulled in to repel trespassers.',
  },
  {
    name: 'Aldrich Faithful',
    focus: 'Territory',
    note: 'Answers when a host is threatened near the Cathedral of the Deep.',
  },
  {
    name: "Rosaria's Fingers",
    focus: 'Invasion',
    note: 'Slips into other worlds unasked, red eyes marking a hunter for hunters.',
  },
  {
    name: 'Mound-Makers',
    focus: 'Chaos',
    note: 'Answers no single side — free to strike host, phantom, or invader alike.',
  },
  {
    name: 'Spears of the Church',
    focus: 'Enforcement',
    note: "Irithyll's silent knights, set loose on those who slight the Pontiff's flock.",
  },
  {
    name: 'Company of Champions',
    focus: 'Trial',
    note: 'Turns off aid entirely — harder foes, and an open invitation for any duelist.',
  },
];

export const factStats = [
  { label: 'Released', value: '2016' },
  { label: 'Developer', value: 'FromSoftware' },
  { label: 'Director', value: 'Hidetaka Miyazaki' },
  { label: 'Expansions', value: '2' },
];

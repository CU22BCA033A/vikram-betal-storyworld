// Environment mood reference (brief §14)
// Each mood maps to a lighting/color treatment used for placeholder
// backgrounds until real 3D-rendered video loops (Phase 4) exist.
export const MOODS = {
  'palace-court': {
    label: 'Palace Court',
    gradient: 'linear-gradient(160deg, #3a1d0a 0%, #6e3b12 40%, #F4A623 100%)',
    glow: '#F4A623',
    ambient: 'Distant sitar, soft court murmur, birdsong',
  },
  'forest-night': {
    label: 'Forest at Night',
    gradient: 'linear-gradient(160deg, #0a0420 0%, #1b1240 45%, #3a2266 100%)',
    glow: '#6B3FA0',
    ambient: 'Crickets, owl calls, wind, one distant temple bell',
  },
  'village-road': {
    label: 'Village / Road',
    gradient: 'linear-gradient(160deg, #4a2410 0%, #8a4a1e 45%, #E1462C 100%)',
    glow: '#E1462C',
    ambient: 'Birdsong, distant flute, cart wheels',
  },
  river: {
    label: 'River',
    gradient: 'linear-gradient(160deg, #072a3a 0%, #0B6E6E 55%, #F4A623 100%)',
    glow: '#0B6E6E',
    ambient: 'Flowing water, temple bells at a distance',
  },
  'forest-mountain': {
    label: 'Forest / Mountain',
    gradient: 'linear-gradient(160deg, #0d2418 0%, #1F5C4A 55%, #F4A623 100%)',
    glow: '#1F5C4A',
    ambient: 'Rustling leaves, monkeys, birdsong',
  },
  'ocean-wonder': {
    label: 'Ocean / Wonder',
    gradient: 'linear-gradient(160deg, #051a2e 0%, #0B6E6E 50%, #6B3FA0 100%)',
    glow: '#0B6E6E',
    ambient: 'Muffled ocean swell, wind chimes',
  },
  'guardian-lair': {
    label: 'Guardian Lair',
    gradient: 'linear-gradient(160deg, #0a1410 0%, #1F5C4A 40%, #0a0420 100%)',
    glow: '#1F5C4A',
    ambient: 'Low wind drone, distant mild animal call',
  },
  'temple-divine': {
    label: 'Temple / Divine',
    gradient: 'linear-gradient(160deg, #3a2a0a 0%, #F4A623 45%, #FFF3DD 100%)',
    glow: '#FFF3DD',
    ambient: 'Temple bells, a soft wordless choral hum',
  },
  'villain-ritual': {
    label: "Villain's Ritual Ground",
    gradient: 'linear-gradient(160deg, #050208 0%, #3a1a4a 50%, #6B3FA0 100%)',
    glow: '#6B3FA0',
    ambient: 'Wind, a brief low drone resolving into light',
  },
  triumphant: {
    label: 'Triumphant / Resolution',
    gradient: 'linear-gradient(160deg, #4a2a05 0%, #F4A623 45%, #FFF3DD 100%)',
    glow: '#F4A623',
    ambient: 'Swelling classical orchestration, bells',
  },
};

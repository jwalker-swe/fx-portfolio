export interface FilmProject {
  id: string
  index: string
  title: string
  studio: string
  description: string
  tags: string[]
  gradient: string
  posterFile: string
}

export interface PosterEntry {
  file: string
  title: string
  type: 'Feature Film' | 'TV Series'
}

export interface MediaTile {
  label: string
  gradient: string
  size?: 'wide' | 'tall'
  isVideo?: boolean
}

export interface MotionProject {
  slug: string
  title: string
  shortTitle: string
  type: string
  description: string
  brief: string
  tags: string[]
  gradient: string
  media: MediaTile[]
}

export interface LabProject {
  id: string
  status: string
  title: string
  description: string
  params: { label: string; value: string }[]
}

export const filmProjects: FilmProject[] = [
  {
    id: 'little-mermaid',
    index: 'Project 01',
    title: 'The Little Mermaid',
    studio: '2023 — Feature Film',
    description:
      'Large-scale ocean and underwater fluid simulation work, contributing FLIP-based water surfacing and interaction dynamics across hero sequences.',
    tags: ['Fluid Sim', 'FLIP', 'Ocean FX'],
    gradient: 'linear-gradient(135deg,#0F3B45 0%,#12151C 55%,#1D6E63 100%)',
    posterFile: 'the-little-mermaid.webp',
  },
  {
    id: 'ghostbusters-frozen-empire',
    index: 'Project 02',
    title: 'Ghostbusters: Frozen Empire',
    studio: '2024 — Sony Pictures Imageworks',
    description:
      "Simulation and effects work supporting the film's supernatural set pieces, spanning volumetric energy, ice, and destruction FX.",
    tags: ['Pyro', 'Destruction', 'Volumetrics'],
    gradient: 'linear-gradient(135deg,#1C1418 0%,#12151C 55%,#5A2A16 100%)',
    posterFile: 'ghost-busters.webp',
  },
  {
    id: 'mr-and-mrs-smith',
    index: 'Project 03',
    title: 'Mr. & Mrs. Smith',
    studio: 'Feature / Series',
    description:
      'Effects simulation supporting action-driven sequences, blending practical reference with procedural destruction and atmosphere.',
    tags: ['Destruction', 'Atmosphere', 'Comp Integration'],
    gradient: 'linear-gradient(135deg,#151A22 0%,#12151C 55%,#2A2F3D 100%)',
    posterFile: 'mr-and-mrs-smith.webp',
  },
]

// Full poster wall — every project worked on, images live in /public/posters/
export const posters: PosterEntry[] = [
  { file: 'the-little-mermaid.webp', title: 'The Little Mermaid', type: 'Feature Film' },
  { file: 'ghost-busters.webp', title: 'Ghostbusters: Frozen Empire', type: 'Feature Film' },
  { file: 'mr-and-mrs-smith.webp', title: 'Mr. & Mrs. Smith', type: 'TV Series' },
  { file: 'the-marvels.webp', title: 'The Marvels', type: 'Feature Film' },
  { file: 'sonic-the-hedgehog-2.webp', title: 'Sonic the Hedgehog 2', type: 'Feature Film' },
  { file: 'extraction-2.webp', title: 'Extraction 2', type: 'Feature Film' },
  { file: 'the-flash-movie.webp', title: 'The Flash', type: 'Feature Film' },
  { file: 'black-lightning.webp', title: 'Black Lightning', type: 'TV Series' },
  { file: 'doom-patrol.webp', title: 'Doom Patrol', type: 'TV Series' },
  { file: 'supergirl.webp', title: 'Supergirl', type: 'TV Series' },
  { file: 'the-flash-show.webp', title: 'The Flash', type: 'TV Series' },
  { file: 'yellowjackets.webp', title: 'Yellowjackets', type: 'TV Series' },
  { file: 'the-fall-of-the-house-of-usher.webp', title: 'The Fall of the House of Usher', type: 'TV Series' },
  { file: 'the-staircase.webp', title: 'The Staircase', type: 'TV Series' },
  { file: "class-of-09.webp", title: "Class of '09", type: 'TV Series' },
]

// Ordered list — order here determines prev/next cycling on project pages.
export const motionProjects: MotionProject[] = [
  {
    slug: 'nami-matcha',
    title: 'Nami Matcha — Campaign',
    shortTitle: 'Nami Matcha',
    type: 'Brand Campaign',
    description:
      'A 3D product campaign for Nami Matcha, built around fluid pours and powder dispersion — simulation-informed motion design used in service of a clean, appetite-driving brand spot.',
    brief:
      "A 3D product campaign for Nami Matcha, built around fluid pours and powder dispersion. The brief called for something that felt appetizing and premium without leaning on live-action food photography — simulation-informed motion design standing in for a full practical shoot, timed to match the brand's existing social cadence.",
    tags: ['Product Animation', 'Cinema 4D', 'Fluid FX'],
    gradient: 'linear-gradient(150deg,#152B1E 0%,#12151C 55%,#2F6B45 100%)',
    media: [
      { label: 'Full Spot — 0:30', gradient: 'linear-gradient(150deg,#152B1E 0%,#12151C 55%,#2F6B45 100%)', size: 'wide', isVideo: true },
      { label: 'Pour — Macro', gradient: 'linear-gradient(160deg,#0F2B1C 0%,#12151C 60%,#3F8A5B 120%)' },
      { label: 'Powder Dispersion Sim', gradient: 'linear-gradient(170deg,#1B3324 0%,#12151C 60%,#2F6B45 120%)', size: 'tall' },
      { label: 'Packaging Turntable', gradient: 'linear-gradient(150deg,#122A1E 0%,#12151C 60%,#4C9C6C 120%)' },
      { label: 'Final Hero Frame', gradient: 'linear-gradient(150deg,#0E241A 0%,#12151C 60%,#2D5E40 120%)' },
    ],
  },
  {
    slug: 'human-race-skin-care',
    title: 'Human Race Skin Care — Campaign',
    shortTitle: 'Human Race Skin Care',
    type: 'Skincare Campaign',
    description:
      'A soft, tactile 3D campaign for Human Race skin care, pairing minimal product hero shots with abstract fluid and light studies for a calm, premium feel.',
    brief:
      'A soft, tactile 3D campaign for Human Race skin care, pairing minimal product hero shots with abstract fluid and light studies. The goal was restraint — every frame built to feel calm and premium rather than loud, letting lighting and material work carry the brand rather than fast cuts or heavy FX.',
    tags: ['Product Animation', 'Lighting', 'Redshift'],
    gradient: 'linear-gradient(150deg,#241E28 0%,#12151C 55%,#6B4F63 100%)',
    media: [
      { label: 'Full Spot — 0:20', gradient: 'linear-gradient(150deg,#241E28 0%,#12151C 55%,#6B4F63 100%)', size: 'wide', isVideo: true },
      { label: 'Hero Product Shot', gradient: 'linear-gradient(160deg,#2A2030 0%,#12151C 60%,#7A5C71 120%)' },
      { label: 'Light Study 01', gradient: 'linear-gradient(170deg,#1E1822 0%,#12151C 60%,#6B4F63 120%)', size: 'tall' },
      { label: 'Fluid Abstract Loop', gradient: 'linear-gradient(150deg,#231C28 0%,#12151C 60%,#8A6C81 120%)' },
      { label: 'Texture Close-Up', gradient: 'linear-gradient(150deg,#1B151E 0%,#12151C 60%,#5C4456 120%)' },
    ],
  },
  {
    slug: 'jennis-ice-cream',
    title: "Jenni's Ice Cream — Commercial",
    shortTitle: "Jenni's Ice Cream",
    type: 'Commercial',
    description:
      "A playful 3D commercial spot for Jenni's Ice Cream, blending stylized melt and swirl simulation with punchy, high-energy motion timing built for broadcast.",
    brief:
      "A playful 3D commercial spot for Jenni's Ice Cream, blending stylized melt and swirl simulation with punchy, high-energy motion timing built for broadcast. The brief leaned into fun over realism — bright, saturated lighting and snappy cuts designed to read clearly at 15 and 30 second lengths across TV and social.",
    tags: ['Commercial', 'Simulation', 'Broadcast'],
    gradient: 'linear-gradient(150deg,#281524 0%,#12151C 55%,#D9748F 100%)',
    media: [
      { label: 'Full Commercial — 0:30', gradient: 'linear-gradient(150deg,#281524 0%,#12151C 55%,#D9748F 100%)', size: 'wide', isVideo: true },
      { label: 'Melt Simulation Still', gradient: 'linear-gradient(160deg,#301A2C 0%,#12151C 60%,#E68CA0 120%)' },
      { label: 'Swirl FX Breakdown', gradient: 'linear-gradient(170deg,#221320 0%,#12151C 60%,#D9748F 120%)', size: 'tall' },
      { label: 'Broadcast Final Frame', gradient: 'linear-gradient(150deg,#2C1728 0%,#12151C 60%,#F2A0B2 120%)' },
      { label: 'Storyboard Frame', gradient: 'linear-gradient(150deg,#1E1119 0%,#12151C 60%,#B85E76 120%)' },
    ],
  },
]

export const labProjects: LabProject[] = [
  {
    id: 'flip-beach-wave',
    status: 'In Progress',
    title: 'FLIP Beach Wave Pipeline',
    description:
      'A procedural pipeline for generating breaking beach waves, working through interior mesh integrity issues in the surfacing pass to get clean, production-ready meshes off a raw particle sim.',
    params: [
      { label: 'SOLVER', value: 'FLIP' },
      { label: 'SURFACE', value: 'PARTICLE FLUID SURFACE' },
      { label: 'STATUS', value: 'SURFACING FIXES' },
    ],
  },
  {
    id: 'procedural-tree-growth',
    status: 'Prototype',
    title: 'Procedural Tree Growth',
    description:
      "A Houdini growth toolset inspired by Weta's Lumberjack, exploring space colonization against explicit light-rig approaches for believable branching structure.",
    params: [
      { label: 'METHOD', value: 'SPACE COLONIZATION' },
      { label: 'MILESTONE', value: '01 / 07' },
      { label: 'STATUS', value: 'ENVELOPE SKETCHING' },
    ],
  },
  {
    id: 'entry-cs2-analytics',
    status: 'Shipping',
    title: 'Entry — CS2 Demo Analytics',
    description:
      'A full-stack analytics tool for Counter-Strike 2 demo files, pairing a Python parsing backend with a React front end for interactive heatmaps and match breakdowns.',
    params: [
      { label: 'STACK', value: 'FASTAPI / REACT / TS' },
      { label: 'DATA', value: 'DEMOPARSER2 → SQLITE' },
      { label: 'VIZ', value: 'D3 / CANVAS / RECHARTS' },
    ],
  },
]

export const studios: { name: string; role: string }[] = [
  { name: 'Sony Pictures Imageworks', role: 'FX Artist' },
  { name: 'Framestore', role: 'FX Artist' },
  { name: 'MPC', role: 'FX Artist' },
  { name: 'Whiskytree', role: 'FX Artist' },
]

export const skills: string[] = [
  'Houdini',
  'FLIP / Pyro Solvers',
  'Python',
  'Pipeline Tooling',
  'Procedural Systems',
  'Synthetic Data',
]

export const VIMEO_FX_REEL_ID = '438942927'
export const VIMEO_MOTION_REEL_ID = '' // set this to enable the Motion Reel button

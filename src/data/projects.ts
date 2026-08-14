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
  type: 'Feature Film' | 'TV Series' | 'Live Event'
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
  link: string | null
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
    tags: ['Atmospheics', 'Pyro/Volume Simulations', 'Particle Simulations', 'Magic Effects'],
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
    tags: ['Particle Simulations', 'Atmospherics', 'Pyro Simulations', 'Magic Effects'],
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
    tags: ['Multi-material Rigid Body Simulations', 'Atmospherics', 'Pyro/Volume Simulations'],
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
  { file: "kevin-chesney-las-vegas-sphere.webp", title: "Kevin Chesney Live at Sphere Las Vegas", type: 'Live Event'},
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
    id: 'procedural-building-destruction',
    status: 'In Progress',
    title: 'Procedural Building & Destruction Toolset',
    description:
      "A procedural building generation and destruction authoring toolset for Unreal Engine, inspired by Embark Studios' workflow for The Finals published by SideFX. Generates procedural modular structures and authors hierarchy-aware destruction setups for real-time engine deployment.",
    link: null,
    params: [
      { label: 'STACK', value: 'HOUDINI → UNREAL ENGINE' },
      { label: 'REFERENCE', value: 'EMBARK STUDIOS / THE FINALS' },
      { label: 'STATUS', value: 'PIPELINE AUTHORING' },
    ],
  },
  {
    id: 'procedural-tree-growth',
    status: 'In Progress',
    title: 'Procedural Tree Growth',
    description:
      "A Houdini growth toolset inspired by Weta's Lumberjack, exploring space colonization against explicit light-rig approaches for believable branching structure.",
	link: null,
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
	link: 'https://github.com/jwalker-swe/entry',
    params: [
      { label: 'STACK', value: 'FASTAPI / REACT / TS' },
      { label: 'DATA', value: 'DEMOPARSER2 → SQLITE' },
      { label: 'VIZ', value: 'D3 / CANVAS / RECHARTS' },
    ],
  },
]

export const studios: { name: string; role: string }[] = [
  { name: 'Whiskytree VFX', role: 'Senior FX Artist (Contract)' },
  { name: 'Sony Pictures Imageworks', role: 'Senior FX Artist (Contract)' },
  { name: 'FuseFX', role: 'FX Artist' },
  { name: 'Crafty Apes', role: 'FX Artist (Contract)' },
  { name: 'Moving Picture Company', role: 'FX Artist (Contract)' },
  { name: 'Encore VFX', role: 'FX Artist (Contract)' },
  { name: 'Framestore', role: 'CG Intern' },
]

export const skills: string[] = [
  'Houdini',
  'Maya',
  'Nuke',
  'Fluid Simulation',
  'Pyro Simulation',
  'Rigid Body Dynamics',
  'Particle Simulation',
  'Cloth Simulation',
  '3D Motion Design',
  'Procedural Effects',
  'Procedural Modeling',
  'Python',
  'Pipeline Tooling',
  'Procedural Systems',
  'Synthetic Data',
]

export const VIMEO_FX_REEL_ID = '438942927'
export const VIMEO_TECH_ART_REEL_ID = '' // set this to enable the Technical Art Reel embed
export const VIMEO_MOTION_REEL_ID = '' // set this to enable the Motion Reel button

export interface PlayProject {
  id: string
  title: string
  year: string
  status: 'Live' | 'In Progress' | 'Archived' | 'Prototype'
  description: string
  tags: string[]
  gradient: string
  /** Subfolder name under public/personal_projects/ */
  dir?: string
  /** Filename inside the thumbnail/ subfolder */
  thumbnail?: string
  /** Additional media filenames at the project dir root */
  media?: string[]
  url?: string
  /** Optional Vimeo Video ID or Vimeo Embed URL */
  vimeoId?: string
}

export const playProjects: PlayProject[] = [
  {
	  id: 'kenny-chesney-las-vegas-sphere-2026',
	  title: "Large-Scale Waterfall FX Simulations | Kenny Chesney Live at Sphere Las Vegas",
	  year: '2026',
	  status: 'Archived',
	  description:
		  "Project: Opening sequence for Kenny Chesney's Las Vegas Sphere residency. I was responsible for developing and implementing the large-scale waterfall simulation setup used throughout the opening sequence of the show",
	  tags: ['Houdini', 'Large-scale', 'Fluid Simulations'],
	  gradient: 'linear-gradient(135deg,#0F2B38 0%,#12151C 55%,#1D5E6E 100%)',
	  dir: 'kenny_chesney_2026',
	  thumbnail: "waterfall_001.gif",
	  vimeoId: "1214642414", // Set your Vimeo Video ID here (e.g. "123456789")
	  media: [
		'waterfall_001.gif',
		'waterfall_002.gif',
		'waterfall_003.gif',
	  ],
  },
  {
    id: 'return-of-the-she-king',
    title: 'Return of the She-King',
    year: '2024',
    status: 'Archived',
    description:
      'Self-directed cinematic FX piece. Destruction, crowd, and atmosphere simulation work produced independently — an end-to-end production exercise from concept through final comp.',
    tags: ['Houdini', 'Maya', 'Nuke', 'Rigid Body Simulations', 'Pyro/Volume Simulations', 'Atmospherics', 'Particle Simulations', 'Environment Modeling', 'Comp'],
    gradient: 'linear-gradient(135deg,#0F0F1F 0%,#12151C 55%,#1A1A3D 100%)',
    dir: 'she_king',
    thumbnail: "she_king_thumbnail.gif",
    media: [
	  'she_king_vid.mp4',
	  'explosion_opt.v3.gif',
	  'laser.v1.gif',
      'desertTemple_beauty_test.v1.webp',
      'explosionMain_opt.v2.gif',
      'laser_test_v1.gif',
      'img_001.webp',
      'img_002.webp',
      'img_003.webp',
      'img_004.webp',
    ],
  },
  {
    id: 'dragons-breath',
    title: "Dragon's Breath",
    year: '2024',
    status: 'Archived',
    description:
      'Personal FX short exploring large-scale fire and smoke simulation — volumetric pyro work built without a brief, purely to push solver limits and experiment with temperature-driven color variation.',
    tags: ['Houdini', 'Maya', 'Pyro/Volume Simulations', 'Procedural Destruction', 'Karma', 'Layout'],
    gradient: 'linear-gradient(135deg,#1A0F00 0%,#12151C 55%,#3D2000 100%)',
    dir: 'dragons_breath',
    thumbnail: "dragons_breath_thumbnail.gif",
    media: [
	  'dragons_breath_vid.mp4',
      'dragons_breath_002.gif',
      'dragons_breath_003.gif',
    ],
  },
  {
    id: 'freedom-delivery',
    title: 'Freedom Delivery',
    year: '2024',
    status: 'Archived',
    description:
      'Full-pipeline personal short covering modeling, lookdev, FX, and comp. End-to-end production exercise built independently across all departments.',
    tags: ['Houdini', 'Maya', 'Nuke', 'Modeling', 'Lookdev', 'FX', 'Comp', 'Nuke'],
    gradient: 'linear-gradient(135deg,#0A1A10 0%,#12151C 55%,#0F2D18 100%)',
    dir: 'freedom_delivery',
    thumbnail: 'freedom_delivery_comp_process_001_v1.gif',
    media: [
      'freedom_delivery_fx_process_001_v1.gif',
      'freedom_delivery_lookdev_process_001_v2.gif',
      'freedom_delivery_mdl_process_001.gif',
      'freedom_delivery_mdl_process_002.gif',
      'freedom_delivery_mdl_process_003.gif',
      'freedom_delivery_mdl_process_004.gif',
    ],
  },
  {
    id: 'skyscraper-destruction',
    title: 'Skyscraper Destruction',
    year: '2024',
    status: 'Archived',
    description:
      'Large-scale building collapse simulation — procedural destruction and debris systems with secondary dust and smoke volumes, built as a solver stress-test.',
    tags: ['Houdini', 'Destruction', 'RBD', 'Pyro', 'Procedural'],
    gradient: 'linear-gradient(135deg,#1A1410 0%,#12151C 55%,#2E2010 100%)',
    dir: 'skyscraper_destruction',
    thumbnail: 'building_collapse_001_v1.mp4',
    media: [],
  },
  {
    id: 'non-time-dependent-infection',
    title: 'Non-Time-Dependent Infection Solver',
    year: '2024',
    status: 'Prototype',
    description:
      'A custom Houdini infection solver that spreads based on geometry proximity rather than simulation time — useful for art-directable growth patterns that bypass frame-order dependencies.',
    tags: ['Houdini', 'VEX', 'Solver', 'Procedural', 'Tools'],
    gradient: 'linear-gradient(135deg,#0A1A0F 0%,#12151C 55%,#0F2E1A 100%)',
    dir: 'non_time_dependent_infection',
    thumbnail: 'infectionSolver_examples_001.gif',
    media: [
      'non_timeDependent_infectionSolver_001.gif',
    ],
  },
  {
    id: 'radial-basis-function-interpolation',
    title: 'Radial Basis Function Interpolation',
    year: '2024',
    status: 'Prototype',
    description:
      'VEX implementation of radial basis function interpolation inside Houdini — built to explore smooth, scattered-data interpolation for driving deformations and attribute blending.',
    tags: ['Houdini', 'VEX', 'Math', 'Tools', 'Procedural'],
    gradient: 'linear-gradient(135deg,#0F1020 0%,#12151C 55%,#1A1A3A 100%)',
    dir: 'radial_basis_function_interpolation',
    thumbnail: 'radial_basis_functions_houdini_implementation.mp4',
    media: [
      'rbf_img_001.webp',
      'vex_scroll_gif.gif',
      'vex_scroll_gif_002.gif',
    ],
  },
  {
    id: 'unreal-lighting-experimentation',
    title: 'Unreal Lighting Experimentation',
    year: '2024',
    status: 'Prototype',
    description:
      'Lighting studies in Unreal Engine — experimenting with Lumen GI, HDRI setups, and dynamic light rigs to understand real-time rendering as a lookdev and previs tool.',
    tags: ['Unreal Engine', 'Lumen', 'Lighting', 'Lookdev', 'Real-time'],
    gradient: 'linear-gradient(135deg,#0F1518 0%,#12151C 55%,#102028 100%)',
    dir: 'unreal_lighting_experimentation',
    thumbnail: 'lighting_001.gif',
    media: [
      'lighting_002.gif',
      'lighting_003.gif',
    ],
  },
  {
    id: 'emptied-pockets',
    title: 'Emptied Pockets',
    year: '2024',
    status: 'Archived',
    description:
      'Personal animation project.',
    tags: ['Houdini', 'Animation'],
    gradient: 'linear-gradient(135deg,#181218 0%,#12151C 55%,#2A1F2A 100%)',
    dir: 'emptied_pockets',
    thumbnail: 'emptied_pockets_001.gif',
    media: [],
  },
  {
    id: 'tesseract',
    title: 'Tesseract',
    year: '2023',
    status: 'Archived',
    description:
      'Abstract motion piece exploring fourth-dimensional geometry. Procedural unfolding and rotation of a hypercube — built as an exercise in mathematical art direction.',
    tags: ['Houdini', 'VEX', 'Procedural', 'Abstract', 'Karma'],
    gradient: 'linear-gradient(135deg,#0A0F2B 0%,#12151C 55%,#101A3D 100%)',
    dir: 'tesseract',
    thumbnail: 'tesseract.webp',
    media: [],
  },
  {
    id: 'coca-cola',
    title: 'Coca-Cola',
    year: '2023',
    status: 'Archived',
    description:
      'Personal product animation project built around the Coca-Cola brand. Liquid pour and carbonation simulation work — exploring fluid dynamics and product lighting outside of client constraints.',
    tags: ['Houdini', 'FLIP', 'Product Animation', 'Cinema 4D'],
    gradient: 'linear-gradient(135deg,#2B0A0A 0%,#12151C 55%,#4A1010 100%)',
    dir: 'coca_cola',
    thumbnail: 'coca_cola.mov',
    media: [],
  },
  {
    id: 'car-destruction',
    title: 'Car Destruction',
    year: '2024',
    status: 'Archived',
    description:
      'Vehicle destruction simulation — RBD constraints and secondary debris work, exploring high-speed impact dynamics and realistic crumple behavior.',
    tags: ['Houdini', 'RBD', 'Destruction', 'Constraints'],
    gradient: 'linear-gradient(135deg,#1A1010 0%,#12151C 55%,#2E1A0A 100%)',
    dir: 'car_destruction',
    thumbnail: 'crash_banner.gif',
    media: [
      'crash.gif',
      'crash_002.gif',
    ],
  },
  {
    id: 'entry',
    title: 'Entry — CS2 Demo Analytics',
    year: '2024',
    status: 'Live',
    description:
      'Full-stack tool for parsing Counter-Strike 2 demo files into interactive heatmaps and match breakdowns. Python backend parses raw demo data into SQLite; React + D3 front end renders per-round kill maps and economic trend charts.',
    tags: ['FastAPI', 'React', 'TypeScript', 'D3', 'SQLite'],
    gradient: 'linear-gradient(135deg,#0F1A2B 0%,#12151C 55%,#1A3A5C 100%)',
    dir: 'entry',
    thumbnail: 'weapons.png',
    media: [
      'entry-demo-001.gif',
      'maps.png',
    ],
  },
]

import corazonPhoto from './assets/corazon-photo.jpg'

export const profile = {
  email: 'Christopher321flores@gmail.com',
  github: 'https://github.com/chrisf2503',
  linkedin: 'https://linkedin.com/in/christopher-flores-48b4801b2',
}

export const projects = [
  {
    id: 'corazon-de-mexico',
    title: 'Mariachi Corazón de México',
    category: 'Client website',
    date: '2026',
    description: 'A Spanish-language website for a New York mariachi ensemble, with a band history, photo and video galleries, and an event inquiry form.',
    tags: ['React', 'React Router', 'EmailJS', 'Vercel'],
    image: corazonPhoto,
    imageAlt: 'Five members of Mariachi Corazón de México posing with their instruments',
    imageWidth: 1290,
    imageHeight: 954,
    imageCaption: 'Photo from the project’s homepage',
    highlights: [
      { title: 'Page structure', detail: 'Split the experience into home, history, gallery, and contact routes. A Vercel rewrite lets visitors open those URLs directly.' },
      { title: 'Form validation and feedback', detail: 'Kept inquiry fields in React state, checked contact information and future event dates, and showed success or failure after submitting through EmailJS.' },
      { title: 'Media collection', detail: 'Stored image and video entries in separate lists and used React state to track the active items in the gallery.' },
    ],
    links: [
      { label: 'View source code', url: 'https://github.com/chrisf2503/CorazonDeMexico' },
    ],
  },
  {
    id: 'bank-sim',
    title: 'BankSim',
    category: 'In development',
    date: '2026',
    description: 'A C++ console project for modeling bank accounts and exploring how to separate account rules from storage.',
    tags: ['C++', 'Inheritance', 'Domain modeling'],
    diagram: ['BankAccount', 'CheckingAccount'],
    highlights: [
      { title: 'Account model', detail: 'Separated class declarations and implementation files. The checking account extends a base account with fee data stored as integer cents.' },
      { title: 'Storage design', detail: 'The project plan separates the console interface, account rules, and storage. CSV persistence and a later SQL implementation are planned milestones.' },
    ],
    links: [{ label: 'View source code', url: 'https://github.com/chrisf2503/BankSim' }],
  },
  {
    id: 'jpn-vocab',
    title: 'Japanese Vocabulary Study Tool',
    category: 'Command-line app',
    date: '2024',
    description: 'A terminal flashcard tool that loads chapter vocabulary and shuffles the words for review and practice.',
    tags: ['C++', 'File I/O', 'Binary search tree'],
    diagram: ['言葉', 'ことば', 'word'],
    highlights: [
      { title: 'Word records and study sessions', detail: 'Represented kanji, kana, and English as strings in a word record and kept the study deck in a vector that can be shuffled.' },
      { title: 'Lookup experiment', detail: 'Built a templated binary search tree for lookup. Documented cases where stored words could not be retrieved and explored hashing as a possible follow-up.' },
    ],
    links: [{ label: 'View source code', url: 'https://github.com/chrisf2503/JpnVocab' }],
  },
  {
    id: 'advent-of-code',
    title: 'Advent of Code',
    category: 'Algorithm practice',
    date: '2023–2025',
    description: 'A collection of C++ puzzle solutions with problem breakdowns and tests for selected inputs.',
    tags: ['C++', 'String parsing', 'doctest'],
    diagram: ['Parse', 'Apply rules', 'Test'],
    highlights: [
      { title: 'Input parsing', detail: 'Split structured game descriptions into rounds and color counts, then applied limits to decide which games were possible.' },
      { title: 'Algorithm trade-offs', detail: 'For a 100-position dial, implemented modular arithmetic for the final position and a step-by-step version to count each time it passes zero.' },
      { title: 'Verification', detail: 'Used doctest to check sample results and intermediate steps such as splitting rounds and validating color counts.' },
    ],
    links: [{ label: 'View source code', url: 'https://github.com/chrisf2503/AdventOfCode' }],
  },
  {
    id: 'battleship',
    title: 'Battleship',
    category: 'Command-line game',
    date: '2021',
    description: 'An early Java project that models a turn-based grid game with a player and a computer opponent.',
    tags: ['Java', 'OOP', '2D arrays'],
    diagram: ['Player', '10 × 10', 'CPU'],
    highlights: [
      { title: 'Game structure', detail: 'Separated player, computer, game, rules, and ship behavior into classes. Used two-dimensional arrays for the board and for tracking previous moves.' },
      { title: 'Input and state', detail: 'Checked ship placement for overlap and out-of-bounds coordinates. Updated hit and miss state and tracked when ships were removed.' },
    ],
    links: [{ label: 'View source code', url: 'https://github.com/chrisf2503/BattleShip' }],
  },
]

export const experience = [
  {
    role: 'Software Developer Intern',
    employer: 'Our National Conversation',
    period: 'June–December 2024 · Remote',
    highlights: [
      'Documented the codebase structure, user requirements, and design decisions for a remote team.',
      'Worked on backend code and bug fixes, and contributed to testing and user and system documentation.',
    ],
  },
  {
    role: 'Sales Associate',
    employer: 'Uniqlo Fifth Avenue',
    period: 'September 2024–present · New York City',
    highlights: [
      'Troubleshoot point-of-sale systems, RFID equipment, and other store technology during daily operations.',
      'Use sales data to identify trends and adjust sales strategies, while helping customers resolve issues.',
    ],
  },
  {
    role: 'Assistant Manager',
    employer: 'Nangman BBQ',
    period: 'October 2021–August 2024 · New York City',
    highlights: [
      'Managed daily cash handling, reconciled discrepancies, and addressed operating issues during walkthroughs.',
      'Resolved conflicts under pressure and helped the team keep service running smoothly.',
    ],
  },
]

export const courses = [
  { area: 'Programming and design', titles: 'Software Analysis and Design I–III (C++), Software Engineering, Practical Web Development' },
  { area: 'Databases', titles: 'Data Base Management, Relational Databases and SQL' },
  { area: 'Systems and theory', titles: 'Operating Systems, Computer Architecture I–II, Discrete Structures, Computer Theory I' },
]

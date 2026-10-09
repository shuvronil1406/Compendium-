import { TechProject, ProblemMetric, SkillCategory } from '../types/portfolio'

export const techProjects: TechProject[] = [
  {
    id: 'proj-1',
    title: 'Compendium Portfolio',
    subtitle: 'Interactive Dual-Persona Web Experience',
    description: 'An interactive portfolio featuring dynamic split-face cursor tracking, dual content streams for visual arts and software engineering, and strict modular configuration.',
    problemSolved: 'Solved state synchronization across split UI viewports and eliminated style hardcoding via CSS theme variables.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Git'],
    githubUrl: 'https://github.com/shuvronil1406/Compendium-',
    category: 'Web App',
    featured: true,
  },
  {
    id: 'proj-2',
    title: 'AlgoVault: DSA Problem Tracker',
    subtitle: 'Algorithm Visualizer & Problem Solving Notes',
    description: 'A personal dashboard to log daily solved algorithmic challenges, categorize by pattern (Two Pointers, Sliding Window, DP), and review time/space complexity notes.',
    problemSolved: 'Streamlined active recall for college coding interviews and visualized graph/tree traversals with interactive canvas nodes.',
    tags: ['React', 'TypeScript', 'Data Structures', 'Algorithms'],
    githubUrl: 'https://github.com/shuvronil1406',
    category: 'Problem Solving / DSA',
    featured: true,
  },
  {
    id: 'proj-3',
    title: 'Cinemeta: EXIF & Media Renamer',
    subtitle: 'Photographer & Filmmaker File Utility',
    description: 'A lightweight tool that parses camera EXIF data and video metadata to automatically batch-rename footage by shoot date, camera body, and custom scene markers.',
    problemSolved: 'Automated post-production media ingestion, cutting footage organization time from hours to seconds.',
    tags: ['Node.js', 'TypeScript', 'File System API', 'CLI'],
    githubUrl: 'https://github.com/shuvronil1406',
    category: 'Developer Tool',
    featured: true,
  },
  {
    id: 'proj-4',
    title: 'SyntaxFlow: Lexical Analyzer & Tokenizer',
    subtitle: 'Compiler Design Lab Project',
    description: 'A modular lexical analyzer that parses custom arithmetic and conditional expressions into token streams, identifying lexical errors and generating syntax trees.',
    problemSolved: 'Solidified core CS theory of deterministic finite automata (DFA) and regular expressions.',
    tags: ['C++', 'Lexical Analysis', 'Compiler Design', 'Data Structures'],
    githubUrl: 'https://github.com/shuvronil1406',
    category: 'System',
    featured: false,
  },
]

export const problemMetrics: ProblemMetric[] = [
  {
    platform: 'LeetCode',
    solvedCount: 150,
    profileUrl: 'https://leetcode.com',
    highlight: 'Arrays, Two Pointers, Trees, Backtracking',
    iconName: 'Code',
  },
  {
    platform: 'HackerRank / Lab Contests',
    solvedCount: 80,
    profileUrl: 'https://hackerrank.com',
    highlight: 'Problem Solving & C++ Gold Badges',
    iconName: 'Award',
  },
  {
    platform: 'College Lab Milestones',
    solvedCount: 60,
    profileUrl: '#',
    highlight: 'OS Scheduling, DBMS SQL Queries, Socket Programming',
    iconName: 'Cpu',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    description: 'Core problem-solving and application languages',
    items: [
      { name: 'C++', level: 'Core Problem Solving', highlight: 'STL, DSA & Competitive' },
      { name: 'JavaScript / TypeScript', level: 'Intermediate', highlight: 'ES6+, Async, Strong Typing' },
      { name: 'Python', level: 'Familiar', highlight: 'Scripting & Automation' },
      { name: 'SQL', level: 'Familiar', highlight: 'Queries, Normalization, Joins' },
    ],
  },
  {
    title: 'Frontend & Frameworks',
    description: 'Building responsive, modern user interfaces',
    items: [
      { name: 'React 18 / 19', level: 'Intermediate', highlight: 'Hooks, Component Architecture' },
      { name: 'Tailwind CSS', level: 'Proficient', highlight: 'Responsive Design, Custom Themes' },
      { name: 'Vite', level: 'Proficient', highlight: 'Build Tooling & Fast HMR' },
      { name: 'HTML5 & Modern CSS', level: 'Proficient', highlight: 'Flexbox, Grid, Semantic Tags' },
    ],
  },
  {
    title: 'CS Fundamentals & Tools',
    description: 'Undergraduate academic foundation & developer tools',
    items: [
      { name: 'Data Structures & Algorithms', level: 'Daily Practice', highlight: 'Trees, Graphs, Sorting, Hash Maps' },
      { name: 'Git & GitHub', level: 'Intermediate', highlight: 'Conventional Commits, Branching' },
      { name: 'Operating Systems', level: '5th Sem Coursework', highlight: 'Process Sync, Threads, Memory Mgmt' },
      { name: 'DBMS', level: '5th Sem Coursework', highlight: 'Relational Schema, Indexing' },
    ],
  },
]

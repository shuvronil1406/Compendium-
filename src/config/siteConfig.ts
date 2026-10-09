/**
 * SITE CONFIGURATION
 * 
 * Centralized, non-hardcoded configuration for Compendium.
 */

export const siteConfig = {
  personal: {
    name: "Shuvronil",
    tagline: "Bridging the Creative Eye and the Logical Mind",
    location: "India",
    status: "5th Semester Computer Science Student • Creative Cinematographer & Photographer",
    bioStory: "Behind the lens, I capture fleeting moments, light, and motion. Every photograph and video reel is a story waiting to be told.",
    bioTech: "Behind the keyboard, I am an aspiring engineer upskilling through code. Turning problem-solving into working software, one algorithm at a time.",
  },

  socials: {
    github: "https://github.com/shuvronil1406",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
    email: "mailto:your-email@example.com",
    leetcode: "https://leetcode.com",
  },

  storyteller: {
    title: "The Story-Teller",
    fontClass: "font-story",
    tag: "Visual Filmmaker & Photographer",
    heading: "Frames, Motion & Emotion",
    badge: "Cinematography • Visuals",
    stats: [
      { label: "Creative Reels", value: "25+" },
      { label: "Photo Stories", value: "100+" },
      { label: "Favorite Focal Length", value: "35mm / 50mm" },
      { label: "Color Science", value: "Log / Natural" },
    ],
    gearList: [
      { name: "Camera Body", desc: "Mirrorless 4K Cine Setup" },
      { name: "Primary Glass", desc: "Fast Prime & Wide Zoom" },
      { name: "Post Production", desc: "DaVinci Resolve / Premiere Pro / Lightroom" },
      { name: "Audio & Gimbal", desc: "3-Axis Stabilizer & Wireless Mic" },
    ],
  },

  techie: {
    title: "< The Techie />",
    fontClass: "font-tech",
    tag: "College Undergrad & Developer",
    heading: "Code, Algorithms & Building",
    badge: "5th Sem CS • Upskilling Daily",
    stats: [
      { label: "Problems Solved", value: "150+" },
      { label: "Semester", value: "5th Sem CS" },
      { label: "Primary Tools", value: "C++, React, TS" },
      { label: "Git Commits", value: "Daily Habit" },
    ],
    learningMilestones: [
      { topic: "Data Structures & Algorithms", status: "Active Problem Solving" },
      { topic: "Full-Stack Development", status: "React, Node, Tailwind, TypeScript" },
      { topic: "Core CS Fundamentals", status: "OS, DBMS, Computer Networks" },
      { topic: "Git & Clean Workflows", status: "Atomic Commits, Feature Branching" },
    ],
  },

  // Vivid Nightfall Palette Tokens
  palette: {
    darkAmethyst: "#10002b",
    darkAmethyst2: "#240046",
    indigoInk: "#3c096c",
    indigoVelvet: "#5a189a",
    royalViolet: "#7b2cbf",
    lavenderPurple: "#9d4edd",
    mauveMagic: "#c77dff",
    mauve: "#e0aaff",
  },

  integrations: {
    contactFormEndpoint: "https://api.web3forms.com/submit",
    analyticsId: "",
  },
}

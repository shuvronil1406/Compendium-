export type DivisionMode = 'all' | 'storyteller' | 'techie'

export interface CameraExif {
  camera?: string
  lens?: string
  aperture?: string
  shutter?: string
  iso?: string
  focalLength?: string
}

export interface PhotoItem {
  id: string
  title: string
  category: 'Cinematic' | 'Street' | 'Portrait' | 'Landscape' | 'Creative'
  imageUrl: string
  aspectRatio: 'square' | 'portrait' | 'landscape'
  location?: string
  date?: string
  exif?: CameraExif
  description: string
}

export interface ReelItem {
  id: string
  title: string
  category: 'Short Reel' | 'Cinematic Video' | 'Travel B-Roll' | 'Visual Narrative'
  videoUrl?: string
  thumbnailUrl: string
  duration: string
  resolution: string
  description: string
  tags: string[]
}

export interface TechProject {
  id: string
  title: string
  subtitle: string
  description: string
  problemSolved: string
  tags: string[]
  githubUrl: string
  liveDemoUrl?: string
  category: 'Web App' | 'Problem Solving / DSA' | 'Developer Tool' | 'System'
  featured: boolean
}

export interface ProblemMetric {
  platform: string
  solvedCount: number
  profileUrl: string
  highlight: string
  iconName: string
}

export interface SkillCategory {
  title: string
  description: string
  items: {
    name: string
    level: string
    highlight?: string
  }[]
}

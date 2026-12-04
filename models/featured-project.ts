export interface FeaturedProject {
  name: string
  description: string
  image: string
  url: string
  stats: {
    label1: string
    value1: string
    label2: string
    value2: string
  }
  technologies: string[]
  skills: string[]
}

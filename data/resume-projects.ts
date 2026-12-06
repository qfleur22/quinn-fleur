import { featuredProjects } from '@/data/featured-projects'
import { FeaturedProject } from '@/models/featured-project'

const resumeProjectSlugs = ['neuroqueer-apothecary', 'dbt-coping-skills', 't4tclt']

export const getResumeProjects = (): FeaturedProject[] => {
  return resumeProjectSlugs.flatMap((slug) => {
    const project = featuredProjects.find((featuredProject) => {
      return featuredProject.slug === slug
    })

    return project ? [project] : []
  })
}

import { FeaturedProjectGrid } from '@/components/portfolio/featured-project-grid'

export const Projects = () => {
  return (
    <section id="projects" className="portfolio-section">
      <div className="container mx-auto px-4">
        <h2 className="portfolio-section-heading">Featured Projects</h2>
        <p className="portfolio-section-lead">
          A showcase of my recent work in web development, focusing on creating meaningful and
          impactful digital experiences.
        </p>
        <FeaturedProjectGrid />
      </div>
    </section>
  )
}

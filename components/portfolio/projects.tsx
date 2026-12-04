'use client'

import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { featuredProjects } from '@/data/featured-projects'

export const Projects = () => {
  return (
    <section id="projects" className="portfolio-section">
      <div className="container mx-auto px-4">
        <h2 className="portfolio-section-heading">Featured Projects</h2>
        <p className="portfolio-section-lead">
          A showcase of my recent work in web development, focusing on creating meaningful and
          impactful digital experiences.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {featuredProjects.map((project) => (
            <div key={project.name} className="project-card">
              <div className="project-card-image-wrap">
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  fill
                  className="object-cover object-top"
                />
              </div>

              <div className="project-card-body">
                <h3 className="project-card-title">{project.name}</h3>

                <p className="project-card-description">{project.description}</p>

                <div className="project-card-stats">
                  <div>
                    <p className="project-card-stat-label">{project.stats.label1}</p>
                    <p className="project-card-stat-value">{project.stats.value1}</p>
                  </div>
                  <div>
                    <p className="project-card-stat-label">{project.stats.label2}</p>
                    <p className="project-card-stat-value">{project.stats.value2}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-neon-cyan text-sm font-semibold mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="project-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-neon-cyan text-sm font-semibold mb-2">Skills Demonstrated</h4>
                  <ul className="space-y-1">
                    {project.skills.map((skill) => (
                      <li key={skill} className="project-skill-item">
                        <span className="project-skill-bullet" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-visit-button"
                >
                  Visit Website
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

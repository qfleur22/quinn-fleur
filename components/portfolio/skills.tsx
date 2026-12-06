'use client'

export const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        'React & Web Components',
        'Next.js & TypeScript',
        'Tailwind CSS & SCSS',
        'HTML5 & Bootstrap',
        'Responsive Design',
        'jQuery & Modern Frameworks',
      ],
    },
    {
      title: 'Backend & DevOps',
      skills: [
        'Node.js & Express',
        'AWS Lambdas & DynamoDB',
        'Java & Linux',
        'Splunk & Monitoring',
        'Serverless Architecture',
      ],
    },
    {
      title: 'Testing & Accessibility',
      skills: [
        'Jest & Jasmine Testing',
        'WCAG Compliance',
        'JAWS/NVDA Screen Readers',
        'Chrome Dev Tools',
        'Accessibility Advocacy',
      ],
    },
  ]

  return (
    <section id="skills" className="portfolio-section-dark">
      <div className="container mx-auto px-4">
        <h2 className="portfolio-section-heading">Skills & Expertise</h2>
        <p className="portfolio-section-lead">
          Practiced front-end DevOps engineer with a strong focus on accessibility and user experience. 
          Proven track record of driving 15% year-over-year improvements in customer satisfaction 
          through collaborative development and adherence to WCAG standards.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-card">
              <h3 className="skill-card-title">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="skill-list-item">
                    <span className="project-skill-bullet w-2 h-2" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

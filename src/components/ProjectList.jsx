import ProjectCard from './ProjectCard'
import './ProjectList.css'

function ProjectList({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <p>No projects found. Try adjusting your search or add a new project!</p>
      </div>
    )
  }

  return (
    <div className="projects-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

export default ProjectList

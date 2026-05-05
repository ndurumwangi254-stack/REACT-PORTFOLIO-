import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import AddProjectForm from './components/AddProjectForm'
import ProjectList from './components/ProjectList'
import Footer from './components/Footer'
import './App.css'

function App() {
  // Sample initial projects
  const initialProjects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with payment integration and product management.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#'
    },
    {
      id: 2,
      title: 'Mobile Weather App',
      description: 'A responsive weather application with real-time data and location-based forecasts.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      technologies: ['React Native', 'OpenWeather API', 'Redux'],
      link: '#'
    },
    {
      id: 3,
      title: 'Project Management Tool',
      description: 'Collaborative project management dashboard with real-time updates and team features.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      technologies: ['React', 'Firebase', 'Material-UI', 'WebSocket'],
      link: '#'
    }
  ]

  const [projects, setProjects] = useState(initialProjects)
  const [searchTerm, setSearchTerm] = useState('')

  // Filter projects based on search term
  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.technologies.some(tech =>
      tech.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  // Add new project
  const handleAddProject = (newProject) => {
    const projectWithId = {
      ...newProject,
      id: Math.max(...projects.map(p => p.id), 0) + 1
    }
    setProjects([...projects, projectWithId])
  }

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <section className="portfolio-section">
          <h1>Our Portfolio</h1>
          <p className="section-subtitle">Discover our latest projects and creations</p>
          
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          
          <div className="content-wrapper">
            <div className="projects-area">
              <ProjectList projects={filteredProjects} />
            </div>
            <aside className="form-sidebar">
              <AddProjectForm onAddProject={handleAddProject} />
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App

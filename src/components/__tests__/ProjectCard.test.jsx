import { render, screen } from '@testing-library/react'
import ProjectCard from '../ProjectCard'

describe('ProjectCard Component', () => {
  const mockProject = {
    id: 1,
    title: 'Test Project',
    description: 'This is a test project description',
    image: 'https://example.com/image.jpg',
    technologies: ['React', 'Node.js', 'MongoDB'],
    link: 'https://example.com'
  }

  test('renders project card with title', () => {
    render(<ProjectCard project={mockProject} />)
    const titleElement = screen.getByText('Test Project')
    expect(titleElement).toBeInTheDocument()
  })

  test('renders project description', () => {
    render(<ProjectCard project={mockProject} />)
    const descElement = screen.getByText('This is a test project description')
    expect(descElement).toBeInTheDocument()
  })

  test('renders all technologies', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Node.js')).toBeInTheDocument()
    expect(screen.getByText('MongoDB')).toBeInTheDocument()
  })

  test('renders project image with correct alt text', () => {
    render(<ProjectCard project={mockProject} />)
    const imgElement = screen.getByAltText('Test Project')
    expect(imgElement).toBeInTheDocument()
    expect(imgElement).toHaveAttribute('src', 'https://example.com/image.jpg')
  })

  test('renders view project link', () => {
    render(<ProjectCard project={mockProject} />)
    const linkElement = screen.getByText('View Project')
    expect(linkElement).toBeInTheDocument()
  })

  test('applies correct CSS classes', () => {
    const { container } = render(<ProjectCard project={mockProject} />)
    expect(container.querySelector('.project-card')).toBeInTheDocument()
    expect(container.querySelector('.project-title')).toBeInTheDocument()
    expect(container.querySelector('.tech-badge')).toBeInTheDocument()
  })

  test('handles project without link gracefully', () => {
    const projectNoLink = {
      ...mockProject,
      link: ''
    }
    render(<ProjectCard project={projectNoLink} />)
    const linkElement = screen.getByText('View Project')
    expect(linkElement).toHaveAttribute('href', '#')
  })
})

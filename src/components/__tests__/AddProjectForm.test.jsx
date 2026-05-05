import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AddProjectForm from '../AddProjectForm'

describe('AddProjectForm Component', () => {
  test('renders form with all required fields', () => {
    const mockOnAddProject = jest.fn()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    expect(screen.getByLabelText(/Project Title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Image URL/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Technologies/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Project Link/i)).toBeInTheDocument()
  })

  test('renders submit button', () => {
    const mockOnAddProject = jest.fn()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    expect(submitButton).toBeInTheDocument()
  })

  test('shows validation errors for empty fields', async () => {
    const mockOnAddProject = jest.fn()
    const user = userEvent.setup()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    await user.click(submitButton)
    
    expect(screen.getByText(/Project title is required/i)).toBeInTheDocument()
    expect(screen.getByText(/Project description is required/i)).toBeInTheDocument()
    expect(screen.getByText(/Project image URL is required/i)).toBeInTheDocument()
  })

  test('successfully adds project with valid data', async () => {
    const mockOnAddProject = jest.fn()
    const user = userEvent.setup()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    const titleInput = screen.getByLabelText(/Project Title/i)
    const descInput = screen.getByLabelText(/Description/i)
    const imageInput = screen.getByLabelText(/Image URL/i)
    const techInput = screen.getByLabelText(/Technologies/i)
    
    await user.type(titleInput, 'New Project')
    await user.type(descInput, 'Project description')
    await user.type(imageInput, 'https://example.com/image.jpg')
    await user.type(techInput, 'React, Node.js')
    
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    await user.click(submitButton)
    
    expect(mockOnAddProject).toHaveBeenCalledWith({
      title: 'New Project',
      description: 'Project description',
      image: 'https://example.com/image.jpg',
      technologies: ['React', 'Node.js'],
      link: '#'
    })
  })

  test('parses comma-separated technologies correctly', async () => {
    const mockOnAddProject = jest.fn()
    const user = userEvent.setup()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    const titleInput = screen.getByLabelText(/Project Title/i)
    const descInput = screen.getByLabelText(/Description/i)
    const imageInput = screen.getByLabelText(/Image URL/i)
    const techInput = screen.getByLabelText(/Technologies/i)
    
    await user.type(titleInput, 'Project')
    await user.type(descInput, 'Desc')
    await user.type(imageInput, 'https://example.com/image.jpg')
    await user.type(techInput, 'React, Vue, Angular')
    
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    await user.click(submitButton)
    
    expect(mockOnAddProject).toHaveBeenCalledWith(
      expect.objectContaining({
        technologies: ['React', 'Vue', 'Angular']
      })
    )
  })

  test('resets form after successful submission', async () => {
    const mockOnAddProject = jest.fn()
    const user = userEvent.setup()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    const titleInput = screen.getByLabelText(/Project Title/i)
    const descInput = screen.getByLabelText(/Description/i)
    const imageInput = screen.getByLabelText(/Image URL/i)
    const techInput = screen.getByLabelText(/Technologies/i)
    
    await user.type(titleInput, 'Project')
    await user.type(descInput, 'Description')
    await user.type(imageInput, 'https://example.com/image.jpg')
    await user.type(techInput, 'React')
    
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    await user.click(submitButton)
    
    expect(titleInput.value).toBe('')
    expect(descInput.value).toBe('')
    expect(imageInput.value).toBe('')
    expect(techInput.value).toBe('')
  })

  test('shows success message after adding project', async () => {
    const mockOnAddProject = jest.fn()
    const user = userEvent.setup()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    const titleInput = screen.getByLabelText(/Project Title/i)
    const descInput = screen.getByLabelText(/Description/i)
    const imageInput = screen.getByLabelText(/Image URL/i)
    const techInput = screen.getByLabelText(/Technologies/i)
    
    await user.type(titleInput, 'Project')
    await user.type(descInput, 'Description')
    await user.type(imageInput, 'https://example.com/image.jpg')
    await user.type(techInput, 'React')
    
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    await user.click(submitButton)
    
    expect(screen.getByText(/Project added successfully/i)).toBeInTheDocument()
  })

  test('applies error styling to invalid fields', async () => {
    const mockOnAddProject = jest.fn()
    const user = userEvent.setup()
    const { container } = render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    await user.click(submitButton)
    
    const titleInput = screen.getByLabelText(/Project Title/i)
    expect(titleInput).toHaveClass('input-error')
  })

  test('clears error when user starts typing', async () => {
    const mockOnAddProject = jest.fn()
    const user = userEvent.setup()
    render(<AddProjectForm onAddProject={mockOnAddProject} />)
    
    const submitButton = screen.getByRole('button', { name: /Add Project/i })
    await user.click(submitButton)
    
    expect(screen.getByText(/Project title is required/i)).toBeInTheDocument()
    
    const titleInput = screen.getByLabelText(/Project Title/i)
    await user.type(titleInput, 'Test')
    
    expect(screen.queryByText(/Project title is required/i)).not.toBeInTheDocument()
  })
})

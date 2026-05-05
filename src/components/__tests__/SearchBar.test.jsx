import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from '../SearchBar'

describe('SearchBar Component', () => {
  test('renders search input field', () => {
    const mockOnChange = jest.fn()
    render(<SearchBar searchTerm="" onSearchChange={mockOnChange} />)
    const inputElement = screen.getByRole('textbox')
    expect(inputElement).toBeInTheDocument()
  })

  test('displays correct placeholder text', () => {
    const mockOnChange = jest.fn()
    render(<SearchBar searchTerm="" onSearchChange={mockOnChange} />)
    const inputElement = screen.getByPlaceholderText(/Search projects/i)
    expect(inputElement).toBeInTheDocument()
  })

  test('updates input value when typing', async () => {
    const mockOnChange = jest.fn()
    const user = userEvent.setup()
    render(<SearchBar searchTerm="" onSearchChange={mockOnChange} />)
    const inputElement = screen.getByRole('textbox')
    
    await user.type(inputElement, 'React')
    expect(mockOnChange).toHaveBeenCalledWith('React')
  })

  test('displays current search term value', () => {
    const mockOnChange = jest.fn()
    render(<SearchBar searchTerm="React" onSearchChange={mockOnChange} />)
    const inputElement = screen.getByRole('textbox')
    expect(inputElement).toHaveValue('React')
  })

  test('calls onSearchChange callback when input changes', async () => {
    const mockOnChange = jest.fn()
    const user = userEvent.setup()
    render(<SearchBar searchTerm="" onSearchChange={mockOnChange} />)
    const inputElement = screen.getByRole('textbox')
    
    await user.type(inputElement, 'Project')
    expect(mockOnChange).toHaveBeenCalled()
  })

  test('renders search icon', () => {
    const mockOnChange = jest.fn()
    const { container } = render(<SearchBar searchTerm="" onSearchChange={mockOnChange} />)
    const iconElement = container.querySelector('.search-icon')
    expect(iconElement).toBeInTheDocument()
  })

  test('applies correct CSS classes', () => {
    const mockOnChange = jest.fn()
    const { container } = render(<SearchBar searchTerm="" onSearchChange={mockOnChange} />)
    expect(container.querySelector('.search-container')).toBeInTheDocument()
    expect(container.querySelector('.search-input')).toBeInTheDocument()
  })

  test('has proper accessibility attributes', () => {
    const mockOnChange = jest.fn()
    render(<SearchBar searchTerm="" onSearchChange={mockOnChange} />)
    const inputElement = screen.getByRole('textbox')
    expect(inputElement).toHaveAttribute('aria-label', 'Search projects')
  })
})

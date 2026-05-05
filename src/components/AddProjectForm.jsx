import { useState } from 'react'
import './AddProjectForm.css'

function AddProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    technologies: '',
    link: ''
  })

  const [formErrors, setFormErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.title.trim()) {
      errors.title = 'Project title is required'
    }
    if (!formData.description.trim()) {
      errors.description = 'Project description is required'
    }
    if (!formData.image.trim()) {
      errors.image = 'Project image URL is required'
    }
    if (!formData.technologies.trim()) {
      errors.technologies = 'At least one technology is required'
    }

    return errors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    // Convert technologies string to array
    const technologiesArray = formData.technologies
      .split(',')
      .map(tech => tech.trim())
      .filter(tech => tech.length > 0)

    const newProject = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      image: formData.image.trim(),
      technologies: technologiesArray,
      link: formData.link.trim() || '#'
    }

    onAddProject(newProject)

    // Reset form
    setFormData({
      title: '',
      description: '',
      image: '',
      technologies: '',
      link: ''
    })
    setFormErrors({})
    setIsSubmitted(true)

    // Hide success message after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <form className="add-project-form" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>
      
      {isSubmitted && (
        <div className="success-message">
          ✓ Project added successfully!
        </div>
      )}

      <div className="form-group">
        <label htmlFor="title">Project Title *</label>
        <input
          id="title"
          type="text"
          name="title"
          placeholder="Enter project title"
          value={formData.title}
          onChange={handleInputChange}
          className={formErrors.title ? 'input-error' : ''}
        />
        {formErrors.title && (
          <span className="error-message">{formErrors.title}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          placeholder="Describe your project"
          rows="4"
          value={formData.description}
          onChange={handleInputChange}
          className={formErrors.description ? 'input-error' : ''}
        />
        {formErrors.description && (
          <span className="error-message">{formErrors.description}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="image">Image URL *</label>
        <input
          id="image"
          type="url"
          name="image"
          placeholder="https://example.com/image.jpg"
          value={formData.image}
          onChange={handleInputChange}
          className={formErrors.image ? 'input-error' : ''}
        />
        {formErrors.image && (
          <span className="error-message">{formErrors.image}</span>
        )}
        <small>Use a direct image URL (HTTPS recommended)</small>
      </div>

      <div className="form-group">
        <label htmlFor="technologies">Technologies *</label>
        <input
          id="technologies"
          type="text"
          name="technologies"
          placeholder="React, Node.js, CSS (comma-separated)"
          value={formData.technologies}
          onChange={handleInputChange}
          className={formErrors.technologies ? 'input-error' : ''}
        />
        {formErrors.technologies && (
          <span className="error-message">{formErrors.technologies}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="link">Project Link (Optional)</label>
        <input
          id="link"
          type="url"
          name="link"
          placeholder="https://example.com"
          value={formData.link}
          onChange={handleInputChange}
        />
      </div>

      <button type="submit" className="submit-button">
        Add Project
      </button>
    </form>
  )
}

export default AddProjectForm

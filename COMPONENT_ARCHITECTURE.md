# Portfolio Platform - Component Architecture

## Project Structure

```
src/
├── components/
│   ├── Header.jsx              # Navigation header
│   ├── Header.css
│   ├── SearchBar.jsx           # Project search/filter component
│   ├── SearchBar.css
│   ├── ProjectList.jsx         # Parent container for projects grid
│   ├── ProjectList.css
│   ├── ProjectCard.jsx         # Individual project card component
│   ├── ProjectCard.css
│   ├── AddProjectForm.jsx      # Form to add new projects
│   ├── AddProjectForm.css
│   ├── Footer.jsx              # Footer section
│   ├── Footer.css
│   ├── __tests__/              # Unit tests
│   │   ├── ProjectCard.test.jsx
│   │   ├── SearchBar.test.jsx
│   │   └── AddProjectForm.test.jsx
├── App.jsx                     # Main app component (state management)
├── App.css
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

## Component Tree & Relationships

```
App (State Management)
│
├── Header
│   └── Navigation Links
│
├── Main Content Section
│   ├── SearchBar (Controlled Input)
│   │   └── Props: searchTerm, onSearchChange
│   │
│   └── Content Wrapper (Grid Layout)
│       ├── Projects Area
│       │   └── ProjectList
│       │       └── ProjectCard[]
│       │           └── Props: project (title, description, image, technologies, link)
│       │
│       └── Form Sidebar
│           └── AddProjectForm
│               └── Props: onAddProject
│
└── Footer
```

## State Management

### App.jsx (Parent Component)
```javascript
const [projects, setProjects] = useState(initialProjects)
const [searchTerm, setSearchTerm] = useState('')
const [filteredProjects, setFilteredProjects] = useState([])
```

### State Flow:
1. **projects** - Array of all projects
2. **searchTerm** - Current search input
3. **filteredProjects** - Computed from projects and searchTerm (filters by title, description, or technology)

### AddProjectForm (Child Component)
```javascript
const [formData, setFormData] = useState({
  title: '',
  description: '',
  image: '',
  technologies: '',
  link: ''
})
const [formErrors, setFormErrors] = useState({})
const [isSubmitted, setIsSubmitted] = useState(false)
```

## Data Structure

### Project Object
```javascript
{
  id: number,              // Unique identifier
  title: string,           // Project title
  description: string,     // Project description
  image: string,          // Image URL
  technologies: string[], // Array of tech stacks used
  link: string           // Project link (optional)
}
```

## Component Props

### SearchBar
- `searchTerm: string` - Current search value
- `onSearchChange: (value: string) => void` - Callback to update search term

### ProjectList
- `projects: Project[]` - Array of projects to display
- Shows empty state if no projects match

### ProjectCard
- `project: Project` - Single project object to display

### AddProjectForm
- `onAddProject: (project: Project) => void` - Callback to add new project to parent state

### Header & Footer
- No props (static content with optional data)

## Key Features

### 1. **Dynamic Project Addition**
- Form validation with error messages
- Comma-separated technologies input
- Success notification after submission
- Form auto-reset after successful submission

### 2. **Search & Filter**
- Real-time filtering as user types
- Searches across:
  - Project titles
  - Project descriptions
  - Technologies used

### 3. **Responsive Design**
- Mobile-first approach
- Grid layout that adapts to screen size
- Sticky sidebar on desktop (switches to full-width on mobile)
- Breakpoints:
  - Desktop: > 1024px (2-column layout)
  - Tablet: 768px - 1024px (1 column, sidebar below)
  - Mobile: < 768px (1 column, optimized spacing)

### 4. **User Experience**
- Smooth animations and transitions
- Hover effects on cards and buttons
- Visual feedback for search results
- Empty state messaging
- Form error handling with field-specific messages
- Success confirmation after adding projects

## Communication Flow

1. **User searches** → SearchBar captures input → App updates searchTerm → filteredProjects recomputed
2. **User adds project** → AddProjectForm validates → onAddProject callback → App updates projects array → ProjectList re-renders
3. **Project displays** → ProjectCard receives project object → Renders image, details, and technologies
4. **User views project** → Hover overlay appears → View Project link visible

## Styling Approach

- **Color Scheme**: Purple gradient primary colors (#667eea, #764ba2)
- **Typography**: Segoe UI with fallback system fonts
- **Spacing**: Consistent rem-based units for scalability
- **Shadows**: Subtle depth with layered shadow effects
- **Transitions**: 0.3s ease for smooth interactions
- **CSS Grid**: For responsive project layout
- **Flexbox**: For component alignment and spacing

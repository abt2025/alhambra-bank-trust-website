# Technical Architecture - Alhambra Bank & Trust Website

## System Overview

The Alhambra Bank & Trust website is built as a modern, single-page application (SPA) using React 18 with a focus on performance, maintainability, and user experience. The architecture follows industry best practices for static website development and deployment.

## Technology Stack

### Frontend Framework
- **React 18.2.0**: Modern React with concurrent features and hooks
- **Vite 5.4.1**: Next-generation frontend build tool
- **JavaScript (ES2022)**: Modern JavaScript with latest features

### Styling and UI
- **Tailwind CSS 3.4.1**: Utility-first CSS framework
- **PostCSS**: CSS processing and optimization
- **Autoprefixer**: Automatic vendor prefixing

### Icons and Assets
- **Lucide React 0.436.0**: Beautiful, customizable SVG icons
- **Optimized Images**: WebP and JPEG formats for performance

### Development Tools
- **ESLint**: Code linting and quality assurance
- **Vite Dev Server**: Hot module replacement and fast development

## Architecture Patterns

### Component Architecture

```
App (Root Component)
├── Header
│   ├── Logo
│   ├── Language Selector
│   └── Navigation Tabs
├── Main Content Area
│   ├── Home Section
│   │   ├── Hero Section
│   │   ├── Alhambra Slideshow
│   │   └── Call-to-Action Buttons
│   ├── About Section
│   │   ├── Founder Letter
│   │   ├── Founder Image
│   │   └── Company Information
│   ├── Services Section
│   │   ├── Service Cards (4)
│   │   └── Interactive Buttons
│   ├── Trading Section
│   ├── AI Services Section
│   └── Other Sections
└── Footer
    └── Connect With Us
```

### State Management

```jsx
// Main Application State
const [currentSection, setCurrentSection] = useState('home')
const [currentAlhambraImage, setCurrentAlhambraImage] = useState(0)
const [currentCaymanImage, setCurrentCaymanImage] = useState(0)

// Slideshow State Management
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentAlhambraImage(prev => (prev + 1) % alhambraImages.length)
    setCurrentCaymanImage(prev => (prev + 1) % caymanImages.length)
  }, 4000) // 4-second rotation
  
  return () => clearInterval(interval)
}, [])
```

## File Structure and Organization

```
src/
├── App.jsx                 # Main application component (576 lines)
├── App.css                 # Custom styles and Tailwind configuration
├── main.jsx               # Application entry point and React DOM rendering
└── assets/
    ├── images/            # Slideshow and content images
    │   ├── alhambra1.jpg  # Court of the Lions (1.58MB)
    │   ├── alhambra2.jpg  # Palace architectural details (76KB)
    │   ├── alhambra3.jpg  # Islamic architecture (60KB)
    │   ├── alhambra4.jpg  # Historical grandeur (163KB)
    │   ├── cayman1.jpg    # Seven Mile Beach (242KB)
    │   ├── cayman2.jpg    # Grand Cayman coastline (1.88MB)
    │   ├── cayman3.jpg    # Financial district (121KB)
    │   └── cayman4.jpg    # Banking hub (327KB)
    └── founder-ali-al-sari-original.webp  # Founder's photo (116KB)
```

## Component Design Patterns

### Functional Components with Hooks

```jsx
function App() {
  // State management using useState hook
  const [currentSection, setCurrentSection] = useState('home')
  
  // Side effects using useEffect hook
  useEffect(() => {
    // Slideshow rotation logic
  }, [])
  
  // Event handlers
  const handleSectionChange = (sectionId) => {
    setCurrentSection(sectionId)
  }
  
  // Render methods for different sections
  const renderHome = () => { /* Home section JSX */ }
  const renderAbout = () => { /* About section JSX */ }
  const renderServices = () => { /* Services section JSX */ }
  
  // Main render method
  return (
    <div className="min-h-screen bg-rose-50">
      {/* Component JSX */}
    </div>
  )
}
```

### Conditional Rendering Pattern

```jsx
const renderContent = () => {
  switch(currentSection) {
    case 'home': return renderHome()
    case 'about': return renderAbout()
    case 'services': return renderServices()
    case 'trading': return renderTrading()
    case 'market-insights': return renderMarketInsights()
    case 'ai-services': return renderAIServices()
    case 'portfolio-tracker': return renderPortfolioTracker()
    case 'blog': return renderBlog()
    case 'contact': return renderContact()
    default: return renderHome()
  }
}
```

## Styling Architecture

### Tailwind CSS Configuration

```javascript
// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: '#B91C1C',
        'rose-light': '#FDF2F8'
      }
    },
  },
  plugins: [],
}
```

### Custom CSS Variables

```css
/* App.css */
:root {
  --radius: 0.625rem;
  --background: #fdf2f8;        /* Light rose background */
  --foreground: #1a1a1a;        /* Text color */
  --card: #ffffff;              /* Card background */
  --card-foreground: #1a1a1a;   /* Card text */
  --primary: #b91c1c;           /* Burgundy brand color */
  --primary-foreground: #ffffff; /* Primary text color */
}
```

### Responsive Design System

```css
/* Tailwind Breakpoints */
sm: 640px    /* Small devices (phones) */
md: 768px    /* Medium devices (tablets) */
lg: 1024px   /* Large devices (laptops) */
xl: 1280px   /* Extra large devices (desktops) */
2xl: 1536px  /* 2X large devices (large desktops) */
```

## Image Management and Optimization

### Image Loading Strategy

```jsx
// Static imports for build-time optimization
import alhambra1 from './assets/images/alhambra1.jpg'
import alhambra2 from './assets/images/alhambra2.jpg'
import alhambra3 from './assets/images/alhambra3.jpg'
import alhambra4 from './assets/images/alhambra4.jpg'

// Image arrays for slideshow functionality
const alhambraImages = [alhambra1, alhambra2, alhambra3, alhambra4]
const caymanImages = [cayman1, cayman2, cayman3, cayman4]
```

### Slideshow Implementation

```jsx
// Alhambra Palace Slideshow Component
<div className="relative w-full h-96 rounded-xl overflow-hidden shadow-2xl">
  <img 
    src={alhambraImages[currentAlhambraImage]} 
    alt={`Alhambra Palace - ${['Court of the Lions', 'Palace Details', 'Architectural Marvel', 'Islamic Architecture'][currentAlhambraImage]}`}
    className="w-full h-full object-cover transition-opacity duration-1000"
  />
  
  {/* Color indicator dots */}
  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
    {alhambraImages.map((_, index) => (
      <div
        key={index}
        className={`w-3 h-3 rounded-full transition-colors duration-300 ${
          index === currentAlhambraImage 
            ? 'bg-red-600' 
            : 'bg-white bg-opacity-70'
        }`}
      />
    ))}
  </div>
</div>
```

## Performance Optimization

### Build Optimization

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          icons: ['lucide-react']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
```

### Image Optimization Strategy

1. **Format Selection**:
   - WebP for founder image (116KB vs ~300KB JPEG)
   - Optimized JPEG for slideshow images
   - Progressive JPEG encoding for large images

2. **Size Optimization**:
   - Compressed images without quality loss
   - Appropriate dimensions for web display
   - Lazy loading implementation ready

3. **Caching Strategy**:
   - Static imports enable build-time optimization
   - Vite automatically generates content hashes
   - Browser caching for static assets

## State Management Architecture

### Local State Pattern

```jsx
// Component-level state for UI interactions
const [currentSection, setCurrentSection] = useState('home')
const [currentAlhambraImage, setCurrentAlhambraImage] = useState(0)
const [currentCaymanImage, setCurrentCaymanImage] = useState(0)

// No global state management needed for current requirements
// Future enhancement: Consider Redux Toolkit for complex state
```

### Event Handling Pattern

```jsx
// Navigation event handlers
const handleSectionChange = (sectionId) => {
  setCurrentSection(sectionId)
}

// Button interaction handlers
const handleLearnMore = (service) => {
  alert(`${service} - Contact us at +1-345-949-7089 for more information`)
}

const handleScheduleCall = (department) => {
  alert(`Schedule a call with our ${department} team`)
}
```

## Security Considerations

### Client-Side Security

1. **No Sensitive Data**: All data is public information
2. **Input Validation**: Future forms should validate on client and server
3. **XSS Prevention**: React's built-in XSS protection via JSX
4. **Content Security Policy**: Recommended for production deployment

### Build Security

```javascript
// Package.json security considerations
{
  "scripts": {
    "audit": "npm audit",
    "audit-fix": "npm audit fix"
  }
}
```

## Accessibility Architecture

### Semantic HTML Structure

```jsx
// Proper heading hierarchy
<h1 className="text-5xl font-bold text-red-800">Main Page Title</h1>
<h2 className="text-3xl font-bold text-red-800">Section Title</h2>
<h3 className="text-2xl font-bold text-red-800">Subsection Title</h3>

// Accessible button implementation
<Button 
  className="bg-red-600 hover:bg-red-700 text-white"
  onClick={handleClick}
  aria-label="Learn more about Private Banking services"
>
  Learn More
</Button>
```

### Image Accessibility

```jsx
// Descriptive alt text for images
<img 
  src={founderImage} 
  alt="Ali Al-Sari, Founder & Chief Executive Officer of Alhambra Bank & Trust" 
  className="w-full h-full object-cover"
/>

// Slideshow accessibility
<img 
  src={alhambraImages[currentAlhambraImage]} 
  alt={`Alhambra Palace - ${imageDescriptions[currentAlhambraImage]}`}
  className="w-full h-full object-cover"
/>
```

## Browser Compatibility

### Supported Browsers
- **Chrome**: 90+ (ES2022 support)
- **Firefox**: 88+ (ES2022 support)
- **Safari**: 14+ (ES2022 support)
- **Edge**: 90+ (Chromium-based)

### Polyfills and Fallbacks
- Vite automatically handles browser compatibility
- CSS Grid and Flexbox fallbacks via Tailwind
- Modern JavaScript features transpiled as needed

## Testing Architecture

### Testing Strategy (Future Implementation)

```javascript
// Recommended testing setup
{
  "devDependencies": {
    "@testing-library/react": "^13.4.0",
    "@testing-library/jest-dom": "^5.16.5",
    "@testing-library/user-event": "^14.4.3",
    "vitest": "^0.34.0"
  }
}
```

### Test Structure (Recommended)

```
src/
├── __tests__/
│   ├── App.test.jsx
│   ├── components/
│   └── utils/
├── components/
└── utils/
```

## Monitoring and Analytics

### Performance Monitoring

```javascript
// Web Vitals monitoring (future implementation)
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

getCLS(console.log)
getFID(console.log)
getFCP(console.log)
getLCP(console.log)
getTTFB(console.log)
```

### Error Tracking

```javascript
// Error boundary implementation (recommended)
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>
    }
    return this.props.children
  }
}
```

## Scalability Considerations

### Code Organization for Growth

1. **Component Extraction**: Large components can be split into smaller ones
2. **Custom Hooks**: Reusable logic can be extracted into custom hooks
3. **Context API**: For complex state sharing across components
4. **Code Splitting**: Dynamic imports for route-based code splitting

### Future Architecture Enhancements

```javascript
// Route-based code splitting (future)
const Home = lazy(() => import('./components/Home'))
const About = lazy(() => import('./components/About'))
const Services = lazy(() => import('./components/Services'))

// Context for global state (future)
const BankContext = createContext()

// Custom hooks for business logic (future)
const useSlideshow = (images, interval = 4000) => {
  // Slideshow logic
}
```

## Deployment Architecture

### Build Process

```bash
# Development build
npm run dev          # Vite dev server with HMR

# Production build
npm run build        # Optimized static files in dist/
npm run preview      # Preview production build locally
```

### Output Structure

```
dist/
├── index.html                    # Main HTML file
├── assets/
│   ├── index-[hash].css         # Minified CSS
│   ├── index-[hash].js          # Minified JavaScript
│   ├── alhambra1-[hash].jpg     # Optimized images
│   ├── cayman1-[hash].jpg       # Optimized images
│   └── founder-[hash].webp      # Optimized founder image
└── favicon.ico                   # Bank favicon
```

### CDN and Caching Strategy

1. **Static Assets**: Long-term caching (1 year)
2. **HTML Files**: No caching or short-term caching
3. **Content Hashing**: Automatic cache busting via Vite
4. **Compression**: Gzip/Brotli compression recommended

## Maintenance and Updates

### Dependency Management

```json
{
  "dependencies": {
    "react": "^18.2.0",           # Major version pinned
    "react-dom": "^18.2.0",       # Major version pinned
    "lucide-react": "^0.436.0"    # Minor updates allowed
  },
  "devDependencies": {
    "vite": "^5.4.1",             # Minor updates allowed
    "tailwindcss": "^3.4.1"       # Minor updates allowed
  }
}
```

### Update Strategy

1. **Monthly Reviews**: Check for dependency updates
2. **Security Updates**: Apply immediately when available
3. **Major Version Updates**: Test thoroughly before applying
4. **Breaking Changes**: Review changelog and test extensively

---

**Document Version**: 1.0  
**Last Updated**: September 18, 2025  
**Architecture Review Date**: September 18, 2025

# Alhambra Bank & Trust - Interactive Banking Platform

![Alhambra Bank & Trust](https://img.shields.io/badge/Alhambra-Bank%20%26%20Trust-B91C1C?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

A professional, interactive banking website for Alhambra Bank & Trust, featuring comprehensive banking services, AI-powered solutions, and stunning visual presentations of the Alhambra Palace and Cayman Islands.

## 🏛️ About Alhambra Bank & Trust

Alhambra Bank & Trust is a prestigious financial institution located in the Cayman Islands, offering world-class banking services including private banking, corporate banking, investment management, and trust & fiduciary services. Licensed by CIMA and founded by Ali Al-Sari, the bank combines traditional banking excellence with cutting-edge AI technology.

## ✨ Features

### 🎨 Visual Excellence
- **Exact Color Scheme Replication**: Burgundy (#B91C1C) and light rose (#FDF2F8) matching original design
- **Professional Navigation**: 10 color-coded tabs with numbered badges
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **High-Quality Images**: Optimized slideshow images and professional photography

### 🖼️ Interactive Slideshows
- **Alhambra Palace Gallery**: 4 stunning images rotating every 4 seconds
  - Court of the Lions
  - Islamic architectural details
  - Palace courtyards
  - Historical grandeur
- **Cayman Islands Paradise**: 4 beautiful location shots
  - Seven Mile Beach
  - Grand Cayman coastline
  - Financial district
  - Banking hub locations

### 🏦 Banking Services
- **Private Banking**: Wealth management for high-net-worth individuals
- **Corporate Banking**: Sophisticated solutions for corporations and institutions
- **Investment Management**: Professional portfolio and asset management
- **Trust & Fiduciary**: Estate planning and succession services

### 🤖 AI-Powered Solutions
- **AI Portfolio Optimization**: Machine learning-driven investment strategies
- **Intelligent Wealth Planning**: AI-assisted financial planning
- **Smart Risk Management**: Proactive risk assessment and mitigation
- **Digital Assistant**: 24/7 AI-powered customer support

### 🔗 Interactive Elements
- **Active Buttons**: All Learn More and Schedule a Call buttons functional
- **Contact Integration**: Direct contact information and office details
- **Social Media Links**: Complete communication channel integration
- **Navigation System**: Smooth section switching and content rendering

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm package manager
- Git for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/alhambra-bank-trust.git
   cd alhambra-bank-trust
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   pnpm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
alhambra-bank-exact-copy/
├── 📁 src/
│   ├── 📄 App.jsx                 # Main application component
│   ├── 📄 App.css                 # Custom styles and Tailwind config
│   ├── 📄 main.jsx               # Application entry point
│   └── 📁 assets/
│       ├── 📁 images/            # Slideshow images
│       │   ├── 🖼️ alhambra1.jpg   # Court of the Lions
│       │   ├── 🖼️ alhambra2.jpg   # Palace details
│       │   ├── 🖼️ alhambra3.jpg   # Architectural marvel
│       │   ├── 🖼️ alhambra4.jpg   # Islamic architecture
│       │   ├── 🖼️ cayman1.jpg     # Seven Mile Beach
│       │   ├── 🖼️ cayman2.jpg     # Grand Cayman coastline
│       │   ├── 🖼️ cayman3.jpg     # Financial district
│       │   └── 🖼️ cayman4.jpg     # Banking hub
│       └── 🖼️ founder-ali-al-sari-original.webp
├── 📁 public/
│   └── 📄 favicon.ico
├── 📄 package.json               # Dependencies and scripts
├── 📄 vite.config.js            # Vite configuration
├── 📄 tailwind.config.js        # Tailwind CSS config
├── 📄 README.md                 # This file
├── 📄 STATEMENT_OF_WORK.md      # Comprehensive project documentation
└── 📁 dist/                     # Production build (generated)
```

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--burgundy: #B91C1C;           /* Main brand color */
--light-rose: #FDF2F8;         /* Background color */
--rose-50: #FFF1F2;            /* Card backgrounds */

/* Navigation Tab Colors */
--home: #DC2626;               /* Red */
--about: #7C3AED;              /* Purple */
--services: #0D9488;           /* Teal */
--trading: #EC4899;            /* Pink */
--market-insights: #4F46E5;    /* Indigo */
--ai-services: #EA580C;        /* Orange */
--portfolio-tracker: #059669;  /* Green */
--blog: #CA8A04;               /* Yellow */
--contact: #2563EB;            /* Blue */
--customer: #DC2626;           /* Red */
```

### Typography
- **Font Family**: System font stack for optimal performance
- **Headings**: Font weights 700-800, burgundy color scheme
- **Body Text**: Font weight 400, gray-700 for readability
- **Buttons**: Font weight 600, appropriate contrast ratios

## 🔧 Development Guide

### Key Components

#### Main App Component
```jsx
function App() {
  const [currentSection, setCurrentSection] = useState('home')
  const [currentAlhambraImage, setCurrentAlhambraImage] = useState(0)
  const [currentCaymanImage, setCurrentCaymanImage] = useState(0)

  // 4-second slideshow rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAlhambraImage(prev => (prev + 1) % alhambraImages.length)
      setCurrentCaymanImage(prev => (prev + 1) % caymanImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])
}
```

#### Slideshow Implementation
```jsx
// Alhambra Palace Slideshow with Color Indicators
<div className="relative w-full h-96 rounded-xl overflow-hidden">
  <img 
    src={alhambraImages[currentAlhambraImage]} 
    alt="Alhambra Palace"
    className="w-full h-full object-cover transition-opacity duration-1000"
  />
  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
    {alhambraImages.map((_, index) => (
      <div
        key={index}
        className={`w-3 h-3 rounded-full ${
          index === currentAlhambraImage ? 'bg-red-600' : 'bg-white'
        }`}
      />
    ))}
  </div>
</div>
```

### Adding New Sections

1. **Create Section Component**
   ```jsx
   const renderNewSection = () => (
     <div className="py-16">
       <h1 className="text-5xl font-bold text-red-800 text-center mb-16">
         New Section Title
       </h1>
       {/* Section content */}
     </div>
   )
   ```

2. **Add to Navigation Array**
   ```jsx
   { id: 'new-section', label: 'New Section', color: 'bg-blue-600', number: '11' }
   ```

3. **Update Content Renderer**
   ```jsx
   case 'new-section': return renderNewSection()
   ```

### Customizing Colors

Update the color scheme in `src/App.css`:
```css
:root {
  --background: #fdf2f8;        /* Light rose background */
  --foreground: #1a1a1a;        /* Text color */
  --primary: #b91c1c;           /* Burgundy brand color */
}
```

### Adding New Images

1. Place images in `src/assets/images/`
2. Import in `App.jsx`:
   ```jsx
   import newImage from './assets/images/new-image.jpg'
   ```
3. Add to slideshow arrays or use directly

## 📱 Responsive Breakpoints

```css
/* Tailwind CSS Breakpoints */
sm: 640px    /* Small devices */
md: 768px    /* Medium devices */
lg: 1024px   /* Large devices */
xl: 1280px   /* Extra large devices */
2xl: 1536px  /* 2X large devices */
```

## 🔗 Contact Information

### Alhambra Bank & Trust
- **Address**: Governors Square, 23 Lime Tree Bay Ave, West Bay, Grand Cayman
- **Phone**: +1-345-949-7089
- **Email**: info@alhambrabank.ky
- **Website**: alhambrabank.ky

### Specialized Contacts
- **Corporate Banking**: corporate@alhambrabank.ky
- **Investment Management**: investments@alhambrabank.ky
- **Trust Services**: trust@alhambrabank.ky

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Create production build
npm run preview      # Preview production build locally
npm run lint         # Run ESLint for code quality

# Package Management
npm install          # Install all dependencies
npm update          # Update dependencies to latest versions
```

## 📦 Dependencies

### Core Dependencies
- **React 18**: Modern React with hooks and concurrent features
- **Vite 5.4**: Fast build tool and development server
- **Tailwind CSS 3**: Utility-first CSS framework
- **Lucide React**: Beautiful, customizable icons

### Development Dependencies
- **ESLint**: Code linting and quality assurance
- **PostCSS**: CSS processing and optimization
- **Autoprefixer**: Automatic vendor prefixing

## 🚀 Deployment

### Static Hosting (Recommended)
1. **Build the project**: `npm run build`
2. **Deploy the `dist` folder** to your hosting provider
3. **Configure custom domain** (optional)
4. **Set up SSL certificate** for HTTPS

### Supported Platforms
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

### Environment Variables
No environment variables required for basic deployment. All configuration is built into the application.

## 🔒 Security Considerations

- **No sensitive data** stored in client-side code
- **Contact forms** should be processed server-side
- **HTTPS required** for production deployment
- **Content Security Policy** recommended for enhanced security

## 🐛 Troubleshooting

### Common Issues

1. **Images not loading**
   - Check file paths in `src/assets/images/`
   - Verify import statements in `App.jsx`
   - Ensure images are in correct format (JPG, PNG, WebP)

2. **Slideshow not rotating**
   - Check browser console for JavaScript errors
   - Verify `useEffect` hook is properly implemented
   - Ensure image arrays have correct length

3. **Buttons not working**
   - Check `onClick` handlers are properly attached
   - Verify alert messages are displaying
   - Test in different browsers

4. **Styling issues**
   - Clear browser cache
   - Check Tailwind CSS classes are correct
   - Verify custom CSS in `App.css`

### Performance Optimization

- **Image optimization**: Use WebP format when possible
- **Code splitting**: Vite handles this automatically
- **Bundle analysis**: Use `npm run build` and check output sizes
- **Caching**: Configure proper cache headers on hosting platform

## 📈 Future Enhancements

### Planned Features
- [ ] Multi-language support (English, Arabic, Spanish, Chinese)
- [ ] Online banking portal integration
- [ ] Advanced contact forms with validation
- [ ] SEO optimization and meta tags
- [ ] Google Analytics integration
- [ ] Newsletter signup functionality
- [ ] Live chat integration
- [ ] Advanced accessibility features

### Technical Improvements
- [ ] TypeScript migration for better type safety
- [ ] Unit testing with Jest and React Testing Library
- [ ] E2E testing with Playwright or Cypress
- [ ] Performance monitoring and analytics
- [ ] Progressive Web App (PWA) features
- [ ] Advanced image optimization and lazy loading

## 📄 License

This project is proprietary software developed for Alhambra Bank & Trust. All rights reserved.

## 🤝 Contributing

This is a private project for Alhambra Bank & Trust. For modifications or enhancements, please contact the development team or create a feature request through the appropriate channels.

## 📞 Support

For technical support or questions about this codebase:
- Review the **STATEMENT_OF_WORK.md** for comprehensive documentation
- Check the troubleshooting section above
- Contact the development team for assistance

---

**Built with ❤️ for Alhambra Bank & Trust**  
*Excellence in Corporate Banking*

# Vertex - Professional Small Business Website

A stunning, modern, and fully responsive website built with **Next.js 16** and **Tailwind CSS**. Designed for startups and small businesses to showcase their services and establish a professional online presence.

## ✨ Features

### 🎨 Design Excellence
- **Modern & Professional Design**: Contemporary aesthetic with smooth animations and transitions
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Accessibility**: Semantic HTML and ARIA-compliant components
- **Fast Performance**: Optimized images, lazy loading, and efficient code splitting

### 📱 Key Sections

1. **Header & Navigation**
   - Sticky navigation bar with mobile menu
   - Smooth scroll links to sections
   - Brand logo and professional styling
   - Responsive design for all screen sizes

2. **Hero Section**
   - Compelling headline with gradient text
   - Subheading and call-to-action buttons
   - Key statistics showcase
   - Animated background elements

3. **Services Section**
   - Four service cards with icons
   - Hover animations and transitions
   - Industry-specific services (Strategy, Design, Development, Support)
   - Arrow icon reveal on hover

4. **About Section**
   - Company overview and value proposition
   - Key benefits list with checkmarks
   - Statistics showcase (Projects, Experience, Team)
   - Gradient background design

5. **Testimonials Section**
   - Customer testimonials with ratings
   - Professional layout with user avatars
   - Responsive grid design
   - Hover effects and transitions

6. **Call-to-Action Section**
   - Eye-catching gradient background
   - Dual action buttons
   - Compelling copy
   - Full-width banner design

7. **Contact Section**
   - Contact information cards
   - Complete contact form with validation
   - Form submission feedback
   - Interactive form elements

8. **Footer**
   - Multi-column footer layout
   - Quick links organization
   - Social media links
   - Copyright information

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Navigate to the project directory
cd small-business

# Install dependencies
npm install

# Start development server
npm run dev
```

The website will be available at `http://localhost:3001` (or the next available port if 3000 is in use).

## 📦 Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 🛠️ Technology Stack

- **Frontend Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **Code Quality**: ESLint
- **Font**: Geist font family
- **Package Manager**: npm

## 📁 Project Structure

```
small-business/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   └── favicon.ico         # Favicon
│   └── components/
│       ├── Header.tsx          # Navigation and header
│       ├── Hero.tsx            # Hero section
│       ├── Services.tsx        # Services showcase
│       ├── About.tsx           # About section
│       ├── Testimonials.tsx    # Testimonials
│       ├── CTA.tsx             # Call-to-action
│       ├── Contact.tsx         # Contact form
│       └── Footer.tsx          # Footer
├── public/                     # Static assets
├── package.json               # Project dependencies
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── next.config.ts            # Next.js configuration
└── README.md                 # This file
```

## 🎯 Customization Guide

### Brand Colors
Edit `tailwind.config.ts` to customize the color palette:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      // Add more colors
    }
  }
}
```

### Company Information
Update the following files to customize content:
- `src/components/Header.tsx` - Logo and company name
- `src/components/Hero.tsx` - Headlines and copy
- `src/components/Footer.tsx` - Contact info and links
- `src/app/layout.tsx` - SEO metadata

### Services
Modify the services array in `src/components/Services.tsx` to match your offerings.

### Testimonials
Update the testimonials array in `src/components/Testimonials.tsx` with real customer feedback.

### Contact Information
Update contact details in `src/components/Contact.tsx` and `src/components/Footer.tsx`.

## 📱 Responsive Breakpoints

The design is optimized for:
- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

All components are mobile-first and fully responsive.

## ⚡ Performance Optimizations

- **Code Splitting**: Automatic via Next.js App Router
- **Image Optimization**: Next.js Image component with lazy loading
- **Minification**: Automatic in production builds
- **Tree Shaking**: Unused CSS automatically removed by Tailwind
- **Turbopack**: Fast development builds and HMR

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Run ESLint
npm run lint
```

## 🎨 Design System

### Colors
- **Primary**: Blue to Purple gradient (`from-blue-600 to-purple-600`)
- **Backgrounds**: Light grays and whites with subtle gradients
- **Accents**: Yellow for ratings, Green for confirmations

### Typography
- **Headings**: Bold, large font sizes (3xl - 7xl)
- **Body**: Regular weight for readability
- **Mono**: Code and technical text

### Spacing
- Consistent padding and margins using Tailwind's spacing scale
- Maximum content width: 7xl (80rem)
- Responsive padding: 4px to 8px on mobile, up to 32px on desktop

### Animations
- Smooth transitions (300ms duration)
- Scale effects on hover
- Opacity changes for reveals
- Shadow transitions for depth

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Connect your GitHub repository
# Push changes to main branch
# Vercel automatically builds and deploys
```

### Other Platforms
- **Netlify**: Connect repository and set build command to `npm run build`
- **Traditional Server**: Build with `npm run build` and deploy `.next` folder
- **Docker**: Create Dockerfile with Node.js base image

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# The app will automatically use the next available port
# Or manually specify: npm run dev -- -p 3002
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Slow Build Times
- Use Turbopack (enabled by default in Next.js 16)
- Avoid large imports
- Consider splitting large components

## 📄 License

This template is open source and available for commercial projects.

## 📞 Support

For questions or issues:
1. Check the official documentation links above
2. Review the component code for implementation details
3. Refer to Tailwind CSS documentation for styling

---

**Built with ❤️ for modern businesses**

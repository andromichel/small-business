# Copilot Instructions for Vertex Small Business Website

## Project Overview

This is a professional small business website built with Next.js 16, TypeScript, and Tailwind CSS. The project showcases modern web design principles with responsive components, smooth animations, and excellent user experience.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        - Root layout with metadata
│   ├── page.tsx          - Home page with all sections
│   ├── globals.css       - Global styles
│   └── favicon.ico       - Site icon
└── components/
    ├── Header.tsx        - Navigation bar
    ├── Hero.tsx          - Hero section
    ├── Services.tsx      - Services showcase
    ├── About.tsx         - About company
    ├── Testimonials.tsx  - Customer testimonials
    ├── CTA.tsx           - Call-to-action banner
    ├── Contact.tsx       - Contact form
    └── Footer.tsx        - Footer with links
```

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Code Quality**: ESLint
- **Fonts**: Geist font family via next/font

## Design System

### Color Palette
- Primary Gradient: `from-blue-600 to-purple-600`
- Backgrounds: Light grays and whites
- Text: Dark gray for body, darker for headings
- Accents: Yellow (ratings), Green (success)

### Components

All components follow these patterns:
1. `'use client'` directive for interactive components
2. Tailwind CSS for styling
3. Responsive design with mobile-first approach
4. Smooth transitions and hover effects

### Responiveness

- Mobile: 320px - 640px (sm breakpoint)
- Tablet: 641px - 1024px (md breakpoint)
- Desktop: 1025px+ (lg breakpoint)

## Important Guidelines for Future Development

### When Adding New Components
1. Create new files in `src/components/` directory
2. Use TypeScript with proper type annotations
3. Add `'use client'` at the top for interactive components
4. Import components in `src/app/page.tsx`
5. Use Tailwind CSS for all styling (no CSS modules or styled-components)

### When Modifying Existing Components
1. Maintain the existing color scheme and design system
2. Keep animations consistent (300ms transitions)
3. Preserve responsive behavior
4. Test on mobile, tablet, and desktop
5. Ensure form validations work properly

### Code Standards
- Use functional components with React hooks
- Prefer `const` for component declarations
- Use TypeScript interfaces for props
- Keep components focused and single-responsibility

### Styling Guidelines
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing (use Tailwind spacing scale)
- Use the established gradient and color palette
- Add `transition-all` for smooth interactions

### SEO & Metadata
- Update `src/app/layout.tsx` for global metadata
- Each page should have appropriate meta tags
- Use semantic HTML elements
- Include proper heading hierarchy (h1 → h2 → h3)

## Common Tasks

### Update Company Information
- Logo/Brand: `src/components/Header.tsx` and `src/components/Footer.tsx`
- Headlines: `src/components/Hero.tsx`
- Services: `src/components/Services.tsx`
- Contact Info: `src/components/Contact.tsx` and `src/components/Footer.tsx`

### Customize Colors
Edit the gradient colors in components or better yet, extend Tailwind config in `tailwind.config.ts`.

### Add New Sections
1. Create component in `src/components/NewSection.tsx`
2. Import in `src/app/page.tsx`
3. Add to the main layout
4. Ensure responsive design

### Update Testimonials
Edit the testimonials array in `src/components/Testimonials.tsx` with new customer data.

## Development Workflow

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Start production server
npm start
```

## Performance Considerations

- Images use Next.js Image component for optimization
- CSS is minified and tree-shaken in production
- Code splitting happens automatically
- Turbopack speeds up development builds
- Static generation for faster page loads

## Browser Support

The website supports:
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Graceful degradation for older browsers

## Deployment Notes

- **Vercel**: Recommended - automatic deployment on push
- **Docker**: Create Dockerfile with Node.js base
- **Traditional Server**: Build with `npm run build`, deploy `.next` folder
- **Environment Variables**: Use `.env.local` for sensitive config

## Accessibility

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Sufficient color contrast
- Form labels and error messages

## Testing Considerations

Before making changes:
1. Test on mobile devices (320px viewport)
2. Test on tablets (768px viewport)
3. Test on desktop (1024px+ viewport)
4. Verify all links and forms work
5. Check animations perform smoothly
6. Ensure no console errors

## Future Enhancement Ideas

1. Add blog section with dynamic content
2. Implement dark mode toggle
3. Add email automation for contact form
4. Create admin dashboard
5. Add multi-language support
6. Implement analytics
7. Add case studies section
8. Create service detail pages

## Questions or Issues?

Refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- Component code for implementation patterns
- React best practices and hooks documentation

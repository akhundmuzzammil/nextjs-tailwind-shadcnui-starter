# Modern Landing Page Design System

A beautiful, production-ready landing page built with **Next.js**, **Tailwind CSS**, and **shadcn/ui**. This project demonstrates a complete design system with global theming, light/dark mode, and clean, maintainable code.

## ✨ Features

- 🎨 **Global Design Tokens** - Change colors, spacing, fonts, and animations in one place
- 🌓 **Light/Dark Mode** - Persistent theme with smooth transitions
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ♿ **Accessible** - WCAG compliant with keyboard navigation
- ⚡ **Optimized** - Built on Next.js 16 with App Router and React Server Components
- 🎭 **Modern UI** - shadcn/ui components with Radix UI primitives
- 🔤 **Typography** - Optimized fonts via Next.js font system

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## 🎯 Customization

All styling is globally configurable via `src/app/globals.css`:

### Change Primary Color
```css
:root {
  --primary: oklch(0.5 0.2 250);  /* Your brand color */
}
```

### Adjust Border Radius
```css
:root {
  --radius: 1rem;  /* More or less rounded */
}
```

### Modify Animation Speed
```css
@theme inline {
  --duration-normal: 350ms;  /* Slower animations */
}
```

For complete customization guide, see [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global design tokens
│   ├── layout.tsx           # Root layout with theme provider
│   └── page.tsx             # Landing page
├── components/
│   ├── landing/             # Landing page sections
│   │   ├── navbar.tsx       # Navigation with theme toggle
│   │   ├── hero.tsx         # Hero section
│   │   ├── features.tsx     # Features grid
│   │   ├── cta.tsx          # Call-to-action
│   │   └── footer.tsx       # Footer
│   ├── theme-provider.tsx   # Theme context provider
│   ├── theme-toggle.tsx     # Light/dark mode switch
│   └── ui/                  # shadcn/ui components
```

## 🛠️ Tech Stack

- **Next.js 16** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Radix UI** - Unstyled, accessible component primitives
- **next-themes** - Theme management with persistence
- **Lucide React** - Beautiful icon library
- **TypeScript** - Type-safe development

## 📚 Documentation

- [Design System Guide](./DESIGN_SYSTEM.md) - Complete theming and customization docs
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

## 🎨 Design Philosophy

This project demonstrates a **centralized design system** where:

1. **All colors** are defined as CSS variables (OKLCH color space)
2. **All spacing** follows a consistent scale
3. **All animations** use global duration variables
4. **All components** reference global tokens via Tailwind utilities

Change once, apply everywhere. No hard-coded values in components.

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your own needs!

## 📄 License

MIT

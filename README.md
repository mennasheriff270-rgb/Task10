# NovaPulse - AI-Powered Analytics Platform

A modern, high-performance SaaS landing page built with React, showcasing an AI-powered analytics platform. Features a premium dark-mode aesthetic with glassmorphism, smooth scroll animations, and a fully responsive design.

## 🚀 Technologies Used

- **React** - Component-based UI library
- **Vite** - Next-generation frontend tooling and fast dev server
- **Framer Motion** - Production-ready animation library for smooth scrolling and entrance effects
- **Lucide React** - Beautiful and consistent icon set
- **Vanilla CSS** - Custom styling utilizing CSS Variables, Grid, and Flexbox (No heavy CSS frameworks used)

## ✨ Features

- **Premium Modern Design**: Dark theme with vibrant purple and blue gradient accents.
- **Scroll Animations**: Elements smoothly reveal themselves as the user scrolls down the page.
- **Glassmorphism**: Elegant translucent backgrounds with blur effects for the navigation bar and cards.
- **Responsive**: Fully adaptable layout that looks great on desktop, tablet, and mobile devices.
- **Interactive Elements**: Buttons with smooth hover states and functional smooth-scrolling navigation.

## 🛠️ Project Structure

```text
src/
├── components/          # Reusable React components
│   ├── CTA.jsx          # Call to Action section
│   ├── Features.jsx     # Bento-grid style features
│   ├── Footer.jsx       # Page footer with links
│   ├── Hero.jsx         # Main hero section with animated text
│   ├── Logos.jsx        # "Trusted by" company logos
│   ├── Navbar.jsx       # Sticky navigation with glassmorphism
│   ├── Preview.jsx      # Dashboard product screenshot
│   ├── Pricing.jsx      # Pricing tier cards
│   └── Testimonials.jsx # User reviews
├── App.jsx              # Main application assembling the components
├── index.css            # Global design system and custom styling
└── main.jsx             # React entry point
```

## 💻 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Open your terminal and navigate to the project directory:
   ```bash
   cd Task7
   ```

2. Install the necessary dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   ```text
   http://localhost:5173
   ```

## 📝 Scripts

- `npm run dev` - Starts the Vite development server.
- `npm run build` - Builds the app for production into the `dist` folder.
- `npm run preview` - Locally preview the production build.
- `npm run lint` - Run ESLint to catch code issues.

## 🎨 Design System

The core design tokens (colors, fonts, spacing) are managed via CSS Custom Properties (`:root`) in `src/index.css`. This makes it incredibly easy to re-theme the entire application simply by changing a few hex codes.

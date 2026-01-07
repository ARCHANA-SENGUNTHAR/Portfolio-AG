# 🎨 Archana Gurusamy - Portfolio Website

A modern, interactive portfolio website built with cutting-edge web technologies to showcase projects, skills, and professional achievements.

## [Live Website](https://archana-gurusamy.vercel.app/)

## ✨ Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Built-in theme toggle with light and dark modes using `next-themes`
- **Smooth Animations**: Engaging animations and transitions using Tailwind CSS and custom utilities
- **Dynamic Project Carousel**: Interactive carousel for displaying major and minor projects
- **Typing Animation**: Dynamic typing effect for role descriptions
- **Social Integration**: Quick links to LinkedIn, GitHub, and other social platforms
- **Contact Form**: Email integration using EmailJS for direct contact
- **Performance Optimized**: Built with Vite for fast development and production builds

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - UI library
- **TypeScript** - Type-safe development
- **Vite 5.4** - Build tool and development server
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Shadcn/ui** - High-quality UI component library

### State Management & Forms
- **React Router DOM** - Client-side routing
- **React Hook Form** - Efficient form management
- **TanStack React Query** - Data fetching and caching
- **Zod** - TypeScript-first schema validation

### UI Components & Animations
- **Radix UI** - Unstyled, accessible component primitives
- **Lucide React** - Beautiful icon library
- **Embla Carousel** - Lightweight carousel solution
- **Sonner** - Toast notifications
- **Tailwindcss Animate** - Animation utilities

### Tools & Utilities
- **EmailJS** - Email service integration
- **React Resizable Panels** - Draggable panel components
- **Date-fns** - Date utility library
- **Recharts** - Data visualization library
- **Class Variance Authority** - CSS utility management

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript linting support
- **PostCSS** - CSS transformations
- **Autoprefixer** - Vendor prefix automation

## 📁 Project Structure

```
src/
├── components/
│   ├── sections/
│   │   ├── HomeSection.tsx          # Hero section with avatar and intro
│   │   ├── AboutSection.tsx         # About me section
│   │   ├── ExperienceSection.tsx    # Work experience
│   │   ├── ExpertiseSection.tsx     # Skills and expertise
│   │   ├── AchievementsSection.tsx  # Achievements and awards
│   │   ├── SkillsSection.tsx        # Technical skills
│   │   ├── ProjectsSection.tsx      # Major and minor projects
│   │   ├── ContactSection.tsx       # Contact form
│   │   └── Projects/
│   │       ├── ProjectCarousel.tsx  # Dynamic project carousel
│   │       └── StackedCards.tsx     # Stacked card component
│   ├── ui/                          # Shadcn/ui components
│   ├── visual/
│   │   └── RippleBackground.tsx    # Animated background
│   ├── Navbar.tsx                   # Navigation bar
│   ├── SocialIcons.tsx              # Social media links
│   ├── ThemeToggle.tsx              # Dark/light mode toggle
│   ├── TypingAnimation.tsx          # Typing effect component
│   └── Loader.tsx                   # Loading indicator
├── hooks/
│   ├── useTheme.tsx                 # Theme management
│   ├── use-toast.ts                 # Toast notifications
│   └── use-mobile.tsx               # Mobile detection
├── lib/
│   └── utils.ts                     # Utility functions
├── pages/
│   ├── Index.tsx                    # Home page
│   └── NotFound.tsx                 # 404 page
├── assets/                          # Images and static files
├── App.tsx                          # Root component
├── main.tsx                         # Entry point
├── index.css                        # Global styles
└── vite-env.d.ts                   # Vite environment types
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 16.x or higher
- **npm** or **bun** package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ARCHANA-SENGUNTHAR/Portfolio-AG.git
cd Portfolio-AG
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
# or
bun run dev
```

The application will be available at `http://localhost:8080`

## 📜 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Build for development
npm run build:dev

# Preview production build locally
npm preview

# Run ESLint
npm run lint
```

## 🎯 Featured Projects

### Major Projects
1. **Javenture** - MERN-Driven Interactive Coding & Assessment Platform
   - Java MCQ assessments with real-time scoring
   - User analytics and admin dashboard

2. **CareerMate** - AI Powered Journal for University Students
   - Progress tracking and habit monitoring
   - Performance insights dashboard

3. **HarmonyHub** - Java Playlist Manager
   - MVC architecture with JDBC integration
   - Persistent storage with MySQL

### Minor Projects
1. **Table of Wonders** - Periodic Table Explorer
   - Interactive element exploration
   - Educational resource

2. **Utsav Bharat** - India's Festivals & Heritage
   - Festival calendar and cultural map
   - Interactive discovery platform

3. **Startonomics** - Startup Ecosystem Visualization
   - Data visualization for Asian startups
   - Innovation and employment insights

4. **Global Genesis** - Open-source Innovation Platform
   - FinTech, DeFi, and AI project showcase
   - Developer and researcher resource

## 🎨 Design Features

- **Gradient Text Effects**: Beautiful gradient text throughout the UI
- **Glass Morphism**: Modern glassmorphic design elements
- **Smooth Scrolling**: Parallax and smooth scroll animations
- **Custom Animations**: Bounce, fade-in, and slide-in effects
- **Responsive Typography**: Dynamic font sizing based on screen size

## 🌐 Deployment

The portfolio is configured for easy deployment to platforms like:
- **Netlify**
- **Vercel**
- **GitHub Pages**
- **AWS Amplify**

The build output is optimized and ready for production use.

## 📧 Contact

For inquiries or collaborations, feel free to reach out:
- **Email**: archana.gurusamy.tech@gmail.com
- **LinkedIn**: https://www.linkedin.com/in/archanagurusamy/
- **GitHub**: https://github.com/ARCHANA-SENGUNTHAR

## 📝 License

This project is personal portfolio and is not licensed for external use. All rights reserved.

## 🙏 Acknowledgments

- **Shadcn/ui** for the beautiful component library
- **Radix UI** for accessible component primitives
- **Tailwind CSS** for utility-first styling
- **Vite** for blazing fast build tooling

---

Made with ❤️ by **Archana Gurusamy**

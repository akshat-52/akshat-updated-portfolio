# Akshat Kumar - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features dark/light mode, smooth animations, and a professional design showcasing skills, experience, and projects.

## 🌟 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between themes with persistent preference storage
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Modern UI/UX**: Clean, professional design with intuitive navigation
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **SEO Optimized**: Meta tags and structured data for better search visibility
- **Performance Optimized**: Fast loading with optimized assets and lazy loading

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, Custom CSS Variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.16.0 or higher)
- npm (v10.8.1 or higher)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/akshat-portfolio.git
cd akshat-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📁 Project Structure

```
akshat-portfolio/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Layout.tsx
│   │   ├── Navigation.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx
│   ├── data/
│   │   └── profileData.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## 🎨 Customization

### Personal Information

Update your personal information in `src/data/profileData.ts`:

```typescript
export const profileData: ProfileData = {
  name: "Your Name",
  title: "Your Title",
  email: "your.email@example.com",
  linkedinUrl: "https://linkedin.com/in/your-profile",
  // ... other fields
};
```

### Theme Colors

Customize colors in `tailwind.config.js` and `src/index.css`:

```css
:root {
  --color-primary: #3b82f6;
  --color-secondary: #64748b;
  /* ... other variables */
}
```

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/App.tsx`
3. Update navigation in `src/components/Navigation.tsx`

## 📱 Sections

- **Hero**: Introduction with profile image and call-to-action buttons
- **About**: Personal story, values, and interests
- **Experience**: Professional work history with timeline
- **Skills**: Interactive skills showcase with proficiency levels
- **Projects**: Portfolio of work with filtering and links
- **Contact**: Contact form and social media links

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default settings

### Other Platforms

The built files in `dist/` can be deployed to any static hosting service:
- Netlify
- GitHub Pages
- AWS S3
- Firebase Hosting

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Code Style

This project uses:
- ESLint for code linting
- TypeScript for type safety
- Prettier for code formatting (recommended)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/your-username/akshat-portfolio/issues).

## 📞 Contact

Akshat Kumar - [LinkedIn](https://www.linkedin.com/in/akshat-kumar-3221ab203/) - akshatsatyam52@gmail.com

Project Link: [https://github.com/akshat-52/akshat-portfolio](https://github.com/akshat-52/akshat-portfolio)

---

⭐ Star this repo if you found it helpful!

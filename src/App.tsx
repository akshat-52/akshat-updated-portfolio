import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
// Import test utils for development
import './utils/testUtils';

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <div className="min-h-screen">
          {/* Hero Section */}
          <Hero />

          {/* About Section */}
          <About />

          {/* Experience Section */}
          <Experience />

          {/* Skills Section */}
          <Skills />

          {/* Education Section */}
          <Education />

          {/* Projects Section */}
          <Projects />

          {/* Contact Section */}
          <Contact />

          {/* Footer */}
          <footer className="bg-slate-900 dark:bg-slate-950 text-white py-8">
            <div className="container mx-auto px-4 text-center">
              <p className="text-slate-300">
                © 2025 Akshat Kumar. Built with React, TypeScript, and Tailwind CSS.
              </p>
              <p className="text-slate-400 text-sm mt-2">
                Designed and developed with ❤️
              </p>
            </div>
          </footer>
        </div>
      </Layout>
    </ThemeProvider>
  );
}

export default App;

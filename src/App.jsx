import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import Projects from '@/components/Projects';
import GithubContributions from '@/components/GithubContributions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProviderWrapper } from '@/components/ThemeProvider';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import ScrollToTop from '@/components/ui/ScrollToTop';

function App() {
  return (
    <ThemeProviderWrapper defaultTheme="dark" storageKey="vite-ui-theme">
      <Helmet>
        <title>Shaban shaikh - Flutter Developer Portfolio</title>
        <meta name="description" content="Professional portfolio of Shaban shaikh, a Flutter developer with 1 year experience at Asecnsify Technology Kolhapur. Specialized in Flutter web and app development, Firebase, and Cloudinary." />
      </Helmet> 
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <AnimatedBackground />
        <Header />
        <main>
          <Hero />
           <Projects />
          <GithubContributions />
          <Skills />
          <About />
          <Experience />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        <Toaster />
        <ScrollToTop />
      </div>
    </ThemeProviderWrapper>
  );
}

export default App;
import React, { lazy, Suspense, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
const About = lazy(() => import('@/components/About'));
const Skills = lazy(() => import('@/components/Skills'));
const Experience = lazy(() => import('@/components/Experience'));
const Certifications = lazy(() => import('@/components/Certifications'));
const Projects = lazy(() => import('@/components/Projects'));
const GithubContributions = lazy(() => import('@/components/GithubContributions'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));
import { Toaster } from '@/components/ui/toaster';
import { ThemeProviderWrapper } from '@/components/ThemeProvider';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import ScrollToTop from '@/components/ui/ScrollToTop';

// Keeps the page height steady while a section's code loads.
const SectionFallback = () => <div style={{ minHeight: '60vh' }} aria-hidden="true" />;

function App() {
  // Sections load as separate chunks so the first paint is fast; fetch the rest as soon as the browser is idle.
  useEffect(() => {
    const preload = () => {
      import('@/components/Projects');
      import('@/components/GithubContributions');
      import('@/components/Skills');
      import('@/components/About');
      import('@/components/Certifications');
      import('@/components/Experience');
      import('@/components/Contact');
      import('@/components/Footer');
    };
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(preload, { timeout: 2500 }) : setTimeout(preload, 1500);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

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
          <Suspense fallback={<SectionFallback />}>
            <Projects />
            <GithubContributions />
            <Skills />
            <About />
            <Certifications />
            <Experience />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <Toaster />
        <ScrollToTop />
      </div>
    </ThemeProviderWrapper>
  );
}

export default App;
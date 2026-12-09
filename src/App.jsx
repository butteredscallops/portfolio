import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { BeyondCodeSection } from './components/BeyondCodeSection';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { Toast } from './components/Toast';
import { profile } from './data/portfolio';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('tgz-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [copied, setCopied] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('tgz-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: open mailto if clipboard access is completely blocked
      window.location.href = `mailto:${profile.email}`;
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] transition-colors duration-200 dark:bg-[#111113] dark:text-[#F4F4F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-zinc-950 focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-white dark:focus:bg-zinc-100 dark:focus:text-zinc-950"
      >
        Skip to content
      </a>

      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <AchievementsSection />
        <BeyondCodeSection />
      </main>

      <ContactFooter copied={copied} onCopyEmail={handleCopyEmail} />

      <Toast visible={copied} message="Copied!" />
    </div>
  );
}

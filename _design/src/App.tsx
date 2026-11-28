import {useEffect, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {VStack} from '@astryxdesign/core/Layout';
import {siteTheme} from './theme';
import {Nav} from './components/Nav';
import {Footer} from './components/Footer';
import {Hero} from './sections/Hero';
import {About} from './sections/About';
import {Experience} from './sections/Experience';
import {Projects} from './sections/Projects';
import {Recommendations} from './sections/Recommendations';
import {Contact} from './sections/Contact';
import {useSectionNav} from './sections/useSectionNav';

type Mode = 'light' | 'dark';

function initialMode(): Mode {
  // Server-side / prerender: no window, so start from the static default.
  if (typeof window === 'undefined') return 'light';
  const fromUrl = new URLSearchParams(window.location.search).get('mode');
  if (fromUrl === 'light' || fromUrl === 'dark') return fromUrl;
  const stored = window.localStorage.getItem('ag-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function App() {
  const [mode, setMode] = useState<Mode>(initialMode);
  const {refs, scrollTo} = useSectionNav();

  useEffect(() => {
    window.localStorage.setItem('ag-theme', mode);
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  return (
    <Theme theme={siteTheme} mode={mode}>
      <VStack
        gap={0}
        style={{minHeight: '100vh', background: 'var(--color-background-body)'}}>
        <Nav
          mode={mode}
          onToggleMode={() => setMode(m => (m === 'light' ? 'dark' : 'light'))}
          onNavigate={scrollTo}
        />
        <Hero />
        <About sectionRef={refs.about} />
        <Experience sectionRef={refs.experience} />
        <Projects sectionRef={refs.work} />
        <Recommendations sectionRef={refs.reviews} />
        <Contact sectionRef={refs.contact} />
        <Footer onContact={() => scrollTo('contact')} />
      </VStack>
    </Theme>
  );
}

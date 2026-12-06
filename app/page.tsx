'use client';

import React, { useCallback, useState } from 'react';
import { Preloader } from '@/components/Preloader';
import { CustomCursor } from '@/components/CustomCursor';
import { Header } from '@/components/Header';
import { FullscreenMenu } from '@/components/FullscreenMenu';
import { HeroSection } from '@/components/HeroSection';
import { ManifestoSection } from '@/components/ManifestoSection';
import { BeanJourneySection } from '@/components/BeanJourneySection';
import { ScrollMarquee } from '@/components/ScrollMarquee';
import { MenuHorizontalSection } from '@/components/MenuHorizontalSection';
import { StatsSection } from '@/components/StatsSection';
import { AtmosphereSection } from '@/components/AtmosphereSection';
import { ReviewsAndCTA } from '@/components/ReviewsAndCTA';
import { Footer } from '@/components/Footer';
import { useLenisScroll } from '@/hooks/useLenisScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function HomePage() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const { velocityRef } = useLenisScroll(reducedMotion || isMenuOpen);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />

      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
      />

      <FullscreenMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      <main className="relative z-10 overflow-x-clip">
        <HeroSection readyToAnimate={preloaderDone} />
        <ManifestoSection />
        <BeanJourneySection />
        <ScrollMarquee velocityRef={velocityRef} />
        <MenuHorizontalSection />
        <StatsSection />
        <AtmosphereSection />
        <ReviewsAndCTA />
      </main>

      <Footer />
    </>
  );
}


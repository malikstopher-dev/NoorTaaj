'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import LuxuryLoader from '@/components/Loader/LuxuryLoader'
import Navigation from '@/components/UI/Navigation'
import HeroSection from '@/components/Hero/HeroSection'
import StorySection from '@/components/Sections/StorySection'
import MenuSection from '@/components/Sections/MenuSection'
import ChefSection from '@/components/Sections/ChefSection'
import EventsSection from '@/components/Sections/EventsSection'
import DessertSection from '@/components/Sections/DessertSection'
import GallerySection from '@/components/Sections/GallerySection'
import TestimonialsSection from '@/components/Sections/TestimonialsSection'
import ReservationSection from '@/components/Sections/ReservationSection'
import LocationSection from '@/components/Sections/LocationSection'
import Footer from '@/components/UI/Footer'
import CustomCursor from '@/components/UI/CustomCursor'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LuxuryLoader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <main>
          <CustomCursor />
          <Navigation />
          <HeroSection />
          <StorySection />
          <DessertSection />
          <MenuSection />
          <ChefSection />
          <EventsSection />
          <GallerySection />
          <TestimonialsSection />
          <ReservationSection />
          <LocationSection />
          <Footer />
        </main>
      )}
    </>
  )
}

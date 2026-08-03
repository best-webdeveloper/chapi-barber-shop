'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Scissors, Database } from 'lucide-react'
import { useContent } from '@/hooks/use-content'
import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { About } from '@/components/site/about'
import { Services } from '@/components/site/services'
import { Amenities } from '@/components/site/amenities'
import { Gallery } from '@/components/site/gallery'
import { Celebrities } from '@/components/site/celebrities'
import { Videos } from '@/components/site/videos'
import { Testimonials } from '@/components/site/testimonials'
import { CTA } from '@/components/site/cta'
import { Contact } from '@/components/site/contact'
import { FAQSection } from '@/components/site/faq-section'
import { PWAInstall } from '@/components/site/pwa-install'
import { LogoShowcase } from '@/components/site/logo-showcase'
import { ProcessSection } from '@/components/site/process-section'
import { Team } from '@/components/site/team'
import { Offers } from '@/components/site/offers'
import { BeforeAfter } from '@/components/site/before-after'
import { Achievements } from '@/components/site/achievements'
import { ReviewForm } from '@/components/site/review-form'
import { LoadingScreen } from '@/components/site/loading-screen'
import { Footer } from '@/components/site/footer'
import { BookingDialog } from '@/components/site/booking-dialog'
import { ScrollProgress } from '@/components/site/scroll-progress'
import { MarqueeStrip } from '@/components/site/marquee-strip'
import { FloatingActionButton } from '@/components/site/floating-action-button'
import { CursorGlow } from '@/components/site/cursor-glow'
import { AdminLogin } from '@/components/admin/admin-login'
import { AdminPanel } from '@/components/admin/admin-panel'

export default function Home() {
  const { content, loading, refresh } = useContent()
  const [bookingOpen, setBookingOpen] = useState(false)
  const [adminLoginOpen, setAdminLoginOpen] = useState(false)
  const [adminPanelOpen, setAdminPanelOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)

  // Keyboard shortcut for admin: Ctrl+Shift+A
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault()
        setAdminLoginOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleAdminTrigger = () => {
    setAdminLoginOpen(true)
  }

  const handleLoginSuccess = () => {
    setAdminLoginOpen(false)
    setAdminPanelOpen(true)
  }

  const handleContentChanged = () => {
    refresh()
  }

  if (loading || !content) {
    return <LoadingScreen />
  }

  const s = content.settings

  // Database not set up yet (first deploy). Show a setup banner instead of an
  // empty site. The user clicks the button to run /api/setup which creates the
  // tables + seeds initial content.
  if (content.setupNeeded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-charcoal-deep p-4">
        <div className="max-w-md w-full rounded-3xl glass-dark border border-bronze/25 card-premium-dark p-8 text-center">
          <div className="h-16 w-16 rounded-2xl bg-bronze/15 border border-bronze/30 flex items-center justify-center mx-auto mb-5">
            <Scissors className="h-8 w-8 text-bronze" />
          </div>
          <h2 className="font-display font-bold text-2xl text-stone-50 mb-2">
            Almost there!
          </h2>
          <p className="text-sm text-stone-400 leading-relaxed mb-6">
            Your website is deployed, but the database hasn&apos;t been set up yet.
            Click below to create the tables and seed the initial content.
          </p>
          <a
            href="/api/setup"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold transition-colors"
          >
            <Database className="h-4 w-4" />
            Set Up Database
          </a>
          <p className="text-xs text-stone-600 mt-4">
            This creates all tables and fills them with starter content.
            It takes about 10 seconds.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CursorGlow />
      <ScrollProgress />

      <Navbar
        logo={s.mainLogo || ''}
        secondLogo={s.secondLogo || ''}
        siteName={s.siteName || 'CHAPI'}
        siteSubtitle={s.siteSubtitle}
        phone={s.phone || ''}
        onBookClick={() => setBookingOpen(true)}
      />

      <main className="flex-1">
        <Hero
          badge={s.heroBadge || ''}
          title={s.heroTitle || 'CHAPI BARBER SHOP'}
          subtitle={s.heroSubtitle || ''}
          description={s.heroDescription || ''}
          phone={s.phone || ''}
          priceRange={s.priceRange || ''}
          logo={s.mainLogo || ''}
          secondLogo={s.secondLogo || ''}
          onBookClick={() => setBookingOpen(true)}
        />

        <MarqueeStrip variant="bronze" items={s.marqueeItems?.split(',').map((i) => i.trim()).filter(Boolean)} />

        <Offers
          offers={content.offers}
          title={s.offersTitle || 'Special Offers'}
          subtitle={s.offersSubtitle || ''}
          ctaText={s.offersCtaText}
          onBookClick={() => setBookingOpen(true)}
        />

        <About
          owner={content.owner}
          aboutTitle={s.aboutTitle || ''}
          aboutSubtitle={s.aboutSubtitle || ''}
          stats={{
            clients: s.statsClients || '',
            clientsLabel: s.statsClientsLabel || '',
            years: s.statsYears || '',
            yearsLabel: s.statsYearsLabel || '',
            celebs: s.statsCelebs || '',
            celebsLabel: s.statsCelebsLabel || '',
            rating: s.statsRating || '',
            ratingLabel: s.statsRatingLabel || '',
          }}
        />

        <Services
          services={content.services}
          title={s.servicesTitle || ''}
          subtitle={s.servicesSubtitle || ''}
          onBookClick={() => setBookingOpen(true)}
        />

        <MarqueeStrip variant="dark" items={s.marqueeItems?.split(',').map((i) => i.trim()).filter(Boolean)} />

        <Amenities
          amenities={content.amenities}
          title={s.amenitiesTitle || ''}
          subtitle={s.amenitiesSubtitle || ''}
        />

        <ProcessSection
          title={s.processTitle}
          subtitle={s.processSubtitle}
          step1Title={s.processStep1Title}
          step1Desc={s.processStep1Desc}
          step2Title={s.processStep2Title}
          step2Desc={s.processStep2Desc}
          step3Title={s.processStep3Title}
          step3Desc={s.processStep3Desc}
          step4Title={s.processStep4Title}
          step4Desc={s.processStep4Desc}
        />

        <Team
          barbers={content.barbers}
          title={s.teamTitle || 'Meet the Team'}
          subtitle={s.teamSubtitle || ''}
          followLabel={s.teamFollowLabel}
        />

        <Gallery
          images={content.gallery}
          title={s.galleryTitle || ''}
          subtitle={s.gallerySubtitle || ''}
        />

        <BeforeAfter
          title={s.beforeAfterTitle || 'Before & After'}
          subtitle={s.beforeAfterSubtitle || 'Drag to see the Chapi difference'}
          transformations={content.transformations}
        />

        <Achievements
          achievements={content.achievements}
          title={s.achievementsTitle}
          subtitle={s.achievementsSubtitle}
          stats={{
            clients: s.statsClients || '',
            clientsLabel: s.statsClientsLabel || '',
            years: s.statsYears || '',
            yearsLabel: s.statsYearsLabel || '',
            celebs: s.statsCelebs || '',
            celebsLabel: s.statsCelebsLabel || '',
            rating: s.statsRating || '',
            ratingLabel: s.statsRatingLabel || '',
          }}
        />

        <Celebrities
          celebrities={content.celebrities}
          title={s.celebritiesTitle || ''}
          subtitle={s.celebritiesSubtitle || ''}
        />

        <Videos
          videos={content.videos}
          title={s.videosTitle || ''}
          subtitle={s.videosSubtitle || ''}
          followText={s.videosFollowText}
          shopTiktok={s.shopTiktok}
        />

        <Testimonials
          testimonials={content.testimonials}
          title={s.testimonialsTitle}
          subtitle={s.testimonialsSubtitle}
          onLeaveReview={() => setReviewOpen(true)}
        />

        <CTA
          title={s.ctaTitle || ''}
          subtitle={s.ctaSubtitle || ''}
          buttonText={s.ctaButtonText}
          phone={s.phone || ''}
          onBookClick={() => setBookingOpen(true)}
        />

        <FAQSection
          faqs={content.faqs}
          title={s.faqTitle || 'Frequently Asked Questions'}
          subtitle={s.faqSubtitle || ''}
        />

        <PWAInstall
          logo={s.mainLogo || ''}
          siteName={s.siteName}
          pwaTagline={s.pwaTagline}
          pwaFeature1={s.pwaFeature1}
          pwaFeature2={s.pwaFeature2}
          pwaFeature3={s.pwaFeature3}
          pwaInstallBtn={s.pwaInstallBtn}
          pwaInstalledText={s.pwaInstalledText}
          pwaInstallingText={s.pwaInstallingText}
          pwaIosInstructions={s.pwaIosInstructions}
          pwaAndroidInstructions={s.pwaAndroidInstructions}
        />

        <LogoShowcase
          logo={s.mainLogo || ''}
          downloadText={s.logoDownloadText}
          caption={s.logoCaption}
        />

        <Contact
          title={s.contactTitle || ''}
          subtitle={s.contactSubtitle || ''}
          phone={s.phone || ''}
          address={s.address || ''}
          addressShort={s.addressShort || ''}
          openingHours={content.openingHours}
          callToBookLabel={s.contactCallToBook}
          callToBookDesc={s.contactCallToBookDesc}
          openingHoursLabel={s.contactOpeningHours}
          openingHoursDesc={s.contactOpeningHoursDesc}
          todayLabel={s.contactTodayLabel}
          closedLabel={s.contactClosedLabel}
          tipLabel={s.contactTipLabel}
          tipText={s.contactTipText}
          instagram={s.shopInstagram || content.owner?.instagram}
          tiktok={s.shopTiktok || content.owner?.tiktok}
          logo={s.mainLogo || ''}
        />
      </main>

      <Footer
        logo={s.mainLogo || ''}
        secondLogo={s.secondLogo || ''}
        siteName={s.siteName || 'CHAPI Barber Shop'}
        siteSubtitle={s.siteSubtitle}
        phone={s.phone || ''}
        address={s.address || ''}
        footerText={s.footerText || ''}
        footerExploreLabel={s.footerExploreLabel}
        footerGetInTouchLabel={s.footerGetInTouchLabel}
        instagram={content.owner?.instagram}
        tiktok={content.owner?.tiktok}
        shopInstagram={s.shopInstagram}
        shopTiktok={s.shopTiktok}
        shopYoutube={s.shopYoutube}
        onAdminTrigger={handleAdminTrigger}
      />

      {/* Single floating action button — replaces all overlapping widgets */}
      <FloatingActionButton phone={s.phone || ''} />

      {/* Modals */}
      <BookingDialog
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        phone={s.phone || ''}
        address={s.address || ''}
        services={content.services}
        barbers={content.barbers}
      />

      <ReviewForm
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
      />

      <AdminLogin
        open={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      <AdminPanel
        open={adminPanelOpen}
        onClose={() => setAdminPanelOpen(false)}
        content={content}
        onContentChanged={handleContentChanged}
        onLogout={() => {
          setAdminPanelOpen(false)
          refresh()
        }}
      />
    </div>
  )
}

/**
 * UI translations for the Chapi Barber Shop site.
 * Currently supports English (en) and Amharic (am).
 * Content from the DB (services, gallery, etc.) stays in its original language;
 * these translations cover the static UI strings (buttons, section eyebrows, labels).
 */

export type Locale = 'en' | 'am'

export const translations = {
  en: {
    // Nav
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      team: 'Team',
      gallery: 'Gallery',
      celebrities: 'Celebrities',
      videos: 'Videos',
      contact: 'Contact',
      bookNow: 'Book Now',
    },
    // Common
    common: {
      bookYourCut: 'Book Your Cut',
      viewOurWork: 'View Our Work',
      callNow: 'Call',
      scroll: 'Scroll',
      loading: 'Loading...',
      madeWith: 'Made with',
      inHawassa: 'in Hawassa',
      allRightsReserved: 'All rights reserved',
      explore: 'Explore',
      getInTouch: 'Get in Touch',
      followJourney: 'Follow the Journey',
      dailyCuts: 'Daily cuts, behind the scenes, and more.',
      quickInfo: 'Quick info',
      walkinsWelcome: 'Walk-ins welcome',
      open7days: 'Open 7 days a week',
      stillHaveQuestions: 'Still have questions?',
      getInTouchLink: 'Get in touch with us',
      backToTop: 'Back to top',
      bookViaWhatsApp: 'Book via WhatsApp',
      changeAccent: 'Change accent color',
    },
    // Section eyebrows
    eyebrows: {
      pricing: 'Pricing',
      portfolio: 'Portfolio',
      starClients: 'Star Clients',
      tiktok: 'TikTok',
      testimonials: 'Testimonials',
      questions: 'Questions',
      howItWorks: 'How It Works',
      deals: 'Deals',
      theCrew: 'The Crew',
      theExperience: 'The Experience',
      transformations: 'Transformations',
      achievements: 'Achievements',
      findUs: 'Find Us',
    },
    // Hero
    hero: {
      rating: '4.9 Rating',
      from: 'From',
      hawassa: 'Hawassa',
    },
    // Services
    services: {
      from: 'From',
      birr: 'birr',
      popular: 'POPULAR',
      bookThisSection: 'Book This Section',
      finalPricingNote: 'Final pricing depends on style and service. Walk-ins welcome — call ahead to skip the wait.',
      features: {
        expertBarbers: 'Expert master barbers',
        premiumProducts: 'Premium grooming products',
        priorityBooking: 'Priority booking',
        walkinsWelcome: 'Walk-ins welcome',
        privateLuxury: 'Private luxury space',
        relaxedAtmosphere: 'Relaxed atmosphere',
      },
    },
    // Gallery
    gallery: {
      allWork: 'All Work',
      featured: 'Featured',
      loadMore: 'Load more',
    },
    // Process
    process: {
      step1Title: 'Reach Out',
      step1Desc: 'Call us or message us. Tell us what you\'re after — we\'ll find your perfect slot.',
      step2Title: 'Arrive & Relax',
      step2Desc: 'Come in, grab a seat, maybe play some pool. The wait is part of the fun at Chapi.',
      step3Title: 'The Cut',
      step3Desc: 'Sit back as our master barbers craft your look with precision and care. Every detail matters.',
      step4Title: 'Leave Fresh',
      step4Desc: 'Walk out feeling like the best version of yourself. Always fun, always happy — every time.',
    },
    // Before & After
    beforeAfter: {
      before: 'Before',
      after: 'After',
      dragInstruction: 'Drag the slider to reveal the transformation',
    },
    // Achievements
    achievements: {
      title: 'By The Numbers',
      subtitle: 'A track record built on precision, trust, and happy clients',
    },
    // Celebrities
    celebrities: {
      quote: 'A cut above the rest — Chapi delivers every time.',
    },
    // Videos
    videos: {
      watchOnTikTok: 'Watch on TikTok',
      watchFullVideo: 'Watch full video',
      followUs: 'Follow us on TikTok',
    },
    // Testimonials
    testimonials: {
      title: 'What Clients Say',
      subtitle: 'Real words from real people who trust Chapi with their look',
      leaveReviewPrompt: 'Been to Chapi recently? We\'d love to hear from you.',
      leaveReview: 'Leave a Review',
    },
    // Review form
    reviewForm: {
      title: 'Share Your Experience',
      subtitle: 'We\'d love to hear about your visit',
      thankYou: 'Thank You!',
      reviewReceived: 'Review received',
      yourRating: 'Your Rating',
      yourName: 'Your Name',
      howDoYouKnowUs: 'How do you know us? (optional)',
      yourReview: 'Your Review',
      submitReview: 'Submit Review',
      moderatedBeforePublic: 'Reviews are moderated before appearing publicly',
      thankYouMsg: 'Your review has been received. It will appear on our site after a quick review by our team — usually within a few hours.',
      done: 'Done',
    },
    // CTA
    cta: {
      bookAppointment: 'Book Your Appointment',
    },
    // FAQ
    faq: {
      stillHaveQuestions: 'Still have questions?',
    },
    // Contact
    contact: {
      ourLocation: 'Our Location',
      getDirections: 'Get Directions',
      callToBook: 'Call to Book',
      callToBookDesc: 'Walk-ins welcome, but calling ahead saves you the wait.',
      openingHours: 'Opening Hours',
      openingHoursDesc: 'We\'re here for you seven days a week',
      today: 'Today',
      closed: 'Closed',
      tip: 'Tip:',
      tipText: 'Fridays and Saturdays are our busiest — book ahead to secure your slot.',
    },
    // Booking dialog
    booking: {
      title: 'Book Your Cut',
      selectSubtitle: 'Choose your section to begin',
      detailsTitle: 'Your Details',
      successTitle: 'Request Sent!',
      successSubtitle: 'We\'ll be in touch shortly',
      yourName: 'Your Name',
      phoneNumber: 'Phone Number',
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time',
      notes: 'Notes (optional)',
      notesPlaceholder: 'Anything specific? Style, barber preference, etc.',
      sendBooking: 'Send Booking Request',
      sending: 'Sending...',
      back: 'Back',
      continue: 'Continue',
      preferToCall: 'Prefer to call? We\'re here 7 days a week',
      successMsg: 'Your booking request for {service} has been received. We\'ll call you at {phone} to confirm your appointment.',
      needToReach: 'Need to reach us? Call',
    },
    // Footer
    footer: {
      explore: 'Explore',
    },
  },

  am: {
    // Nav - Amharic
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኛ',
      services: 'አገልግሎቶች',
      team: 'ቡድን',
      gallery: 'ስራዎቻችን',
      celebrities: 'ታዋቂ ሰዎች',
      videos: 'ቪዲዮዎች',
      contact: 'አግኙን',
      bookNow: 'ይያዙ',
    },
    common: {
      bookYourCut: 'ቀጥታ ይያዙ',
      viewOurWork: 'ስራዎቻችንን ይዩ',
      callNow: 'ይደውሉ',
      scroll: 'ወደታች',
      loading: 'በመጫን ላይ...',
      madeWith: 'ተሰራ በ',
      inHawassa: 'በሐዋሳ',
      allRightsReserved: 'መብቱ በህግ የተጠበቀ ነው',
      explore: 'ይመልከቱ',
      getInTouch: 'አግኙን',
      followJourney: 'ይከታተሉን',
      dailyCuts: 'የቅርብ ጊዜ ስራዎች እና ሌሎችም።',
      quickInfo: 'ፈጣን መረጃ',
      walkinsWelcome: 'ያለ ቀጠሮ መምጣት ይቻላል',
      open7days: 'ሰባት ቀናት ክፍት ነው',
      stillHaveQuestions: 'ጥያቄ አሎት?',
      getInTouchLink: 'አግኙን',
      backToTop: 'ወደ ላይ ይመለሱ',
      bookViaWhatsApp: 'በWhatsApp ይያዙ',
      changeAccent: 'ቀለም ይቀይሩ',
    },
    eyebrows: {
      pricing: 'ዋጋ',
      portfolio: 'ስራዎች',
      starClients: 'ኮከብ ደንበኞች',
      tiktok: 'TikTok',
      testimonials: 'አስተያየቶች',
      questions: 'ጥያቄዎች',
      howItWorks: 'እንዴት እንደሚሰራ',
      deals: 'ቅናሾች',
      theCrew: 'ቡድናችን',
      theExperience: 'ልምድ',
      transformations: 'ለውጦች',
      achievements: 'ስኬቶች',
      findUs: 'አድራሻ',
    },
    hero: {
      rating: '4.9 ደረጃ',
      from: 'ጀምሮ',
      hawassa: 'ሐዋሳ',
    },
    services: {
      from: 'ጀምሮ',
      birr: 'ብር',
      popular: 'ተወዳጅ',
      bookThisSection: 'ይህን ይያዙ',
      finalPricingNote: 'የመጨረሻ ዋጋ በስታይል እና አገልግሎት ይወሰናል። ያለ ቀጠሮ መምጣት ይቻላል — ለመጠበቅ ደውሉ።',
      features: {
        expertBarbers: 'ባለሙያ ሸበሮች',
        premiumProducts: 'ከፍተኛ ጥራት ምርቶች',
        priorityBooking: 'ቅድሚያ ቀጠሮ',
        walkinsWelcome: 'ያለ ቀጠሮ መምጣት',
        privateLuxury: 'የግል የመዝነኛ ቦታ',
        relaxedAtmosphere: 'ዘና የሚያደርግ አየር',
      },
    },
    gallery: {
      allWork: 'ሁሉም ስራ',
      featured: 'ተመራጭ',
      loadMore: 'ተጨማሪ አሳይ',
    },
    process: {
      step1Title: 'ያግኙን',
      step1Desc: 'ደውሉልን ወይም በWhatsApp ይጻፉልን። ምን እንደሚፈልጉ ይንገሩን — ትክክለኛ ቀጠሮ እናገኝልዎታለን።',
      step2Title: 'ይምጡ እና ይዕረፉ',
      step2Desc: 'ይግቡ፣ ይቀመጡ፣ ሊሆን ይችላል ፖል ይጫወቱ። መጠበቅ በቻፒ ደስታ ነው።',
      step3Title: 'እየተቆረጠ',
      step3Desc: 'ባለሙያ ሸበሮቻችን በትክክል እና በጥንቃቄ እይታዎን እስኪፈጥሩ ይቀመጡ። እያንዳንዱ ዝርዝር ጠቃሚ ነው።',
      step4Title: 'በደስታ ይውጡ',
      step4Desc: 'እንደ ራስዎ ምርጥ እትም ሆነው ይውጡ። ሁሌም ደስታ፣ ሁሌም ደስታ — ሁልጊዜ።',
    },
    beforeAfter: {
      before: 'ከዚህ በፊት',
      after: 'ከዚህ በኋላ',
      dragInstruction: 'ለውጡን ለማየት ስላይደርጉ',
    },
    achievements: {
      title: 'በቁጥር',
      subtitle: 'በትክክል፣ በመተማመን እና በደስተኛ ደንበኞች የተገነባ የስኬት ታሪክ',
    },
    celebrities: {
      quote: 'ከሁሉም በላይ — ቻፒ ሁልጊዜ ያበረከታል።',
    },
    videos: {
      watchOnTikTok: 'በTikTok ይዩ',
      watchFullVideo: 'ሙሉ ቪዲዮ ይዩ',
      followUs: 'በTikTok ይከታተሉን',
    },
    testimonials: {
      title: 'ደንበኞች ምን ይላሉ',
      subtitle: 'ቻፒን በመልክዓ ምድራቸው የሚያምኑ እውነተኛ ሰዎች እውነተኛ ቃላት',
      leaveReviewPrompt: 'በቅርቡ ወደ ቻፒ መጥተዋል? ከእርስዎ ልንሰማ ብንፈልግ።',
      leaveReview: 'አስተያየት ይስጡ',
    },
    reviewForm: {
      title: 'ልምድዎን ያጋሩ',
      subtitle: 'ስለ ጉብኝትዎ ልንሰማ ብንፈልግ',
      thankYou: 'እናመሰግናለን!',
      reviewReceived: 'አስተያየት ደርሷል',
      yourRating: 'ደረጃዎ',
      yourName: 'ስምዎ',
      howDoYouKnowUs: 'እንዴት ወደኛ መጣችሁ? (አማራጭ)',
      yourReview: 'አስተያየትዎ',
      submitReview: 'አስተያየት ላኩ',
      moderatedBeforePublic: 'አስተያየቶች ለህዝብ ከመታየታቸው በፊት ይገመገማሉ',
      thankYouMsg: 'አስተያየትዎ ደርሷል። በቡድናችን ከፍተኛ ግምገማ በኋላ — በተለምዶ በጥቂት ሰዓታት ውስጥ በድረ-ገጻችን ላይ ይታያል።',
      done: 'ተጠናቋል',
    },
    cta: {
      bookAppointment: 'ቀጠሮ ይያዙ',
    },
    faq: {
      stillHaveQuestions: 'ጥያቄ አሎት?',
    },
    contact: {
      ourLocation: 'አድራሻችን',
      getDirections: 'አቅጣጫ ያግኙ',
      callToBook: 'ለመያዝ ደውሉ',
      callToBookDesc: 'ያለ ቀጠሮ መምጣት ይቻላል፣ ግን ቀደምት ማድረግ መጠበቅን ያስወግዳል።',
      openingHours: 'የመክፈቻ ሰዓታት',
      openingHoursDesc: 'ሰባት ቀናት እንድናገለግልዎ እንከናወናለን',
      today: 'ዛሬ',
      closed: 'ዝግ ነው',
      tip: 'ምክር:',
      tipText: 'አርብ እና ቅዳሜ በጣም ስለምንጨነቅ ነው — ቀጠሮዎን ለማረጋገጥ ቀደም ብለው ይያዙ።',
    },
    booking: {
      title: 'ቀጥታ ይያዙ',
      selectSubtitle: 'ለመጀመር ክፍልዎን ይምረጡ',
      detailsTitle: 'ዝርዝር መረጃ',
      successTitle: 'ጥያቄ ተልኳል!',
      successSubtitle: 'በቅርቡ እንገናኛለን',
      yourName: 'ስምዎ',
      phoneNumber: 'ስልክ ቁጥር',
      preferredDate: 'የሚመርጡት ቀን',
      preferredTime: 'የሚመርጡት ሰዓት',
      notes: 'ማስታወሻ (አማራጭ)',
      notesPlaceholder: 'የሚፈልጉት ስታይል፣ የሸበር ምርጫ፣ ወዘተ...',
      sendBooking: 'የቀጠሮ ጥያቄ ላኩ',
      sending: 'በመላክ ላይ...',
      back: 'ወደ ኋላ',
      continue: 'ቀጥል',
      preferToCall: 'ማድረግ ይፈልጋሉ? ሰባት ቀናት እያለን ነው',
      successMsg: 'ለ{service} የቀጠሮ ጥያቄዎ ደርሷል። ቀጠሮዎን ለማረጋገጥ በ{phone} እንደውልዎታለን።',
      needToReach: 'ለመድረስ ይፈልጋሉ? ደውሉ',
    },
    footer: {
      explore: 'ይመልከቱ',
    },
  },
} as const

export type TranslationKeys = typeof translations.en

export type Language = 'en' | 'hi';

export interface ClinicConfig {
  whatsappNumber: string; // International format without '+' for wa.me
  displayPhone: string;
  instagramUrl: string;
  instagramHandle: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  isSampleTimings: boolean;
}

export const CLINIC_CONFIG: ClinicConfig = {
  whatsappNumber: '9179871914265',
  displayPhone: '+91 79871 91426',
  instagramUrl: 'https://www.instagram.com/drjitusir?cnvx=b25ibmRmeGw3czl5r',
  instagramHandle: '@drjitusir',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gram+Panchayat+Khilora+Bazaar+Chowk+Khilora',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Khilora%20Bazaar%20Chowk%20Chhattisgarh&t=&z=14&ie=UTF8&iwloc=&output=embed',
  isSampleTimings: true,
};

export interface ServiceCardItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  bgClass: string;
  iconBgClass: string;
  preselectProblem: string;
}

export interface DetailChipItem {
  title: string;
  detail: string;
}

export interface TrustMetric {
  value: string;
  label: string;
  iconKey: 'experience' | 'patients' | 'medicines' | 'days';
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconKey: 'doctor' | 'pharmacy' | 'care' | 'whatsapp';
}

export interface BookingStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface LocalizedContent {
  clinicName: string;
  clinicShortName: string;
  doctorName: string;
  doctorRole: string;
  locationLine: string;
  fullAddress: string;
  landmarkNote: string;
  nav: {
    home: string;
    about: string;
    services: string;
    booking: string;
    address: string;
    bookCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    secondarySub: string;
    topFloatingStat: string;
    topFloatingLabel: string;
    bottomFloatingTitle: string;
    bottomFloatingSub: string;
    scriptNoteLine1: string;
    scriptNoteLine2: string;
    sideCardTitle: string;
    sideCardSub: string;
  };
  servicesSection: {
    cards: ServiceCardItem[];
    tabsLabel: string;
    clinicTabLabel: string;
    storeTabLabel: string;
    clinicDetails: DetailChipItem[];
    storeDetails: DetailChipItem[];
    tapToBookHint: string;
  };
  aboutSection: {
    badge: string;
    imageBadgeTitle: string;
    imageBadgeSub: string;
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    bioParagraph1: string;
    bioParagraph2: string;
    highlights: string[];
    primaryCta: string;
    secondaryCta: string;
    secondarySub: string;
    instagramCta: string;
  };
  metrics: TrustMetric[];
  whyChoose: {
    badge: string;
    headline: string;
    subtext: string;
    items: WhyChooseItem[];
  };
  bookingGuide: {
    badge: string;
    headlineStart: string;
    headlineHighlight: string;
    subtext: string;
    steps: BookingStep[];
    ctaButton: string;
    liveSlotsTitle: string;
    liveSlotsSubtitle: string;
    bookedCountLabel: string;
  };
  addressSection: {
    badge: string;
    headlineStart: string;
    headlineHighlight: string;
    subtext: string;
    addressLabel: string;
    timingsLabel: string;
    morningLabel: string;
    morningTime: string;
    eveningLabel: string;
    eveningTime: string;
    sundayLabel: string;
    sundayTime: string;
    phoneLabel: string;
    instagramLabel: string;
    sampleNotice: string;
    directionsCta: string;
    callCta: string;
    mapCaption: string;
  };
  missionBanner: {
    titleLine1: string;
    titleLine2: string;
    description: string;
    cta: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    contactTitle: string;
    timingsSummary: string;
    copyright: string;
    bilingualNote: string;
  };
  bot: {
    floatingLabel: string;
    floatingTooltip: string;
    title: string;
    subtitle: string;
    onlineLabel: string;
    greeting: string;
    nameLabel: string;
    namePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    problemLabel: string;
    problemChips: string[];
    problemPlaceholder: string;
    submitButton: string;
    submittingButton: string;
    privacyHint: string;
    errors: {
      name: string;
      age: string;
      phone: string;
      time: string;
      alreadyBooked: string;
      saveFailed: string;
      problem: string;
    };
    successTitle: string;
    successSlotBadge: string;
    successBody: string;
    openAgainButton: string;
    copyButton: string;
    copiedLabel: string;
    bookAnotherButton: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  en: {
    clinicName: 'Shri Sai Clinic & Medical',
    clinicShortName: 'Shri Sai Clinic',
    doctorName: 'Dr. Jitendra Dewangan',
    doctorRole: 'B.A.M.S. • Family Physician & Primary Care',
    locationLine: 'Bazaar Chowk, Khilora',
    fullAddress: 'Shri Sai Clinic & Medical, Gram Panchayat Khilora, Bazaar Chowk, Khilora',
    landmarkNote: 'Near Gram Panchayat Bhavan, Main Bazaar Chowk, Khilora',
    nav: {
      home: 'Home',
      about: 'About Doctor',
      services: 'Services',
      booking: 'How to Book',
      address: 'Address',
      bookCta: 'Book Appointment',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      badge: 'Trusted Healthcare • Bazaar Chowk, Khilora',
      headlineStart: 'Compassionate Care for a',
      headlineHighlight: 'Healthier',
      headlineEnd: 'Village',
      description:
        'At Shri Sai Clinic & Medical, Dr. Jitendra Dewangan provides attentive family consultations, accurate primary care, and 100% genuine medicines right in the heart of Khilora.',
      primaryCta: 'Book on WhatsApp',
      secondaryCta: 'View Clinic Timings',
      secondarySub: 'Open Morning & Evening',
      topFloatingStat: '15,000+',
      topFloatingLabel: 'Patients Treated',
      bottomFloatingTitle: '12+ Years',
      bottomFloatingSub: 'Trusted Rural Healthcare',
      scriptNoteLine1: 'Your Health',
      scriptNoteLine2: 'Our Priority',
      sideCardTitle: 'Clinic + Pharmacy',
      sideCardSub: 'Consultation & Genuine Medicines Under One Roof',
    },
    servicesSection: {
      cards: [
        {
          id: 'general-opd',
          title: 'General Medicine & OPD',
          subtitle: 'Complete checkups and daily primary care for children, adults, and elders.',
          image: '/images/service-opd.jpg',
          bgClass: 'bg-[#EDF5EE]',
          iconBgClass: 'bg-[#DCEADD]',
          preselectProblem: 'General Checkup / Consultation',
        },
        {
          id: 'fever-infection',
          title: 'Fever & Seasonal Care',
          subtitle: 'Prompt relief for viral fever, cold, cough, allergies, and stomach infections.',
          image: '/images/service-fever.jpg',
          bgClass: 'bg-[#EEF4F7]',
          iconBgClass: 'bg-[#DCE8EE]',
          preselectProblem: 'Fever, Cold & Cough',
        },
        {
          id: 'chronic-care',
          title: 'BP, Sugar & Chronic Care',
          subtitle: 'Regular blood pressure & diabetes monitoring with steady health guidance.',
          image: '/images/service-chronic.jpg',
          bgClass: 'bg-[#EBF2EE]',
          iconBgClass: 'bg-[#D7E6DD]',
          preselectProblem: 'BP / Sugar Checkup',
        },
        {
          id: 'medical-store',
          title: 'Medical Store & Pharmacy',
          subtitle: '100% authentic prescribed medicines, syrups, tonics, and first-aid supplies.',
          image: '/images/service-pharmacy.jpg',
          bgClass: 'bg-[#F9F5EC]',
          iconBgClass: 'bg-[#EFE6D2]',
          preselectProblem: 'Medicine Refill / Pharmacy',
        },
      ],
      tabsLabel: 'Explore Clinic Services and Medical Store Availability',
      clinicTabLabel: 'Clinic Treatments & Checkups',
      storeTabLabel: 'Medical Store & Pharmacy',
      tapToBookHint: 'Tap any card to book on WhatsApp',
      clinicDetails: [
        {
          title: 'Fever, Cold & Viral Relief',
          detail: 'Careful examination and safe treatment for seasonal illnesses and weakness.',
        },
        {
          title: 'BP & Blood Sugar Testing',
          detail: 'Quick on-the-spot blood pressure and glucometer sugar checks with follow-up.',
        },
        {
          title: 'Nebulizer & Breathing Care',
          detail: 'Immediate nebulization support for asthma, chest congestion, and wheezing.',
        },
        {
          title: 'Minor Wound Dressing & First Aid',
          detail: 'Clean, hygienic bandaging, minor cut care, and tetanus/injection support.',
        },
        {
          title: 'Child & Elderly Family Care',
          detail: 'Gentle care tailored for growing children, women, and senior citizens.',
        },
        {
          title: 'IV Hydration & Weakness Care',
          detail: 'Supportive hydration and recovery guidance for dehydration and fatigue.',
        },
      ],
      storeDetails: [
        {
          title: '100% Genuine Medicines',
          detail: 'Authentic branded and quality generic medicines sourced from trusted distributors.',
        },
        {
          title: 'Children Syrups & Drops',
          detail: 'Pediatric fever drops, cough syrups, nutrition tonics, and ORS packets.',
        },
        {
          title: 'Daily BP & Diabetes Stock',
          detail: 'Regular monthly refills for blood pressure, sugar, thyroid, and heart care.',
        },
        {
          title: 'First-Aid & Surgical Items',
          detail: 'Sterile cotton, bandages, antiseptic lotions, thermometers, and crepe wraps.',
        },
        {
          title: 'Vitamins & Immunity Support',
          detail: 'Calcium, iron, multivitamin tablets, and energy supplements for recovery.',
        },
        {
          title: 'Clear Dosage Explanation',
          detail: 'Every medicine strip is clearly marked and explained in simple Hindi/English.',
        },
      ],
    },
    aboutSection: {
      badge: 'About Doctor & Clinic',
      imageBadgeTitle: 'Shri Sai Clinic & Medical',
      imageBadgeSub: 'Genuine Care & Authentic Medicines',
      headlineStart: 'Trusted Village Clinic for a',
      headlineHighlight: 'Healthier Future',
      headlineEnd: '',
      bioParagraph1:
        'Led by Dr. Jitendra Dewangan (B.A.M.S. • Sample Qualification), Shri Sai Clinic & Medical serves families across Gram Panchayat Khilora and nearby villages with honest medical advice and accessible everyday care.',
      bioParagraph2:
        'Every patient receives unhurried attention, clear guidance on dosage and diet, and direct access to authentic medicines at our attached medical store—saving villagers long travel to distant city hospitals for everyday health needs.',
      highlights: [
        '12+ Years Experience serving rural families (Sample Data)',
        'Unhurried consultation in simple Hindi & local Chhattisgarhi',
        'Attached Medical Store with genuine, properly stored medicines',
      ],
      primaryCta: 'Book with Doctor',
      secondaryCta: '3-Step Booking',
      secondarySub: 'Quick WhatsApp Guide',
      instagramCta: 'Follow @drjitusir',
    },
    metrics: [
      { value: '12+ Years', label: 'Clinical Experience', iconKey: 'experience' },
      { value: '15,000+', label: 'Happy Village Patients', iconKey: 'patients' },
      { value: '100%', label: 'Genuine Medicines', iconKey: 'medicines' },
      { value: '7 Days', label: 'Weekly Clinic Support', iconKey: 'days' },
    ],
    whyChoose: {
      badge: 'Why Choose Shri Sai Clinic & Medical',
      headline: 'Trusted Care, Lasting Wellness',
      subtext:
        'We focus on what matters most for families in Khilora—honest diagnosis, genuine medicines, and respectful personal attention.',
      items: [
        {
          title: 'Experienced Doctor',
          description: 'Dedicated daily OPD consultations by Dr. Jitendra Dewangan.',
          iconKey: 'doctor',
        },
        {
          title: 'Genuine Medical Store',
          description: 'Quality-verified medicines available immediately after checkup.',
          iconKey: 'pharmacy',
        },
        {
          title: 'Affordable & Clear Care',
          description: 'Transparent consultation with clear instructions anyone can follow.',
          iconKey: 'care',
        },
        {
          title: 'Direct WhatsApp Bot',
          description: 'Book your visit slot from home in 30 seconds on your phone.',
          iconKey: 'whatsapp',
        },
      ],
    },
    bookingGuide: {
      badge: 'Smart WhatsApp Appointment',
      headlineStart: 'Book Your Visit in',
      headlineHighlight: '3 Easy Steps',
      subtext:
        'Pick your exact date and 5-minute time slot below—no logins or waiting on phone calls. Once booked, that slot is immediately marked as Booked.',
      steps: [
        {
          stepNumber: '01',
          title: 'Pick Date & 5-Min Time Slot',
          description:
            'Choose an available date and tap any open 5-minute slot below (or open the floating WhatsApp bot).',
        },
        {
          stepNumber: '02',
          title: 'Enter Basic Details',
          description:
            'Fill in your Name, Age, Mobile Number, and select or type your health problem in simple English or Hindi.',
        },
        {
          stepNumber: '03',
          title: 'Confirm & Send on WhatsApp',
          description:
            'Your slot is marked Booked on the schedule and your complete appointment opens in Dr. Jitendra Dewangan’s WhatsApp—just tap Send!',
        },
      ],
      ctaButton: 'Open WhatsApp Booking Bot',
      liveSlotsTitle: 'Live 5-Minute Appointment Slots',
      liveSlotsSubtitle: 'Tap any open 5-minute time slot to book directly on WhatsApp',
      bookedCountLabel: 'slots booked so far',
    },
    addressSection: {
      badge: 'Visit Shri Sai Clinic & Medical',
      headlineStart: 'Easy to Reach at',
      headlineHighlight: 'Bazaar Chowk, Khilora',
      subtext:
        'Centrally located right at Gram Panchayat Khilora, Bazaar Chowk so every villager can walk in comfortably.',
      addressLabel: 'Clinic & Medical Store Address',
      timingsLabel: 'Clinic Opening Hours (Sample Timings)',
      morningLabel: 'Morning OPD',
      morningTime: '8:30 AM – 1:30 PM',
      eveningLabel: 'Evening OPD',
      eveningTime: '4:30 PM – 9:00 PM',
      sundayLabel: 'Sunday Hours',
      sundayTime: '9:00 AM – 1:00 PM (Medical Store Open Daily)',
      phoneLabel: 'Phone & WhatsApp Desk',
      instagramLabel: 'Follow on Instagram',
      sampleNotice: 'Clinic hours shown are sample timings — easily customizable anytime.',
      directionsCta: 'Get Google Map Directions',
      callCta: 'Call Clinic Now',
      mapCaption: 'Gram Panchayat Khilora, Bazaar Chowk, Khilora',
    },
    missionBanner: {
      titleLine1: 'Your Health',
      titleLine2: 'Our Mission',
      description:
        'Take the first step towards better health for your family. Book your clinic slot or medicine pickup today on WhatsApp.',
      cta: 'Book Appointment',
    },
    footer: {
      tagline:
        'Trusted village healthcare, family consultation, and authentic medicines serving Gram Panchayat Khilora and neighboring communities.',
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Clinic Location & Hours',
      timingsSummary: 'Morning: 8:30 AM – 1:30 PM | Evening: 4:30 PM – 9:00 PM',
      copyright: '© 2026 Shri Sai Clinic & Medical. All rights reserved.',
      bilingualNote: 'Available in English & Simple Hindi (हिंदी)',
    },
    bot: {
      floatingLabel: 'Book on WhatsApp',
      floatingTooltip: 'WhatsApp Appointment Bot',
      title: 'WhatsApp Appointment',
      subtitle: 'Dr. Jitendra Dewangan',
      onlineLabel: 'Online',
      greeting:
        'Namaste! Fill out this quick form and your appointment request will open directly in Dr. Jitendra Dewangan’s WhatsApp.',
      nameLabel: 'Patient Name *',
      namePlaceholder: 'e.g. Ramesh Sahu',
      ageLabel: 'Age (Years) *',
      agePlaceholder: 'e.g. 34',
      phoneLabel: 'Mobile Number *',
      phonePlaceholder: '10-digit mobile number',
      dateLabel: 'Select Appointment Date *',
      timeLabel: 'Preferred 5-Minute Time Slot *',
      problemLabel: 'Health Problem / Service Needed *',
      problemChips: [
        'Fever, Cold & Cough',
        'BP / Sugar Checkup',
        'General Checkup / Consultation',
        'Body Pain / Weakness',
        'Child Care / Syrup',
        'Medicine Refill / Pharmacy',
      ],
      problemPlaceholder: 'Describe symptoms or medicines needed...',
      submitButton: 'Book Slot & Send on WhatsApp',
      submittingButton: 'Saving Appointment...',
      privacyHint: 'Saves your booking to the clinic database and opens WhatsApp with pre-filled details.',
      errors: {
        name: 'Please enter the patient’s full name.',
        age: 'Please enter a valid age (1–120).',
        phone: 'Please enter a valid 10-digit mobile number.',
        time: 'Please select an available 5-minute time slot.',
        alreadyBooked: 'This time slot is already booked. Please pick another open slot.',
        saveFailed: 'Could not save your appointment right now. Please check your internet connection and try again.',
        problem: 'Please select or briefly describe the health problem.',
      },
      successTitle: 'Appointment Saved & WhatsApp Ready!',
      successSlotBadge: 'Booked',
      successBody:
        'Your appointment is saved in the clinic system and marked as Booked. If WhatsApp did not open automatically, tap the green button below and tap Send.',
      openAgainButton: 'Open WhatsApp Chat',
      copyButton: 'Copy Details',
      copiedLabel: 'Copied!',
      bookAnotherButton: 'Book Another Slot',
    },
  },
  hi: {
    clinicName: 'श्री साईं क्लिनिक एंड मेडिकल',
    clinicShortName: 'श्री साईं क्लिनिक',
    doctorName: 'डॉ. जितेंद्र देवांगन',
    doctorRole: 'B.A.M.S. • पारिवारिक चिकित्सक',
    locationLine: 'बाजार चौक, खिलोरा',
    fullAddress: 'श्री साईं क्लिनिक एंड मेडिकल, ग्राम पंचायत खिलोरा, बाजार चौक, खिलोरा',
    landmarkNote: 'ग्राम पंचायत भवन के पास, मुख्य बाजार चौक, खिलोरा',
    nav: {
      home: 'होम',
      about: 'डॉक्टर परिचय',
      services: 'सेवाएं व मेडिकल',
      booking: 'बुकिंग कैसे करें',
      address: 'पता व समय',
      bookCta: 'अपॉइंटमेंट बुक करें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    hero: {
      badge: 'विश्वसनीय ग्रामीण स्वास्थ्य सेवा • बाजार चौक, खिलोरा',
      headlineStart: 'स्वस्थ गांव के लिए',
      headlineHighlight: 'भरोसेमंद',
      headlineEnd: 'इलाज',
      description:
        'श्री साईं क्लिनिक एंड मेडिकल में डॉ. जितेंद्र देवांगन द्वारा पूरे परिवार के लिए सही परामर्श, प्राथमिक इलाज और 100% असली दवाइयां अब खिलोरा बाजार चौक में उपलब्ध हैं।',
      primaryCta: 'व्हाट्सएप पर बुक करें',
      secondaryCta: 'क्लिनिक का समय देखें',
      secondarySub: 'सुबह और शाम दोनों समय खुला',
      topFloatingStat: '15,000+',
      topFloatingLabel: 'संतुष्ट मरीज',
      bottomFloatingTitle: '12+ वर्षों',
      bottomFloatingSub: 'का विश्वसनीय अनुभव',
      scriptNoteLine1: 'आपका स्वास्थ्य',
      scriptNoteLine2: 'हमारी प्राथमिकता',
      sideCardTitle: 'क्लिनिक + मेडिकल स्टोर',
      sideCardSub: 'जांच व असली दवाइयां एक ही छत के नीचे',
    },
    servicesSection: {
      cards: [
        {
          id: 'general-opd',
          title: 'सामान्य जांच व ओपीडी',
          subtitle: 'बच्चों, बड़ों और बुजुर्गों की सभी सामान्य बीमारियों की जांच और परामर्श।',
          image: '/images/service-opd.jpg',
          bgClass: 'bg-[#EDF5EE]',
          iconBgClass: 'bg-[#DCEADD]',
          preselectProblem: 'सामान्य जांच व परामर्श (General Checkup)',
        },
        {
          id: 'fever-infection',
          title: 'बुखार, सर्दी व मौसमी रोग',
          subtitle: 'तेज बुखार, खांसी, जुकाम, एलर्जी और पेट के संक्रमण का तुरंत व सही इलाज।',
          image: '/images/service-fever.jpg',
          bgClass: 'bg-[#EEF4F7]',
          iconBgClass: 'bg-[#DCE8EE]',
          preselectProblem: 'बुखार, सर्दी व खांसी (Fever & Cold)',
        },
        {
          id: 'chronic-care',
          title: 'बीपी, शुगर व नियमित जांच',
          subtitle: 'ब्लड प्रेशर और डायबिटीज (शुगर) की नियमित जांच व सही दवा मार्गदर्शन।',
          image: '/images/service-chronic.jpg',
          bgClass: 'bg-[#EBF2EE]',
          iconBgClass: 'bg-[#D7E6DD]',
          preselectProblem: 'बीपी / शुगर जांच (BP & Sugar Checkup)',
        },
        {
          id: 'medical-store',
          title: 'मेडिकल स्टोर व दवाई दुकान',
          subtitle: 'डॉक्टर द्वारा लिखी 100% असली दवाइयां, बच्चों की सिरप व फर्स्ट-एड सामग्री।',
          image: '/images/service-pharmacy.jpg',
          bgClass: 'bg-[#F9F5EC]',
          iconBgClass: 'bg-[#EFE6D2]',
          preselectProblem: 'दवाई लेना / मेडिकल स्टोर (Medicine Refill)',
        },
      ],
      tabsLabel: 'क्लिनिक की सेवाएं और मेडिकल स्टोर जानकारी चुनें',
      clinicTabLabel: 'क्लिनिक की चिकित्सा सेवाएं',
      storeTabLabel: 'मेडिकल स्टोर (दवाई दुकान)',
      tapToBookHint: 'व्हाट्सएप बुकिंग के लिए कार्ड पर क्लिक करें',
      clinicDetails: [
        {
          title: 'बुखार, खांसी व वायरल का इलाज',
          detail: 'मौसमी बुखार, बदन दर्द और कमजोरी के लिए सुरक्षित व असरदार उपचार।',
        },
        {
          title: 'बीपी व शुगर की तुरंत जांच',
          detail: 'मशीन द्वारा ब्लड प्रेशर और खून में शुगर की जांच व नियमित देखभाल।',
        },
        {
          title: 'नेबुलाइजर व सांस की तकलीफ',
          detail: 'दमा, सीने में जकड़न और सांस फूलने पर तुरंत भाप (नेबुलाइजर) की सुविधा।',
        },
        {
          title: 'चोट की पट्टी व प्राथमिक उपचार',
          detail: 'साफ-सफाई के साथ घाव की ड्रेसिंग, पट्टी और जरूरी इंजेक्शन सेवा।',
        },
        {
          title: 'बच्चों व बुजुर्गों की देखभाल',
          detail: 'नन्हे बच्चों, महिलाओं और वरिष्ठ नागरिकों के लिए विशेष विनम्र परामर्श।',
        },
        {
          title: 'कमजोरी व पानी की कमी का उपचार',
          detail: 'चक्कर, थकान और डिहाइड्रेशन में ड्रिप/स्लाइन व रिकवरी की सलाह।',
        },
      ],
      storeDetails: [
        {
          title: '100% असली व प्रमाणित दवाइयां',
          detail: 'भरोसेमंद कंपनियों की ब्रांडेड और जेनेरिक दवाइयां उचित मूल्य पर।',
        },
        {
          title: 'बच्चों की सिरप व ओआरएस',
          detail: 'बच्चों के बुखार, खांसी की सिरप, ड्रॉप्स और ताकत के टॉनिक उपलब्ध।',
        },
        {
          title: 'बीपी और शुगर की नियमित दवा',
          detail: 'हर महीने की नियमित चलने वाली दवाइयां बिना शहर जाए गांव में ही।',
        },
        {
          title: 'फर्स्ट-एड व पट्टी सामग्री',
          detail: 'रुई, बैंडेज, एंटीसेप्टिक लोशन, थर्मामीटर और दर्द निवारक स्प्रे।',
        },
        {
          title: 'विटामिन, कैल्शियम व आयरन',
          detail: 'कमजोरी दूर करने और सेहत सुधार के लिए जरूरी विटामिन व सप्लीमेंट्स।',
        },
        {
          title: 'दवाई खाने की सरल जानकारी',
          detail: 'हर दवाई की खुराक और समय को आसान भाषा में समझाकर दिया जाता है।',
        },
      ],
    },
    aboutSection: {
      badge: 'डॉक्टर और क्लिनिक के बारे में',
      imageBadgeTitle: 'श्री साईं क्लिनिक एंड मेडिकल',
      imageBadgeSub: 'सही परामर्श और 100% असली दवाइयां',
      headlineStart: 'खिलोरा के हर परिवार के लिए',
      headlineHighlight: 'भरोसेमंद स्वास्थ्य सेवा',
      headlineEnd: '',
      bioParagraph1:
        'डॉ. जितेंद्र देवांगन (B.A.M.S. • सैंपल योग्यता) के मार्गदर्शन में श्री साईं क्लिनिक एंड मेडिकल ग्राम पंचायत खिलोरा और आसपास के गांवों के लोगों को ईमानदार व सुलभ चिकित्सा सेवा प्रदान कर रहा है।',
      bioParagraph2:
        'यहां हर मरीज की समस्या को ध्यान से सुना जाता है, सरल हिंदी में इलाज व परहेज समझाया जाता है, और पास ही मेडिकल स्टोर से तुरंत असली दवाइयां मिल जाती हैं—ताकि छोटी-बड़ी बीमारियों के लिए शहर के चक्कर न काटने पड़ें।',
      highlights: [
        'ग्रामीण परिवारों की सेवा का 12+ वर्षों का अनुभव (सैंपल जानकारी)',
        'सरल हिंदी और स्थानीय भाषा में आराम से पूरी बात समझने की सुविधा',
        'क्लिनिक के साथ ही विश्वसनीय मेडिकल स्टोर की सुविधा',
      ],
      primaryCta: 'डॉक्टर से परामर्श बुक करें',
      secondaryCta: '3 आसान कदम',
      secondarySub: 'व्हाट्सएप बुकिंग तरीका',
      instagramCta: 'इंस्टाग्राम @drjitusir',
    },
    metrics: [
      { value: '12+ वर्ष', label: 'चिकित्सा अनुभव', iconKey: 'experience' },
      { value: '15,000+', label: 'संतुष्ट मरीज', iconKey: 'patients' },
      { value: '100%', label: 'असली दवाइयां', iconKey: 'medicines' },
      { value: '7 दिन', label: 'सप्ताह के सभी दिन सेवा', iconKey: 'days' },
    ],
    whyChoose: {
      badge: 'हमें क्यों चुनें',
      headline: 'सही इलाज, परिवार का भरोसा',
      subtext:
        'खिलोरा के लोगों के लिए हमारा उद्देश्य है—सही जांच, शुद्ध दवाइयां और बिना किसी झंझट के समय पर इलाज।',
      items: [
        {
          title: 'अनुभवी चिकित्सक',
          description: 'डॉ. जितेंद्र देवांगन द्वारा प्रतिदिन सुबह व शाम नियमित ओपीडी।',
          iconKey: 'doctor',
        },
        {
          title: 'असली मेडिकल स्टोर',
          description: 'जांच के तुरंत बाद उसी स्थान पर 100% असली दवाइयों की उपलब्धता।',
          iconKey: 'pharmacy',
        },
        {
          title: 'किफायती व सरल इलाज',
          description: 'गांव के हर व्यक्ति की पहुंच में सही परामर्श और आसान खुराक निर्देश।',
          iconKey: 'care',
        },
        {
          title: 'स्मार्ट व्हाट्सएप बुकिंग',
          description: 'घर बैठे अपने मोबाइल से 30 सेकंड में अपॉइंटमेंट बुक करने की सुविधा।',
          iconKey: 'whatsapp',
        },
      ],
    },
    bookingGuide: {
      badge: 'व्हाट्सएप अपॉइंटमेंट सुविधा',
      headlineStart: 'अपॉइंटमेंट बुक करने के',
      headlineHighlight: '3 आसान कदम',
      subtext:
        'नीचे तारीख और 5-मिनट का सटीक समय चुनें—किसी लॉगिन या फोन कॉल के इंतजार की जरूरत नहीं। बुक होते ही वह स्लॉट "Booked" दिखेगा।',
      steps: [
        {
          stepNumber: '01',
          title: 'तारीख और 5-मिनट स्लॉट चुनें',
          description:
            'नीचे उपलब्ध तारीख चुनें और अपनी सुविधा अनुसार 5-मिनट का खाली समय स्लॉट दबाएं (या व्हाट्सएप बॉट खोलें)।',
        },
        {
          stepNumber: '02',
          title: 'छोटा फॉर्म भरें',
          description:
            'मरीज का नाम, उम्र, मोबाइल नंबर और अपनी स्वास्थ्य समस्या सरल हिंदी या अंग्रेजी में लिखें या चुनें।',
        },
        {
          stepNumber: '03',
          title: 'बुक करें और WhatsApp भेजें',
          description:
            'आपका स्लॉट बुक (Booked) हो जाएगा और पूरी जानकारी सीधे डॉ. जितेंद्र देवांगन के व्हाट्सएप में खुल जाएगी—बस Send दबाएं!',
        },
      ],
      ctaButton: 'अभी व्हाट्सएप बॉट खोलें',
      liveSlotsTitle: 'लाइव 5-मिनट अपॉइंटमेंट समय स्लॉट',
      liveSlotsSubtitle: 'व्हाट्सएप पर बुक करने के लिए किसी भी खाली 5-मिनट समय पर क्लिक करें',
      bookedCountLabel: 'स्लॉट बुक हो चुके हैं',
    },
    addressSection: {
      badge: 'क्लिनिक का पता व समय',
      headlineStart: 'सीधे पहुंचें:',
      headlineHighlight: 'बाजार चौक, खिलोरा',
      subtext:
        'ग्राम पंचायत खिलोरा, बाजार चौक के मुख्य स्थान पर स्थित—जहां पैदल या गाड़ी से आसानी से पहुंचा जा सकता है।',
      addressLabel: 'क्लिनिक व मेडिकल स्टोर का पूरा पता',
      timingsLabel: 'खुलने का समय (सैंपल समय-सारणी)',
      morningLabel: 'सुबह की ओपीडी',
      morningTime: 'सुबह 8:30 – दोपहर 1:30 बजे तक',
      eveningLabel: 'शाम की ओपीडी',
      eveningTime: 'शाम 4:30 – रात 9:00 बजे तक',
      sundayLabel: 'रविवार विशेष',
      sundayTime: 'सुबह 9:00 – दोपहर 1:00 बजे (मेडिकल स्टोर प्रतिदिन खुला)',
      phoneLabel: 'फोन व व्हाट्सएप संपर्क',
      instagramLabel: 'इंस्टाग्राम पर जुड़ें',
      sampleNotice: 'ऊपर दिया गया समय सैंपल जानकारी है—आवश्यकतानुसार बदला जा सकता है।',
      directionsCta: 'गूगल मैप पर रास्ता देखें',
      callCta: 'अभी कॉल करें',
      mapCaption: 'ग्राम पंचायत खिलोरा, बाजार चौक, खिलोरा',
    },
    missionBanner: {
      titleLine1: 'आपका स्वास्थ्य',
      titleLine2: 'हमारा संकल्प',
      description:
        'अपने और अपने परिवार की सेहत के लिए पहला कदम बढ़ाएं। आज ही व्हाट्सएप के जरिए आसानी से अपॉइंटमेंट बुक करें।',
      cta: 'अपॉइंटमेंट बुक करें',
    },
    footer: {
      tagline:
        'ग्राम पंचायत खिलोरा और आसपास के गांवों के लिए भरोसेमंद पारिवारिक चिकित्सा और असली दवाइयों का केंद्र।',
      quickLinksTitle: 'त्वरित लिंक',
      contactTitle: 'पता और क्लिनिक समय',
      timingsSummary: 'सुबह: 8:30 – 1:30 | शाम: 4:30 – 9:00 बजे',
      copyright: '© 2026 श्री साईं क्लिनिक एंड मेडिकल। सर्वाधिकार सुरक्षित।',
      bilingualNote: 'सरल हिंदी एवं अंग्रेजी (English) दोनों में उपलब्ध',
    },
    bot: {
      floatingLabel: 'व्हाट्सएप बुकिंग',
      floatingTooltip: 'स्मार्ट व्हाट्सएप अपॉइंटमेंट बॉट',
      title: 'व्हाट्सएप अपॉइंटमेंट',
      subtitle: 'डॉ. जितेंद्र देवांगन',
      onlineLabel: 'ऑनलाइन',
      greeting:
        'नमस्ते! कृपया नीचे दी गई आसान जानकारी भरें। सबमिट करते ही यह संदेश सीधे डॉ. जितेंद्र देवांगन के व्हाट्सएप पर खुल जाएगा।',
      nameLabel: 'मरीज का नाम *',
      namePlaceholder: 'जैसे: रमेश साहू',
      ageLabel: 'उम्र (साल में) *',
      agePlaceholder: 'जैसे: 34',
      phoneLabel: 'मोबाइल नंबर *',
      phonePlaceholder: '10 अंकों का मोबाइल नंबर',
      dateLabel: 'अपॉइंटमेंट की तारीख चुनें *',
      timeLabel: '5-मिनट का पसंदीदा समय स्लॉट चुनें *',
      problemLabel: 'स्वास्थ्य समस्या / सेवा चुनें *',
      problemChips: [
        'बुखार, सर्दी व खांसी',
        'बीपी / शुगर जांच',
        'सामान्य जांच व परामर्श',
        'बदन दर्द / कमजोरी',
        'बच्चों की देखभाल / सिरप',
        'दवाई लेना / मेडिकल स्टोर',
      ],
      problemPlaceholder: 'अपनी परेशानी या दवाई का नाम लिखें...',
      submitButton: 'स्लॉट बुक करें व व्हाट्सएप भेजें',
      submittingButton: 'बुकिंग सेव हो रही है...',
      privacyHint: 'आपकी बुकिंग क्लिनिक सिस्टम में सेव होगी और व्हाट्सएप पर संदेश खुलेगा।',
      errors: {
        name: 'कृपया मरीज का नाम लिखें।',
        age: 'कृपया सही उम्र (1–120) लिखें।',
        phone: 'कृपया 10 अंकों का सही मोबाइल नंबर डालें।',
        time: 'कृपया कोई उपलब्ध 5-मिनट का समय स्लॉट चुनें।',
        alreadyBooked: 'यह समय स्लॉट पहले ही बुक हो चुका है। कृपया दूसरा खाली समय चुनें।',
        saveFailed: 'बुकिंग सेव करने में समस्या आई। कृपया इंटरनेट जांचकर दोबारा प्रयास करें।',
        problem: 'कृपया स्वास्थ्य समस्या चुनें या लिखें।',
      },
      successTitle: 'अपॉइंटमेंट सेव हुआ व व्हाट्सएप तैयार है!',
      successSlotBadge: 'बुक (Booked)',
      successBody:
        'आपका अपॉइंटमेंट क्लिनिक सिस्टम में सेव होकर Booked हो गया है। यदि व्हाट्सएप अपने आप नहीं खुला हो, तो नीचे हरा बटन दबाकर Send करें।',
      openAgainButton: 'व्हाट्सएप चैट खोलें',
      copyButton: 'मैसेज कॉपी करें',
      copiedLabel: 'कॉपी हो गया!',
      bookAnotherButton: 'दूसरा स्लॉट बुक करें',
    },
  },
};

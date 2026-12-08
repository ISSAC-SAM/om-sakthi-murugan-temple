import aboutCourtyardImg from '../assets/about_temple_courtyard.jpg';
import deityMuruganImg from '../assets/deity_murugan_shrine.jpg';
import festivalKarthigaiImg from '../assets/festival_karthigai_deepam.jpg';
import festivalPanguniImg from '../assets/festival_panguni_uthiram.jpg';
import festivalSkandaImg from '../assets/festival_skanda_sashti.jpg';
import festivalThaipusamImg from '../assets/festival_thaipusam.jpg';
import heroGopuramImg from '../assets/hero_temple_gopuram.jpg';
import poojaAbhishekamImg from '../assets/pooja_abhishekam.jpg';
import poojaArchanaImg from '../assets/pooja_archana.jpg';
import poojaDailyAartiImg from '../assets/pooja_daily_aarti.jpg';
import poojaSpecialHomamImg from '../assets/pooja_special_homam.jpg';
import type { Language, TempleHomepageContent } from '../types/temple';

export const HERO_IMAGE = heroGopuramImg;
export const ABOUT_IMAGE = aboutCourtyardImg;
export const DEITY_IMAGE = deityMuruganImg;

/**
 * Bilingual homepage content structured for future Supabase CMS integration.
 * All unconfirmed temple details (history, fees, timings, dates, contact info)
 * are explicitly marked as placeholders.
 */
export const TEMPLE_CONTENT: Record<Language, TempleHomepageContent> = {
  en: {
    brand: {
      name: 'Om Sakthi Murugan Temple',
      tamilSubtitle: 'ஓம் சக்தி முருகன் திருக்கோவில்',
      logoAriaLabel: 'Om Sakthi Murugan Temple Emblem',
    },
    navItems: [
      { id: 'home', label: 'Home', href: '#home' },
      { id: 'about', label: 'About Temple', href: '#about' },
      { id: 'deities', label: 'Deities', href: '#deities' },
      { id: 'services', label: 'Pooja & Services', href: '#services' },
      { id: 'festivals', label: 'Festivals', href: '#festivals' },
      { id: 'gallery', label: 'Gallery', href: '#gallery' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    headerCta: 'Book Pooja',
    hero: {
      eyebrow: 'Vetri Vel Muruganukku Harohara',
      title: 'Om Sakthi Murugan Temple',
      tamilTitle: 'ஓம் சக்தி முருகன் திருக்கோவில்',
      subtitle: 'Experience Divine Blessings and Spiritual Peace',
      primaryCta: 'Book Pooja',
      secondaryCta: 'Explore Temple',
      imageAlt: 'Traditional South Indian Dravidian Murugan Temple Gopuram at sunrise',
    },
    about: {
      label: 'Sacred Heritage',
      heading: 'About Om Sakthi Murugan Temple',
      tamilSubheading: 'ஓம் சக்தி முருகன் திருக்கோவில் — அறிமுகம்',
      description:
        'Om Sakthi Murugan Temple is conceived as a serene sanctuary dedicated to Lord Murugan, welcoming devotees for daily worship, sacred rituals, and community spiritual gatherings rooted in South Indian Agamic traditions.',
      placeholderTitle: 'Temple History Preview (Placeholder Content)',
      placeholderBody:
        '[Placeholder: Official temple history, founding year, sthala puranam, and architectural milestones will be added here upon confirmation by temple management.]',
      expandedPlaceholderBody:
        '[Placeholder Extended Preview: Details regarding temple trustees, Agamic consecration (Kumbhabhishekam) dates, and community outreach initiatives will be published once verified.]',
      readMoreLabel: 'Read More',
      readLessLabel: 'Read Less',
      imageAlt:
        'Traditional South Indian temple courtyard with carved granite pillars and brass oil lamps',
    },
    deity: {
      label: 'Presiding Deity',
      heading: 'Lord Murugan — Embodiment of Wisdom & Grace',
      tamilSubheading: 'அருள்மிகு முருகப்பெருமான்',
      description:
        'Revered across Tamil heritage as Kartikeya, Subramanya, and Shanmukha, Lord Murugan holds the sacred Vel—symbolizing sharp intellect, courage, and the dispelling of ignorance. Accompanied by His peacock vahana, He bestows clarity, protection, and spiritual upliftment upon all devotees.',
      sacredVelTitle: 'Sacred Vel',
      sacredVelBody: 'Symbol of divine wisdom, righteous action, and inner strength.',
      devotionalGraceTitle: 'Devotional Grace',
      devotionalGraceBody: '[Placeholder: Additional shrine & parivara deity details to be confirmed.]',
      imageAlt:
        'Lord Murugan sanctum imagery with sacred Vel, flower garlands, and glowing brass lamps',
    },
    services: {
      label: 'Sacred Offerings',
      heading: 'Pooja & Services',
      tamilSubheading: 'பூஜைகள் மற்றும் சேவைகள்',
      intro:
        'Traditional worship services offered to devotees. Official timings and dakshina details will be published by temple management.',
      viewDetailsBtn: 'View Details',
      modalCloseBtn: 'Close',
      modalBookBtn: 'Book Pooja',
      items: [
        {
          id: 'daily-pooja',
          title: 'Daily Pooja',
          timingPlaceholder: 'Timings & fee: Placeholder',
          summary:
            'Traditional morning and evening worship offerings with Vedic chants, deeparadhana, and sacred prasadam.',
          modalDescription:
            'Traditional morning and evening worship offerings with Vedic chants and deeparadhana. Official pooja timings and offering amounts will be confirmed by temple management.',
          image: poojaDailyAartiImg,
          imageAlt: 'Daily Pooja brass camphor lamp and floral offerings',
        },
        {
          id: 'abhishekam',
          title: 'Abhishekam',
          timingPlaceholder: 'Timings & fee: Placeholder',
          summary:
            'Sacred bathing ritual of Lord Murugan with holy water, milk, panchamirtham, sandalwood, and rosewater.',
          modalDescription:
            'Sacred abhishekam ritual performed with consecrated kalasam water, milk, turmeric, and sandalwood paste. Schedule and dakshina details are placeholders until confirmed by temple management.',
          image: poojaAbhishekamImg,
          imageAlt: 'Sacred Abhishekam kalasam pots and sandalwood offerings',
        },
        {
          id: 'archana',
          title: 'Archana',
          timingPlaceholder: 'Timings & fee: Placeholder',
          summary:
            'Personalised prayer chanting of sacred names with devotee nakshatram, flowers, and coconut offering.',
          modalDescription:
            'Individual sankalpam and flower archana offered in the devotee name and birth star. Timings and offering details are placeholders until confirmed by temple management.',
          image: poojaArchanaImg,
          imageAlt: 'Archana offering basket with lotus flowers and coconut',
        },
        {
          id: 'special-pooja',
          title: 'Special Pooja',
          timingPlaceholder: 'Timings & fee: Placeholder',
          summary:
            'Auspicious homams, Sashti special alankaram, and family sankalpam poojas for peace and prosperity.',
          modalDescription:
            'Special Vedic homams, Krithigai and Sashti alankaram poojas arranged in coordination with the temple priests. Dates, timings, and dakshina are placeholders until confirmed.',
          image: poojaSpecialHomamImg,
          imageAlt: 'Sacred Vedic homam fire ritual in temple mandapam',
        },
      ],
    },
    festivals: {
      label: 'Sacred Calendar',
      heading: 'Major Temple Festivals',
      tamilSubheading: 'முக்கிய திருவிழாக்கள்',
      intro:
        'All festival dates below are placeholders until officially confirmed by temple management.',
      items: [
        {
          id: 'thaipusam',
          title: 'Thaipusam',
          dateBadge: 'Date: Placeholder (TBC)',
          description:
            'Auspicious celebration honoring Lord Murugan receiving the sacred Vel, observed with kavadi offerings and special abhishekam.',
          image: festivalThaipusamImg,
          imageAlt: 'Thaipusam kavadi and marigold garland celebration',
        },
        {
          id: 'skanda-sashti',
          title: 'Skanda Sashti',
          dateBadge: 'Date: Placeholder (TBC)',
          description:
            'Six-day devotional observance culminating in Soorasamharam, celebrating the triumph of divine wisdom over darkness.',
          image: festivalSkandaImg,
          imageAlt: 'Skanda Sashti decorated temple mandapam with garlands and oil lamps',
        },
        {
          id: 'panguni-uthiram',
          title: 'Panguni Uthiram',
          dateBadge: 'Date: Placeholder (TBC)',
          description:
            'Sacred full-moon festival marked by Thirukalyanam celebrations, special alankaram, and community annadanam.',
          image: festivalPanguniImg,
          imageAlt: 'Panguni Uthiram floral palanquin and festival courtyard',
        },
        {
          id: 'karthigai-deepam',
          title: 'Karthigai Deepam',
          dateBadge: 'Date: Placeholder (TBC)',
          description:
            'Festival of sacred lights where thousands of clay lamps illuminate the temple courtyards in devotion to Lord Murugan.',
          image: festivalKarthigaiImg,
          imageAlt: 'Karthigai Deepam rows of glowing clay oil lamps on temple steps',
        },
      ],
    },
    gallery: {
      label: 'Visual Glimpses (Representative Placeholders)',
      heading: 'Temple Gallery',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'temple', label: 'Temple' },
        { id: 'deity', label: 'Deity' },
        { id: 'pooja', label: 'Pooja' },
        { id: 'festivals', label: 'Festivals' },
      ],
      closePreviewLabel: 'Close',
      items: [
        {
          id: 'gal-gopuram',
          category: 'temple',
          categoryLabel: 'Temple',
          caption: 'Temple Gopuram',
          modalCaption: 'Temple Architecture — Gopuram Placeholder',
          image: heroGopuramImg,
          imageAlt: 'Temple Gopuram Architecture Placeholder',
        },
        {
          id: 'gal-courtyard',
          category: 'temple',
          categoryLabel: 'Temple',
          caption: 'Mandapam Courtyard',
          modalCaption: 'Temple Architecture — Mandapam Courtyard Placeholder',
          image: aboutCourtyardImg,
          imageAlt: 'Temple Mandapam Courtyard Placeholder',
        },
        {
          id: 'gal-sanctum',
          category: 'deity',
          categoryLabel: 'Deity',
          caption: 'Lord Murugan Sanctum',
          modalCaption: 'Lord Murugan Sanctum — Representative Devotional Imagery',
          image: deityMuruganImg,
          imageAlt: 'Lord Murugan Sanctum Placeholder',
        },
        {
          id: 'gal-aarti',
          category: 'pooja',
          categoryLabel: 'Pooja',
          caption: 'Daily Deeparadhana',
          modalCaption: 'Daily Pooja — Camphor Deeparadhana Placeholder',
          image: poojaDailyAartiImg,
          imageAlt: 'Sacred Aarti Offering Placeholder',
        },
        {
          id: 'gal-abhishekam',
          category: 'pooja',
          categoryLabel: 'Pooja',
          caption: 'Sacred Abhishekam',
          modalCaption: 'Abhishekam — Consecrated Kalasam & Sandalwood Offerings',
          image: poojaAbhishekamImg,
          imageAlt: 'Abhishekam Kalasam Offerings Placeholder',
        },
        {
          id: 'gal-thaipusam',
          category: 'festivals',
          categoryLabel: 'Festivals',
          caption: 'Thaipusam Kavadi',
          modalCaption: 'Thaipusam — Kavadi Procession & Marigold Offerings',
          image: festivalThaipusamImg,
          imageAlt: 'Thaipusam Festival Celebrations Placeholder',
        },
        {
          id: 'gal-skanda',
          category: 'festivals',
          categoryLabel: 'Festivals',
          caption: 'Skanda Sashti',
          modalCaption: 'Skanda Sashti — Decorated Mandapam & Ceremonial Lamps',
          image: festivalSkandaImg,
          imageAlt: 'Skanda Sashti Festival Celebrations Placeholder',
        },
        {
          id: 'gal-karthigai',
          category: 'festivals',
          categoryLabel: 'Festivals',
          caption: 'Karthigai Deepam',
          modalCaption: 'Karthigai Deepam — Illuminated Temple Steps',
          image: festivalKarthigaiImg,
          imageAlt: 'Karthigai Deepam Festival Lights Placeholder',
        },
      ],
    },
    booking: {
      heading: 'Online Pooja Booking',
      badge: 'Demo Functionality',
      disclaimer:
        'This form is a front-end demo preview only. No live reservation or message is transmitted or saved.',
      devoteeNameLabel: 'Devotee Name',
      devoteeNamePlaceholder: 'Enter devotee full name',
      mobileLabel: 'Mobile Number',
      mobilePlaceholder: '+91 00000 00000',
      poojaSelectLabel: 'Pooja Selection',
      dateLabel: 'Preferred Date',
      submitBtn: 'Submit Booking',
      confirmationTemplate: (poojaName, date) =>
        `Demo confirmation: Preview request for "${poojaName}" on ${date}. This is a front-end demonstration only — no real booking has been submitted or saved.`,
    },
    donation: {
      heading: 'Temple Donation',
      badge: 'Visual Demo Only',
      disclaimer:
        'Visual demonstration only. Payment processing is not implemented or simulated on this preview.',
      devoteeNameLabel: 'Devotee Name',
      devoteeNamePlaceholder: 'Enter devotee full name',
      amountLabel: 'Amount (Placeholder Currency)',
      amountPlaceholder: 'Enter amount (e.g., 501)',
      purposeLabel: 'Donation Purpose',
      purposes: [
        'General Temple Offering',
        'Annadanam Seva',
        'Temple Maintenance',
        'Festival Sponsorship',
      ],
      submitBtn: 'Continue to Payment',
      demoNotice:
        'Visual demo only: No payment gateway is connected or simulated. Official temple donation channels will be linked by temple management.',
    },
    contact: {
      label: 'Visit & Connect',
      heading: 'Temple Contact & Location',
      tamilSubheading: 'தொடர்பு மற்றும் இருப்பிடம்',
      addressTitle: 'Temple Address (Placeholder)',
      addressBody:
        '[Street Address Line, Locality, City, State & Postal Code — To be updated by temple management]',
      phoneTitle: 'Phone (Placeholder)',
      phoneBody: '[+91 00000 00000 — Temple Office Placeholder]',
      hoursTitle: 'Opening Hours (Placeholder)',
      hoursBody: '[Morning & Evening Darshan Timings — To be confirmed by temple management]',
      mapTitle: 'Google Maps Placeholder',
      mapBody:
        '[Interactive Google Map embed will appear here once the official temple coordinates and address are provided.]',
    },
    footer: {
      title: 'Om Sakthi Murugan Temple',
      tamilTitle: 'ஓம் சக்தி முருகன் திருக்கோவில்',
      description:
        'A sacred space dedicated to Lord Murugan, welcoming devotees for prayer, traditional poojas, and spiritual peace.',
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact Details (Placeholders)',
      addressLine: 'Address: [Temple Address Placeholder]',
      phoneLine: 'Phone: [+91 00000 00000 Placeholder]',
      hoursLine: 'Hours: [Darshan Hours Placeholder]',
      copyright: '© 2026 Om Sakthi Murugan Temple. All rights reserved.',
      previewNote: 'Website Design Preview — Official details to be confirmed',
    },
  },
  ta: {
    brand: {
      name: 'ஓம் சக்தி முருகன் திருக்கோவில்',
      tamilSubtitle: 'Om Sakthi Murugan Temple',
      logoAriaLabel: 'ஓம் சக்தி முருகன் திருக்கோவில் சின்னம்',
    },
    navItems: [
      { id: 'home', label: 'முகப்பு', href: '#home' },
      { id: 'about', label: 'கோவில் பற்றி', href: '#about' },
      { id: 'deities', label: 'தெய்வங்கள்', href: '#deities' },
      { id: 'services', label: 'பூஜைகள்', href: '#services' },
      { id: 'festivals', label: 'திருவிழாக்கள்', href: '#festivals' },
      { id: 'gallery', label: 'புகைப்படங்கள்', href: '#gallery' },
      { id: 'contact', label: 'தொடர்பு', href: '#contact' },
    ],
    headerCta: 'பூஜை முன்பதிவு',
    hero: {
      eyebrow: 'வெற்றிவேல் முருகனுக்கு அரோகரா',
      title: 'ஓம் சக்தி முருகன் திருக்கோவில்',
      tamilTitle: 'Om Sakthi Murugan Temple',
      subtitle: 'தெய்வீக அருளும் ஆன்மீக அமைதியும் பெறுங்கள்',
      primaryCta: 'பூஜை முன்பதிவு',
      secondaryCta: 'கோவிலை காண்க',
      imageAlt: 'விடியற்காலையில் தென்னிந்திய திராவிட முருகன் கோவில் கோபுரம்',
    },
    about: {
      label: 'புனித மரபு',
      heading: 'ஓம் சக்தி முருகன் திருக்கோவில் பற்றி',
      tamilSubheading: 'திருக்கோவில் அறிமுகம்',
      description:
        'தென்னிந்திய ஆகம மரபுகளின் அடிப்படையில் தினசரி வழிபாடு, புனித சடங்குகள் மற்றும் ஆன்மீக கூடுகைகளுக்காக பக்தர்களை வரவேற்கும் அமைதியான புனித ஆலயமாக ஓம் சக்தி முருகன் திருக்கோவில் திகழ்கிறது.',
      placeholderTitle: 'கோவில் வரலாறு முன்னோட்டம் (மாதிரி உள்ளடக்கம்)',
      placeholderBody:
        '[குறிப்பு: அதிகாரப்பூர்வ கோவில் வரலாறு, நிறுவப்பட்ட ஆண்டு, தல புராணம் மற்றும் கட்டிடக்கலை விவரங்கள் கோவில் நிர்வாகத்தால் உறுதி செய்யப்பட்ட பிறகு இங்கே சேர்க்கப்படும்.]',
      expandedPlaceholderBody:
        '[கூடுதல் மாதிரி குறிப்பு: அறங்காவலர்கள், கும்பாபிஷேகம் மற்றும் சமூக சேவை திட்டங்கள் குறித்த அதிகாரப்பூர்வ தகவல்கள் சரிபார்க்கப்பட்ட பின் வெளியிடப்படும்.]',
      readMoreLabel: 'மேலும் வாசிக்க',
      readLessLabel: 'சுருக்கமாக காண்க',
      imageAlt: 'செதுக்கப்பட்ட கருங்கல் தூண்கள் மற்றும் பித்தளை விளக்குகளுடன் கோவில் பிரகாரம்',
    },
    deity: {
      label: 'மூலவர்',
      heading: 'அருள்மிகு முருகப்பெருமான் — ஞானம் மற்றும் அருளின் வடிவம்',
      tamilSubheading: 'ஸ்ரீ ஓம் சக்தி முருகப்பெருமான்',
      description:
        'கார்த்திகேயன், சுப்ரமணியன், சண்முகன் எனப் போற்றப்படும் முருகப்பெருமான், கூரிய ஞானம், துணிவு மற்றும் அறியாமையை நீக்கும் புனித வேலுடன் காட்சியளிக்கிறார். மயில் வாகனத்துடன் அருள்பாலித்து பக்தர்களுக்கு தெளிவு, பாதுகாப்பு மற்றும் ஆன்மீக உயர்வை வழங்குகிறார்.',
      sacredVelTitle: 'புனித வேல்',
      sacredVelBody: 'தெய்வீக ஞானம், தர்ம செயல் மற்றும் உள் வலிமையின் சின்னம்.',
      devotionalGraceTitle: 'பக்தி அருள்',
      devotionalGraceBody: '[குறிப்பு: பரிவார தெய்வங்கள் மற்றும் சன்னதி விவரங்கள் விரைவில் உறுதி செய்யப்படும்.]',
      imageAlt: 'புனித வேல், மலர் மாலைகள் மற்றும் ஒளிரும் விளக்குகளுடன் முருகன் சன்னதி',
    },
    services: {
      label: 'புனித வழிபாடுகள்',
      heading: 'பூஜைகள் மற்றும் சேவைகள்',
      tamilSubheading: 'பாரம்பரிய திருக்கோவில் வழிபாடுகள்',
      intro:
        'பக்தர்களுக்காக வழங்கப்படும் பாரம்பரிய பூஜை சேவைகள். அதிகாரப்பூர்வ நேரங்கள் மற்றும் கட்டண விவரங்கள் கோவில் நிர்வாகத்தால் வெளியிடப்படும்.',
      viewDetailsBtn: 'விவரம் காண்க',
      modalCloseBtn: 'மூடு',
      modalBookBtn: 'பூஜை முன்பதிவு',
      items: [
        {
          id: 'daily-pooja',
          title: 'தினசரி பூஜை',
          timingPlaceholder: 'நேரம் & கட்டணம்: மாதிரி குறிப்பு',
          summary:
            'வேத மந்திரங்கள், தீபாராதனை மற்றும் பிரசாதத்துடன் கூடிய காலை மற்றும் மாலை பாரம்பரிய வழிபாடுகள்.',
          modalDescription:
            'வேத பாராயணம் மற்றும் தீபாராதனையுடன் நடைபெறும் காலை, மாலை நித்ய பூஜைகள். அதிகாரப்பூர்வ நேரங்கள் மற்றும் காணிக்கை விவரங்கள் கோவில் நிர்வாகத்தால் உறுதி செய்யப்படும்.',
          image: poojaDailyAartiImg,
          imageAlt: 'தினசரி பூஜை கற்பூர தீபாராதனை மற்றும் மலர் அர்ச்சனை',
        },
        {
          id: 'abhishekam',
          title: 'அபிஷேகம்',
          timingPlaceholder: 'நேரம் & கட்டணம்: மாதிரி குறிப்பு',
          summary:
            'புனித நீர், பால், பஞ்சாமிர்தம், சந்தனம் மற்றும் பன்னீரால் முருகப்பெருமானுக்கு நடைபெறும் புனித அபிஷேகம்.',
          modalDescription:
            'புனித கலச நீர், பால், மஞ்சள் மற்றும் சந்தனத்தால் நடைபெறும் அபிஷேக வழிபாடு. நேர அட்டவணை மற்றும் கட்டண விவரங்கள் நிர்வாகத்தால் உறுதி செய்யப்படும் வரை மாதிரி குறிப்பாகும்.',
          image: poojaAbhishekamImg,
          imageAlt: 'புனித அபிஷேக கலசம் மற்றும் சந்தன பூஜை பொருட்கள்',
        },
        {
          id: 'archana',
          title: 'அர்ச்சனை',
          timingPlaceholder: 'நேரம் & கட்டணம்: மாதிரி குறிப்பு',
          summary:
            'பக்தர்களின் பெயர் மற்றும் நட்சத்திரத்தில் சங்கல்பம் செய்து மலர் மற்றும் தேங்காய் படைக்கும் தனிப்பட்ட வழிபாடு.',
          modalDescription:
            'பக்தரின் பெயர் மற்றும் ஜென்ம நட்சத்திரத்தில் நடைபெறும் சங்கல்ப அர்ச்சனை. நேரம் மற்றும் காணிக்கை விவரங்கள் நிர்வாகத்தால் உறுதி செய்யப்படும் வரை மாதிரி குறிப்பாகும்.',
          image: poojaArchanaImg,
          imageAlt: 'தாமரை மலர்கள் மற்றும் தேங்காய் கொண்ட அர்ச்சனை தட்டு',
        },
        {
          id: 'special-pooja',
          title: 'சிறப்பு பூஜை',
          timingPlaceholder: 'நேரம் & கட்டணம்: மாதிரி குறிப்பு',
          summary:
            'குடும்ப நலன் மற்றும் அமைதிக்காக ஹோமங்கள், சஷ்டி சிறப்பு அலங்காரம் மற்றும் சங்கல்ப பூஜைகள்.',
          modalDescription:
            'கிருத்திகை மற்றும் சஷ்டி சிறப்பு அலங்கார பூஜைகள் மற்றும் வேத ஹோமங்கள் கோவில் அர்ச்சகர்களின் ஒருங்கிணைப்புடன் நடைபெறும். தேதிகள் மற்றும் கட்டணம் மாதிரி குறிப்பாகும்.',
          image: poojaSpecialHomamImg,
          imageAlt: 'கோவில் மண்டபத்தில் நடைபெறும் புனித வேத ஹோமம்',
        },
      ],
    },
    festivals: {
      label: 'புனித நாட்காட்டி',
      heading: 'முக்கிய திருவிழாக்கள்',
      tamilSubheading: 'வருடாந்திர கோவில் உற்சவங்கள்',
      intro:
        'கீழே உள்ள அனைத்து திருவிழா தேதிகளும் கோவில் நிர்வாகத்தால் உறுதி செய்யப்படும் வரை மாதிரி குறிப்புகளாகும்.',
      items: [
        {
          id: 'thaipusam',
          title: 'தைப்பூசம்',
          dateBadge: 'தேதி: மாதிரி குறிப்பு (உறுதிப்படுத்தப்பட உள்ளது)',
          description:
            'முருகப்பெருமான் புனித வேல் பெற்ற நன்னாளை போற்றி காவடி மற்றும் சிறப்பு அபிஷேகத்துடன் கொண்டாடப்படும் விழா.',
          image: festivalThaipusamImg,
          imageAlt: 'தைப்பூச காவடி மற்றும் சாமந்தி மலர் அலங்கார கொண்டாட்டம்',
        },
        {
          id: 'skanda-sashti',
          title: 'ஸ்கந்த சஷ்டி',
          dateBadge: 'தேதி: மாதிரி குறிப்பு (உறுதிப்படுத்தப்பட உள்ளது)',
          description:
            'இருளை வென்று தெய்வீக ஞானம் திகழும் சூரசம்ஹாரத்துடன் நிறைவடையும் ஆறு நாள் பக்தி விரத திருவிழா.',
          image: festivalSkandaImg,
          imageAlt: 'ஸ்கந்த சஷ்டி மலர் அலங்காரம் மற்றும் விளக்குகள் கொண்ட மண்டபம்',
        },
        {
          id: 'panguni-uthiram',
          title: 'பங்குனி உத்திரம்',
          dateBadge: 'தேதி: மாதிரி குறிப்பு (உறுதிப்படுத்தப்பட உள்ளது)',
          description:
            'திருக்கல்யாண உற்சவம், சிறப்பு அலங்காரம் மற்றும் அன்னதானத்துடன் கொண்டாடப்படும் பௌர்ணமி திருவிழா.',
          image: festivalPanguniImg,
          imageAlt: 'பங்குனி உத்திரம் மலர் பல்லக்கு மற்றும் விழா பிரகாரம்',
        },
        {
          id: 'karthigai-deepam',
          title: 'கார்த்திகை தீபம்',
          dateBadge: 'தேதி: மாதிரி குறிப்பு (உறுதிப்படுத்தப்பட உள்ளது)',
          description:
            'ஆயிரக்கணக்கான மண் அகல் விளக்குகளால் கோவில் பிரகாரங்கள் ஒளிரும் புனித தீபத் திருவிழா.',
          image: festivalKarthigaiImg,
          imageAlt: 'கோவில் படிகளில் வரிசையாக ஒளிரும் கார்த்திகை அகல் விளக்குகள்',
        },
      ],
    },
    gallery: {
      label: 'காட்சித் தொகுப்பு (மாதிரி புகைப்படங்கள்)',
      heading: 'கோவில் புகைப்படத் தொகுப்பு',
      filters: [
        { id: 'all', label: 'அனைத்தும்' },
        { id: 'temple', label: 'கோவில்' },
        { id: 'deity', label: 'தெய்வம்' },
        { id: 'pooja', label: 'பூஜை' },
        { id: 'festivals', label: 'திருவிழாக்கள்' },
      ],
      closePreviewLabel: 'மூடு',
      items: [
        {
          id: 'gal-gopuram',
          category: 'temple',
          categoryLabel: 'கோவில்',
          caption: 'கோவில் கோபுரம்',
          modalCaption: 'கோவில் கட்டிடக்கலை — கோபுர மாதிரி காட்சி',
          image: heroGopuramImg,
          imageAlt: 'கோவில் கோபுரம் மாதிரி புகைப்படம்',
        },
        {
          id: 'gal-courtyard',
          category: 'temple',
          categoryLabel: 'கோவில்',
          caption: 'மண்டப பிரகாரம்',
          modalCaption: 'கோவில் கட்டிடக்கலை — மண்டப பிரகார மாதிரி காட்சி',
          image: aboutCourtyardImg,
          imageAlt: 'கோவில் மண்டப பிரகாரம் மாதிரி புகைப்படம்',
        },
        {
          id: 'gal-sanctum',
          category: 'deity',
          categoryLabel: 'தெய்வம்',
          caption: 'முருகப்பெருமான் சன்னதி',
          modalCaption: 'முருகப்பெருமான் சன்னதி — மாதிரி பக்தி காட்சி',
          image: deityMuruganImg,
          imageAlt: 'முருகப்பெருமான் சன்னதி மாதிரி புகைப்படம்',
        },
        {
          id: 'gal-aarti',
          category: 'pooja',
          categoryLabel: 'பூஜை',
          caption: 'தினசரி தீபாராதனை',
          modalCaption: 'தினசரி பூஜை — கற்பூர தீபாராதனை மாதிரி காட்சி',
          image: poojaDailyAartiImg,
          imageAlt: 'தீபாராதனை பூஜை மாதிரி புகைப்படம்',
        },
        {
          id: 'gal-abhishekam',
          category: 'pooja',
          categoryLabel: 'பூஜை',
          caption: 'புனித அபிஷேகம்',
          modalCaption: 'அபிஷேகம் — புனித கலசம் மற்றும் சந்தன வழிபாடு',
          image: poojaAbhishekamImg,
          imageAlt: 'அபிஷேக கலச வழிபாடு மாதிரி புகைப்படம்',
        },
        {
          id: 'gal-thaipusam',
          category: 'festivals',
          categoryLabel: 'திருவிழாக்கள்',
          caption: 'தைப்பூச காவடி',
          modalCaption: 'தைப்பூசம் — காவடி ஊர்வலம் மற்றும் மலர் அலங்காரம்',
          image: festivalThaipusamImg,
          imageAlt: 'தைப்பூச விழா மாதிரி புகைப்படம்',
        },
        {
          id: 'gal-skanda',
          category: 'festivals',
          categoryLabel: 'திருவிழாக்கள்',
          caption: 'ஸ்கந்த சஷ்டி',
          modalCaption: 'ஸ்கந்த சஷ்டி — அலங்கரிக்கப்பட்ட மண்டபம் மற்றும் விளக்குகள்',
          image: festivalSkandaImg,
          imageAlt: 'ஸ்கந்த சஷ்டி விழா மாதிரி புகைப்படம்',
        },
        {
          id: 'gal-karthigai',
          category: 'festivals',
          categoryLabel: 'திருவிழாக்கள்',
          caption: 'கார்த்திகை தீபம்',
          modalCaption: 'கார்த்திகை தீபம் — ஒளிரும் கோவில் படிக்கட்டுகள்',
          image: festivalKarthigaiImg,
          imageAlt: 'கார்த்திகை தீப விளக்குகள் மாதிரி புகைப்படம்',
        },
      ],
    },
    booking: {
      heading: 'இணைய வழி பூஜை முன்பதிவு',
      badge: 'மாதிரி செயல்பாடு',
      disclaimer:
        'இந்தப் படிவம் முன்பக்க மாதிரி காட்சிக்காக மட்டுமே. எந்த நேரடி முன்பதிவும் அனுப்பப்படவோ சேமிக்கப்படவோ இல்லை.',
      devoteeNameLabel: 'பக்தரின் பெயர்',
      devoteeNamePlaceholder: 'பக்தரின் முழுப் பெயரை உள்ளிடவும்',
      mobileLabel: 'கைபேசி எண்',
      mobilePlaceholder: '+91 00000 00000',
      poojaSelectLabel: 'பூஜை தேர்வு',
      dateLabel: 'விருப்பத் தேதி',
      submitBtn: 'முன்பதிவு சமர்ப்பிக்க',
      confirmationTemplate: (poojaName, date) =>
        `மாதிரி உறுதிப்படுத்தல்: ${date} அன்று "${poojaName}" பூஜைக்கான மாதிரி கோரிக்கை காட்டப்பட்டது. இது முன்பக்க மாதிரி மட்டுமே — உண்மையான முன்பதிவு செய்யப்படவோ சேமிக்கப்படவோ இல்லை.`,
    },
    donation: {
      heading: 'திருக்கோவில் நன்கொடை',
      badge: 'மாதிரி காட்சி மட்டுமே',
      disclaimer:
        'காட்சி மாதிரி மட்டுமே. இந்த முன்னோட்டத்தில் கட்டணச் செயலாக்கம் இணைக்கப்படவோ இயக்கப்படவோ இல்லை.',
      devoteeNameLabel: 'பக்தரின் பெயர்',
      devoteeNamePlaceholder: 'பக்தரின் முழுப் பெயரை உள்ளிடவும்',
      amountLabel: 'தொகை (மாதிரி நாணயம்)',
      amountPlaceholder: 'தொகையை உள்ளிடவும் (உ-ம்: 501)',
      purposeLabel: 'நன்கொடை நோக்கம்',
      purposes: [
        'பொது திருக்கோவில் காணிக்கை',
        'அன்னதான சேவை',
        'கோவில் பராமரிப்பு',
        'திருவிழா உபயம்',
      ],
      submitBtn: 'கட்டணத்திற்குத் தொடரவும்',
      demoNotice:
        'காட்சி மாதிரி மட்டுமே: எந்தக் கட்டண நுழைவாயிலும் இணைக்கப்படவில்லை. அதிகாரப்பூர்வ நன்கொடை வழிகள் கோவில் நிர்வாகத்தால் இணைக்கப்படும்.',
    },
    contact: {
      label: 'வருகையும் தொடர்பும்',
      heading: 'தொடர்பு மற்றும் இருப்பிடம்',
      tamilSubheading: 'கோவில் முகவரி மற்றும் தரிசன நேரங்கள்',
      addressTitle: 'கோவில் முகவரி (மாதிரி குறிப்பு)',
      addressBody:
        '[தெரு முகவரி, பகுதி, நகரம், மாநிலம் & அஞ்சல் குறியீடு — கோவில் நிர்வாகத்தால் புதுப்பிக்கப்படும்]',
      phoneTitle: 'தொலைபேசி (மாதிரி குறிப்பு)',
      phoneBody: '[+91 00000 00000 — கோவில் அலுவலக மாதிரி எண்]',
      hoursTitle: 'தரிசன நேரங்கள் (மாதிரி குறிப்பு)',
      hoursBody: '[காலை & மாலை தரிசன நேரங்கள் — கோவில் நிர்வாகத்தால் உறுதி செய்யப்படும்]',
      mapTitle: 'கூகுள் வரைபடம் (மாதிரி இடம்)',
      mapBody:
        '[அதிகாரப்பூர்வ கோவில் முகவரி மற்றும் இருப்பிடத் தகவல் வழங்கப்பட்ட பின் நேரடி வரைபடம் இங்கே தோன்றும்.]',
    },
    footer: {
      title: 'ஓம் சக்தி முருகன் திருக்கோவில்',
      tamilTitle: 'Om Sakthi Murugan Temple',
      description:
        'பிரார்த்தனை, பாரம்பரிய பூஜைகள் மற்றும் ஆன்மீக அமைதிக்காக பக்தர்களை வரவேற்கும் முருகப்பெருமானின் புனித ஆலயம்.',
      quickLinksTitle: 'விரைவு இணைப்புகள்',
      contactTitle: 'தொடர்பு விவரங்கள் (மாதிரி குறிப்புகள்)',
      addressLine: 'முகவரி: [கோவில் முகவரி மாதிரி குறிப்பு]',
      phoneLine: 'தொலைபேசி: [+91 00000 00000 மாதிரி குறிப்பு]',
      hoursLine: 'நேரம்: [தரிசன நேரங்கள் மாதிரி குறிப்பு]',
      copyright: '© 2026 ஓம் சக்தி முருகன் திருக்கோவில். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      previewNote: 'இணையதள வடிவமைப்பு முன்னோட்டம் — அதிகாரப்பூர்வ விவரங்கள் உறுதி செய்யப்பட உள்ளன',
    },
  },
};

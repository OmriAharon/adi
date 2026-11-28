// All site copy, per language. Edit text here, then `npm run build`.

export const SITE_URL = 'https://adigoldshtein.com';
export const EMAIL = 'dradigoldshtein@gmail.com';
// Google Analytics 4 Measurement ID (looks like 'G-XXXXXXXXXX'). Leave empty to turn analytics
// and the cookie banner off. GA only loads after a visitor accepts, and never on preview builds.
export const GA_MEASUREMENT_ID = 'G-8Q55DKJS4R';
export const CONTACT_ENDPOINT = 'https://fd3kjuggg1.execute-api.eu-west-2.amazonaws.com/prod/SendEmail';

export const content = {
  he: {
    lang: 'he',
    dir: 'rtl',
    locale: 'he_IL',
    path: '/',
    switchLabel: 'English',
    switchHref: '/en',
    switchLang: 'en',

    title: 'ד״ר עדי גולדשטיין אהרון | טיפולי שורש ואנדודונטיה במיקרוסקופ',
    description: 'ד״ר עדי גולדשטיין אהרון עוסקת באנדודונטיה – טיפולי שורש, חידושי טיפולי שורש, טראומה דנטלית וכירורגיה אנדודונטית. כלל הטיפולים מבוצעים תחת מיקרוסקופ אנדודונטי.',

    name: 'ד״ר עדי גולדשטיין אהרון',
    nameShort: 'ד״ר עדי גולדשטיין אהרון',
    role: 'אנדודונטיה · טיפולי שורש במיקרוסקופ',

    nav: { about: 'אודות', treatments: 'תחומי טיפול', recommendations: 'המלצות', contact: 'צור קשר' },
    skip: 'דלג לתוכן',

    hero: {
      titlePrefix: 'ד״ר',
      titleName: 'עדי גולדשטיין אהרון',
      lead: 'ד״ר עדי גולדשטיין אהרון עוסקת באנדודונטיה – טיפולי שורש, חידושי טיפולי שורש, טיפול בטראומה דנטלית וכירורגיה אנדודונטית. כלל הטיפולים מבוצעים תחת מיקרוסקופ אנדודונטי, לדיוק מרבי ולשימור השן הטבעית.',
      cta: 'לתיאום ייעוץ',
      ctaSecondary: 'תחומי טיפול',
      imageAlt: 'ד״ר עדי גולדשטיין אהרון במרפאה',
      badge: 'כלל הטיפולים מבוצעים תחת מיקרוסקופ אנדודונטי',
    },

    about: {
      eyebrow: 'אודות',
      title: 'הכשרה, הוראה וניסיון קליני',
      intro: 'שילוב של עשייה אקדמית בפקולטה לרפואת שיניים באוניברסיטת תל אביב עם ניסיון קליני רב שנים.',
      items: [
        { icon: 'graduation', text: 'בוגרת אוניברסיטת תל אביב משנת 2017' },
        { icon: 'presentation', text: 'ראשת קורס טיפולי שורש באוניברסיטת תל אביב' },
        { icon: 'landmark', text: 'סגל אקדמי באוניברסיטת תל אביב' },
        { icon: 'stethoscope', text: 'מדריכה קלינית מעל 7 שנים' },
        { icon: 'wind', text: 'מטפלת בגז צחוק' },
      ],
    },

    treatments: {
      eyebrow: 'תחומי טיפול',
      title: 'שימור השן הטבעית, בדיוק מרבי',
      items: [
        { icon: 'tooth', title: 'טיפולי שורש', text: 'טיפול בעצב השן שהודלק או נפגע, להקלה על הכאב ולשימור השן הטבעית.' },
        { icon: 'refresh', title: 'חידושי טיפולי שורש', text: 'טיפול מחודש בשן שעברה בעבר טיפול שורש ולא החלימה כמצופה.' },
        { icon: 'shield', title: 'טראומה דנטלית', text: 'אבחון וטיפול בשיניים שנפגעו בחבלה – שבר, תזוזה או עקירה.' },
        { icon: 'scalpel', title: 'כירורגיה אנדודונטית', text: 'טיפול כירורגי באזור קצה השורש, כאשר טיפול שמרני אינו מספיק.' },
      ],
    },

    microscope: {
      title: 'כלל הטיפולים מבוצעים תחת מיקרוסקופ אנדודונטי',
      imageAlt: 'ד״ר עדי גולדשטיין אהרון ליד המיקרוסקופ האנדודונטי במרפאה',
      slider: { label: 'תמונות מהמרפאה', prev: 'התמונה הקודמת', next: 'התמונה הבאה', go: 'מעבר לתמונה' },
      workAlt: ['ד״ר עדי גולדשטיין אהרון מטפלת במטופל תחת המיקרוסקופ האנדודונטי', 'ד״ר עדי גולדשטיין אהרון ועמית לעבודה מטפלים במטופל תחת המיקרוסקופ האנדודונטי'],
      text: 'הגדלה ותאורה מתקדמות מאפשרות לראות ולטפל בפרטים הקטנים ביותר – בדיוק, בעדינות ותוך שימור מרבי של רקמת השן.',
    },

    recommendations: {
      eyebrow: 'המלצות',
      title: 'מילים טובות ממטופלים',
      intro: 'מכתבי תודה והמלצות בכתב יד שנכתבו לד״ר עדי גולדשטיין אהרון. שמות ופרטי קשר הוסתרו לשמירה על פרטיות המטופלים.',
      itemAlt: 'המלצה בכתב יד ממטופל/ת',
      hint: 'לחיצה על המכתב מגדילה אותו',
      lightbox: { close: 'סגירה', prev: 'הקודם', next: 'הבא', label: 'המלצות מטופלים' },
    },

    contact: {
      eyebrow: 'צור קשר',
      title: 'נשמח לעמוד לרשותך',
      text: 'השאירו פרטים ונחזור אליכם בהקדם, או כתבו לנו ישירות במייל.',
      emailLabel: 'אימייל',
      form: {
        name: 'שם מלא',
        email: 'אימייל',
        phone: 'טלפון',
        message: 'במה נוכל לעזור?',
        submit: 'שליחה',
        sending: 'שולח…',
        sent: 'תודה! ההודעה נשלחה ונחזור אליך בהקדם.',
        error: 'אירעה שגיאה בשליחה. אפשר לנסות שוב או לכתוב לנו ישירות במייל.',
        required: 'נא למלא טלפון או אימייל.',
        invalidEmail: 'כתובת האימייל אינה תקינה.',
      },
    },

    consent: {
      text: 'אנו משתמשים ב־Google Analytics (עוגיות סטטיסטיקה) כדי להבין איך גולשים משתמשים באתר.',
      accept: 'אישור',
      decline: 'לא תודה',
      manage: 'העדפות עוגיות',
      more: 'למידע נוסף',
    },

    footer: { rights: 'כל הזכויות שמורות.', privacy: 'מדיניות פרטיות' },

    privacy: {
      path: '/privacy',
      switchPath: '/privacy/en',
      title: 'מדיניות פרטיות',
      updated: 'עודכן לאחרונה: 28 בנובמבר 2026',
      intro: 'אתר זה מופעל על ידי ד״ר עדי גולדשטיין אהרון. כאן מפורט איזה מידע נאסף באתר, למה, ואיך אפשר לפנות אלינו בנושא.',
      back: 'חזרה לאתר',
      sections: [
        { h: 'טופס יצירת הקשר', p: [
          'כשממלאים את טופס יצירת הקשר אנו מקבלים את הפרטים שהוזנו בו: שם, טלפון, אימייל ותוכן ההודעה. הפרטים נשלחים בדוא״ל אל המרפאה, באמצעות שירות ענן (Amazon Web Services), ומשמשים אך ורק כדי לחזור אליכם ולענות על פנייתכם. הם אינם נמכרים ואינם מועברים לצד שלישי לצורכי שיווק.',
          'מומלץ לא לכלול בטופס מידע רפואי מפורט. את הפרטים הרפואיים נברר בשיחה או בפגישה.',
        ] },
        { h: 'סטטיסטיקות שימוש (Google Analytics)', p: [
          'באישורכם בלבד, האתר משתמש ב־Google Analytics 4 כדי להבין כמה גולשים מבקרים באתר, אילו עמודים הם צופים בהם ובאיזה סוג מכשיר. השירות משתמש בעוגיות ומעביר נתוני שימוש לחברת Google, שמעבדת אותם בהתאם למדיניות הפרטיות שלה. אנו לא מפעילים תכונות פרסום או התאמה אישית של Google ולא מנסים לזהות גולשים בודדים.',
          'ללא אישורכם לא נטען Google Analytics ולא נשלח מידע אל Google. אפשר לשנות את הבחירה בכל עת דרך הקישור "העדפות עוגיות" בתחתית כל עמוד.',
        ] },
        { h: 'אחסון האתר', p: [
          'האתר מתארח בשירות Firebase Hosting של Google. כמו בכל אתר, שרת האירוח עשוי לתעד נתונים טכניים סטנדרטיים, כגון כתובת IP וסוג הדפדפן, לצורכי אבטחה ותפעול.',
        ] },
        { h: 'המלצות מטופלים', p: [
          'המכתבים המוצגים באתר מפורסמים לאחר הסתרת שמות ופרטי קשר.',
        ] },
        { h: 'הזכויות שלכם', p: [
          'אתם רשאים לבקש לעיין במידע שנשמר עליכם, לתקן אותו או למחוק אותו, בהתאם לדין החל, ובכלל זה חוק הגנת הפרטיות, התשמ״א–1981. לבקשות כאלה ולכל שאלה בנושא פרטיות אפשר לפנות אלינו בדוא״ל.',
        ] },
        { h: 'שינויים במדיניות', p: [
          'ייתכנו עדכונים במדיניות זו. הגרסה העדכנית תפורסם תמיד בעמוד זה.',
        ] },
      ],
    },
    notFound: { title: 'הדף לא נמצא', text: 'ייתכן שהקישור שגוי או שהדף הועבר.', back: 'לדף הבית' },
  },

  en: {
    lang: 'en',
    dir: 'ltr',
    locale: 'en_US',
    path: '/en',
    switchLabel: 'עברית',
    switchHref: '/',
    switchLang: 'he',

    title: 'Dr. Adi Goldshtein Aharon | Endodontics & Microscope Root Canal Treatment',
    description: 'Dr. Adi Goldshtein Aharon practices endodontics: root canal treatment, root canal retreatment, dental trauma and endodontic surgery. All treatments are performed under an endodontic microscope.',

    name: 'Dr. Adi Goldshtein Aharon',
    nameShort: 'Dr. Adi Goldshtein Aharon',
    role: 'Endodontics · Microscope root canal treatment',

    nav: { about: 'About', treatments: 'Treatments', recommendations: 'Recommendations', contact: 'Contact' },
    skip: 'Skip to content',

    hero: {
      titlePrefix: 'Dr.',
      titleName: 'Adi Goldshtein Aharon',
      lead: 'Dr. Adi Goldshtein Aharon practices endodontics: root canal treatment, root canal retreatment, dental trauma care and endodontic surgery. All treatments are performed under an endodontic microscope, for maximum precision and preservation of the natural tooth.',
      cta: 'Book a consultation',
      ctaSecondary: 'Treatments',
      imageAlt: 'Dr. Adi Goldshtein Aharon at the clinic',
      badge: 'All treatments are performed under an endodontic microscope',
    },

    about: {
      eyebrow: 'About',
      title: 'Training, teaching and clinical experience',
      intro: 'Academic work at the Tel Aviv University School of Dental Medicine, combined with years of clinical practice.',
      items: [
        { icon: 'graduation', text: 'Tel Aviv University graduate, class of 2017' },
        { icon: 'presentation', text: 'Head of the endodontics course at Tel Aviv University' },
        { icon: 'landmark', text: 'Academic faculty member at Tel Aviv University' },
        { icon: 'stethoscope', text: 'Clinical instructor for over 7 years' },
        { icon: 'wind', text: 'Treatment with nitrous oxide (laughing gas)' },
      ],
    },

    treatments: {
      eyebrow: 'Treatments',
      title: 'Saving the natural tooth, with precision',
      items: [
        { icon: 'tooth', title: 'Root canal treatment', text: 'Treating an inflamed or damaged tooth nerve to relieve pain and preserve the natural tooth.' },
        { icon: 'refresh', title: 'Root canal retreatment', text: 'Re-treating a tooth that had a root canal in the past and has not healed as expected.' },
        { icon: 'shield', title: 'Dental trauma', text: 'Diagnosis and care for teeth injured by impact: fractures, displacement or knocked-out teeth.' },
        { icon: 'scalpel', title: 'Endodontic surgery', text: 'Surgical treatment around the root tip, when conventional treatment is not enough.' },
      ],
    },

    microscope: {
      title: 'Every treatment is performed under an endodontic microscope',
      imageAlt: 'Dr. Adi Goldshtein Aharon beside the endodontic microscope at the clinic',
      slider: { label: 'Photos from the clinic', prev: 'Previous photo', next: 'Next photo', go: 'Go to photo' },
      workAlt: ['Dr. Adi Goldshtein Aharon treating a patient under the endodontic microscope', 'Dr. Adi Goldshtein Aharon and a colleague treating a patient under the endodontic microscope'],
      text: 'Advanced magnification and illumination make it possible to see and treat the finest details: precisely, gently, and preserving as much of the tooth as possible.',
    },

    recommendations: {
      eyebrow: 'Recommendations',
      title: 'Kind words from patients',
      intro: 'Handwritten thank-you notes and recommendations written to Dr. Adi Goldshtein Aharon (in Hebrew). Names and contact details have been covered to protect patient privacy.',
      itemAlt: 'Handwritten recommendation from a patient',
      hint: 'Click a note to enlarge it',
      lightbox: { close: 'Close', prev: 'Previous', next: 'Next', label: 'Patient recommendations' },
    },

    contact: {
      eyebrow: 'Contact',
      title: 'We would be glad to help',
      text: 'Leave your details and we will get back to you soon, or email us directly.',
      emailLabel: 'Email',
      form: {
        name: 'Full name',
        email: 'Email',
        phone: 'Phone',
        message: 'How can we help?',
        submit: 'Send',
        sending: 'Sending…',
        sent: 'Thank you! Your message was sent and we will be in touch soon.',
        error: 'Something went wrong. Please try again, or email us directly.',
        required: 'Please enter a phone number or an email.',
        invalidEmail: 'Please check the email address.',
      },
    },

    consent: {
      text: 'We use Google Analytics (statistics cookies) to understand how the site is used.',
      accept: 'Accept',
      decline: 'No thanks',
      manage: 'Cookie preferences',
      more: 'Learn more',
    },

    footer: { rights: 'All rights reserved.', privacy: 'Privacy policy' },

    privacy: {
      path: '/privacy/en',
      switchPath: '/privacy',
      title: 'Privacy policy',
      updated: 'Last updated: 28 November 2026',
      intro: 'This website is operated by Dr. Adi Goldshtein Aharon. This page explains what information the site collects, why, and how to contact us about it.',
      back: 'Back to the site',
      sections: [
        { h: 'Contact form', p: [
          'When you use the contact form we receive what you enter: your name, phone number, email and message. The details are emailed to the clinic through a cloud service (Amazon Web Services) and are used only to get back to you and answer your enquiry. They are not sold and are not shared with third parties for marketing.',
          'Please do not include detailed medical information in the form. We will go over medical details with you by phone or in person.',
        ] },
        { h: 'Usage statistics (Google Analytics)', p: [
          'Only if you accept, the site uses Google Analytics 4 to understand how many people visit, which pages they view and what type of device they use. The service uses cookies and sends usage data to Google, which processes it under its own privacy policy. We do not enable Google advertising or personalization features and we do not try to identify individual visitors.',
          'If you do not accept, Google Analytics is not loaded and no data is sent to Google. You can change your choice at any time with the "Cookie preferences" link at the bottom of every page.',
        ] },
        { h: 'Website hosting', p: [
          'The site is hosted on Google Firebase Hosting. As with any website, the hosting server may record standard technical data, such as your IP address and browser type, for security and operation.',
        ] },
        { h: 'Patient recommendations', p: [
          'The letters shown on the site are published with names and contact details covered.',
        ] },
        { h: 'Your rights', p: [
          'You may ask to see the information held about you, to correct it or to have it deleted, as provided by applicable law, including Israel\'s Privacy Protection Law, 5741-1981. For such requests, or any privacy question, please email us.',
        ] },
        { h: 'Changes to this policy', p: [
          'This policy may be updated. The current version is always published on this page.',
        ] },
      ],
    },
    notFound: { title: 'Page not found', text: 'The link may be wrong, or the page has moved.', back: 'Back to home' },
  },
};

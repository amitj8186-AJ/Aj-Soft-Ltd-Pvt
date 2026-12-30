export interface PolicySectionItem {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyDocument {
  id: 'privacy' | 'deletion' | 'terms';
  label: string;
  title: string;
  effectiveDate: string;
  intro: string;
  sections: PolicySectionItem[];
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
}

export const SITE_INFO = {
  brandName: 'AJ Soft Solutions',
  legalName: 'AJ SOFT SOLUTIONS',
  tagline: 'Independent Android app and mobile game studio based in India.',
  supportEmail: 'amitj8186@gmail.com',
  websiteUrl: 'https://aj-soft-solutions.blogspot.com/',
  dunsNumber: '310590093',
  addressLines: [
    'S/O Manik Lal Jaiswal, Papaundh, Beohari',
    'Shahdol, Madhya Pradesh 484774',
    'India',
  ],
  locationShort: 'Shahdol, Madhya Pradesh, India',
  responseTime: 'Within 2–3 business days',
  heroImage: '/src/assets/images/hero_mobile_studio_1798628492469.jpg',
  studioImage: '/src/assets/images/studio_craft_detail_1798628493435.jpg',
  featuredAppImage: '/src/assets/images/car_escape_feature_1798628494813.jpg',
} as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Casual Mobile Games',
    description:
      'Focused puzzle and brain-teaser experiences engineered for smooth frame rates, short play sessions, and clear touch controls across everyday Android phones.',
  },
  {
    number: '02',
    title: 'Lightweight Android Apps',
    description:
      'Practical mobile utilities designed with small download sizes, straightforward navigation, and dependable offline-first behavior wherever possible.',
  },
  {
    number: '03',
    title: 'Responsible Publishing & Support',
    description:
      'Clear privacy disclosures, timely Google Play policy updates, and direct email support so players and users always have a real person to contact.',
  },
];

export const FEATURED_APP = {
  name: 'Car Escape: Traffic Puzzle',
  category: 'Puzzle Game',
  platform: 'Android · Google Play',
  summary:
    'A clean grid-based traffic puzzle where players clear blocked lanes by sliding vehicles out in the right sequence. Built for quick thinking, relaxed pacing, and responsive one-handed play.',
  highlights: [
    'Intuitive touch controls designed for single-handed mobile play',
    'Progressive parking and intersection clearing challenges',
    'Optimized to run smoothly on a wide range of Android devices',
  ],
} as const;

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    effectiveDate: 'December 30, 2026',
    intro:
      'AJ SOFT SOLUTIONS ("we", "our", or "us") builds and publishes Android applications and mobile games on Google Play. This Privacy Policy describes what information may be processed when you use our apps and how you can reach us with questions.',
    sections: [
      {
        heading: '1. Information Collection and Use',
        paragraphs: [
          'We design our apps to collect only the information needed for core functionality, stability, and advertising support. Depending on the app you use, standard technical data such as device model, Android OS version, app version, crash diagnostics, and resettable advertising identifiers may be processed automatically by trusted platform services.',
        ],
      },
      {
        heading: '2. Third-Party Services',
        paragraphs: [
          'Certain apps published by AJ SOFT SOLUTIONS integrate third-party SDKs that operate under their own privacy terms:',
        ],
        bullets: [
          'Google Play Services — core Android distribution, updates, and optional game services.',
          'Google AdMob — advertising delivery, frequency capping, and basic fraud prevention.',
          'Firebase Crashlytics / Analytics — performance monitoring and crash reporting where enabled.',
        ],
      },
      {
        heading: '3. Data Sharing and Security',
        paragraphs: [
          'We do not sell your personal information to third parties. Information processed through third-party services is transmitted over encrypted connections (HTTPS/TLS) in line with industry standards and Google Play Developer policies.',
        ],
      },
      {
        heading: "4. Children's Privacy",
        paragraphs: [
          "Unless specifically identified as family-directed on an app's Google Play listing, our apps are not directed toward children under 13. If you believe a child has submitted personal information to us, please contact us so we can review and remove it promptly.",
        ],
      },
      {
        heading: '5. Policy Updates',
        paragraphs: [
          'We may revise this Privacy Policy as our apps or legal requirements evolve. Any updates will be published on this page with an updated effective date.',
        ],
      },
    ],
  },
  {
    id: 'deletion',
    label: 'Data Deletion',
    title: 'Data Deletion & User Rights',
    effectiveDate: 'December 30, 2026',
    intro:
      'AJ SOFT SOLUTIONS respects your control over personal information. If an app you use from our studio stores account, support, or diagnostic records, you can request deletion directly.',
    sections: [
      {
        heading: 'How to Request Deletion',
        paragraphs: [
          'Send an email to amitj8186@gmail.com with the subject line "Data Deletion Request" and include the following details so we can locate any relevant records accurately:',
        ],
        bullets: [
          'The exact name of the AJ SOFT SOLUTIONS app or game',
          'Any email address or account identifier associated with your request (if applicable)',
          'A brief note describing the data you want deleted',
        ],
      },
      {
        heading: 'Local App Data & Advertising ID',
        paragraphs: [
          'For apps that store progress solely on your device, clearing app storage or uninstalling the app from Android Settings immediately removes local data. You can also reset or delete your Android Advertising ID inside your device Google settings.',
        ],
      },
      {
        heading: 'Processing Timeline',
        paragraphs: [
          'We acknowledge deletion requests within 2–3 business days and process verified deletions within 30 days, except where limited retention is required by law.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    label: 'Terms of Use',
    title: 'Terms of Use',
    effectiveDate: 'December 30, 2026',
    intro:
      'By downloading or using any mobile application or game published by AJ SOFT SOLUTIONS, you agree to these standard terms of use.',
    sections: [
      {
        heading: '1. License to Use',
        paragraphs: [
          'We grant you a limited, non-exclusive, non-transferable license to download and use our apps on compatible Android devices for personal, non-commercial use in accordance with Google Play Terms of Service.',
        ],
      },
      {
        heading: '2. Intellectual Property',
        paragraphs: [
          'All app designs, code, graphics, and original game assets provided by AJ SOFT SOLUTIONS remain the property of AJ SOFT SOLUTIONS or respective licensors. Please do not copy, redistribute, or reverse engineer our software.',
        ],
      },
      {
        heading: '3. Availability and Updates',
        paragraphs: [
          'We continually update our apps to fix bugs, enhance compatibility, and meet current Google Play requirements. We cannot guarantee uninterrupted availability of every feature on every device or OS version.',
        ],
      },
      {
        heading: '4. Contact Information',
        paragraphs: [
          'For licensing, feedback, or legal questions, please reach out to amitj8186@gmail.com or write to S/O Manik Lal Jaiswal, Papaundh, Beohari, Shahdol, Madhya Pradesh 484774, India.',
        ],
      },
    ],
  },
];

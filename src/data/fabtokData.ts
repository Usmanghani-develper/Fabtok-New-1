export const APK_DOWNLOAD_URL =
  'https://github.com/Usmanghani-develper/fabtok-vpn/releases/download/v1.0.0/fabtok-vpn.apk';

export const SUPPORT_EMAIL = 'support@fabtokvpn.com';

export interface VpnLocationItem {
  id: 'usa' | 'uk';
  country: string;
  shortLabel: string;
  subtitle: string;
  code: string;
  flagLabel: string;
}

export const SUPPORTED_LOCATIONS: VpnLocationItem[] = [
  {
    id: 'usa',
    country: 'United States',
    shortLabel: 'USA',
    subtitle: 'USA Location',
    code: 'US',
    flagLabel: 'United States flag',
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    shortLabel: 'UK',
    subtitle: 'UK Location',
    code: 'GB',
    flagLabel: 'United Kingdom flag',
  },
];

export interface TrustMetric {
  value: string;
  label: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: 'USA & UK',
    label: 'Supported locations',
  },
  {
    value: 'Android',
    label: 'Mobile experience',
  },
  {
    value: 'Creator Focused',
    label: 'Designed for research workflows',
  },
];

export interface FeatureItem {
  id: 'privacy' | 'easy' | 'locations';
  title: string;
  description: string;
  accent: 'purple' | 'blue';
}

export const FEATURES_LIST: FeatureItem[] = [
  {
    id: 'privacy',
    title: 'Privacy-Focused Connection',
    description:
      'Connect through supported VPN endpoints with encrypted connections, subject to the implemented security configuration.',
    accent: 'purple',
  },
  {
    id: 'easy',
    title: 'Easy to Install and Use',
    description:
      'Download the Android application, select your preferred location, and connect through a simple interface.',
    accent: 'purple',
  },
  {
    id: 'locations',
    title: 'USA & UK Locations',
    description:
      'Explore supported USA and UK VPN locations for international content research and digital workflows.',
    accent: 'blue',
  },
];

export interface PlatformItem {
  id: string;
  name: string;
  status: 'available' | 'future';
  statusLabel: string;
}

export const PLATFORMS: PlatformItem[] = [
  {
    id: 'android',
    name: 'Android',
    status: 'available',
    statusLabel: 'Available Now',
  },
  {
    id: 'windows',
    name: 'Windows',
    status: 'future',
    statusLabel: 'Planned',
  },
  {
    id: 'macos',
    name: 'macOS',
    status: 'future',
    statusLabel: 'Planned',
  },
  {
    id: 'ios',
    name: 'iOS',
    status: 'future',
    statusLabel: 'Planned',
  },
  {
    id: 'linux',
    name: 'Linux',
    status: 'future',
    statusLabel: 'Planned',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-fabtok',
    question: 'What is FabTok VPN?',
    answer:
      'FabTok VPN is an Android VPN application designed for content creators and users interested in international content research and digital workflows.',
  },
  {
    id: 'which-locations',
    question: 'Which locations are available?',
    answer: 'FabTok VPN currently offers supported USA and UK VPN locations.',
  },
  {
    id: 'available-for-android',
    question: 'Is FabTok VPN available for Android?',
    answer:
      'Yes. You can download the Android APK from our official download link.',
  },
  {
    id: 'guarantee-tiktok-views',
    question: 'Can FabTok VPN guarantee USA TikTok views?',
    answer:
      'No. FabTok VPN does not guarantee changes to how TikTok or other platforms determine audience location, reach, recommendations, or account distribution.',
  },
  {
    id: 'is-free',
    question: 'Is FabTok VPN free?',
    answer:
      'Visit our pricing page or contact us for current subscription availability and pricing.',
  },
  {
    id: 'how-to-install',
    question: 'How do I install FabTok VPN?',
    answer:
      'Download the official APK, review your Android installation settings, install the application, and follow the in-app connection instructions.',
  },
  {
    id: 'contact-support',
    question: 'How can I contact support?',
    answer:
      'Contact our support team through the official contact information published on this website.',
  },
];

export interface InstallStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const INSTALL_STEPS: InstallStep[] = [
  {
    stepNumber: '01',
    title: 'Download the Official APK',
    description:
      'Tap any Download APK button on this page to get the official v1.0.0 Android package directly from our GitHub release.',
  },
  {
    stepNumber: '02',
    title: 'Review Android Install Settings',
    description:
      'Open the downloaded fabtok-vpn.apk file. If prompted by Android, review and allow installation from your browser or file manager.',
  },
  {
    stepNumber: '03',
    title: 'Install & Select a Location',
    description:
      'Complete installation, open FabTok VPN, choose either the USA or UK location, and follow the in-app connection prompt.',
  },
];

export type InfoModalType =
  | 'install-guide'
  | 'support'
  | 'privacy'
  | 'terms'
  | 'refund'
  | null;

export interface LegalDocContent {
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

export const INFO_MODALS: Record<Exclude<InfoModalType, null>, LegalDocContent> = {
  'install-guide': {
    title: 'Android Installation Guide',
    subtitle: 'Official setup instructions for FabTok VPN (v1.0.0 APK)',
    sections: [
      {
        heading: '1. Download the official release file',
        body: 'Download fabtok-vpn.apk directly from the official FabTok VPN GitHub release link provided on this website.',
      },
      {
        heading: '2. Allow APK installation on Android',
        body: 'When opening the APK from your notifications or Files app, Android may ask you to permit installing apps from your browser. Review this setting carefully in Android Settings before proceeding.',
      },
      {
        heading: '3. Connect to USA or UK',
        body: 'Launch FabTok VPN after installation completes, choose USA or UK from the supported locations list, and confirm the Android VPN connection permission prompt.',
      },
    ],
  },
  support: {
    title: 'Contact Support',
    subtitle: 'Official support & subscription inquiries for FabTok VPN',
    sections: [
      {
        heading: 'Support Channels',
        body: `For installation help, subscription availability, pricing details, or account questions, reach out to our support team at ${SUPPORT_EMAIL}.`,
      },
      {
        heading: 'Official Release Repository',
        body: 'Always ensure you are running the latest official APK distributed via our published release link on GitHub.',
      },
      {
        heading: 'Platform Scope Notice',
        body: 'FabTok VPN provides access to supported USA and UK VPN locations for international content research. We cannot guarantee changes to how third-party social platforms determine audience location, reach, or recommendations.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'FabTok VPN Data & Privacy Principles',
    sections: [
      {
        heading: 'Connection Scope',
        body: 'FabTok VPN routes your Android device connection through supported USA or UK VPN endpoints according to the active security configuration inside the application.',
      },
      {
        heading: 'Website Interactions',
        body: 'This landing page does not collect personal profiles, browser tracking beacons, or third-party advertising cookies. Direct APK downloads are served from our official GitHub release link.',
      },
      {
        heading: 'Support Communications',
        body: `If you contact ${SUPPORT_EMAIL}, your email address and message content are used solely to respond to your support or pricing inquiry.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Acceptable Use & Service Scope',
    sections: [
      {
        heading: 'Intended Use',
        body: 'FabTok VPN is built for content creators, social media managers, digital marketers, and researchers conducting international content workflows across supported USA and UK locations.',
      },
      {
        heading: 'No Platform Outcome Guarantees',
        body: 'FabTok VPN does not guarantee changes to how TikTok, Instagram, YouTube, or other platforms determine audience location, reach, recommendations, or account distribution.',
      },
      {
        heading: 'Supported Platforms',
        body: 'FabTok VPN is currently provided as an Android APK. Additional desktop and mobile operating systems listed as planned are not yet available.',
      },
    ],
  },
  refund: {
    title: 'Refund Policy',
    subtitle: 'Subscription & Refund Information',
    sections: [
      {
        heading: 'Subscription Inquiries',
        body: `FabTok VPN subscription availability and billing terms are shared directly through our official support channel (${SUPPORT_EMAIL}) or active checkout disclosures.`,
      },
      {
        heading: 'Requesting Assistance',
        body: 'If you experience a technical issue preventing connection to supported USA or UK locations on a compatible Android device, contact support with your purchase details for assistance.',
      },
    ],
  },
};

import React, { useId } from 'react';

interface FabTokLogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function FabTokLogo({ className = '', size = 'md' }: FabTokLogoProps) {
  const gradId = useId();
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const dim = size === 'sm' ? 28 : 32;
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B29AFF" />
            <stop offset="55%" stopColor="#917BFF" />
            <stop offset="100%" stopColor="#55C8FF" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill={`url(#${gradId})`} />
        <path
          d="M18 7.5L26 11.1V17.4C26 22.3 22.6 26.7 18 28.5C13.4 26.7 10 22.3 10 17.4V11.1L18 7.5Z"
          fill="#08090D"
          fillOpacity="0.88"
        />
        <path
          d="M15.2 14.2H21.4V16.4H17.6V18.1H20.6V20.2H17.6V23.4H15.2V14.2Z"
          fill={`url(#${gradId})`}
        />
      </svg>
      <span className={`${textSize} font-bold tracking-tight text-white`}>
        FabTok <span className="font-semibold text-[#B29AFF]">VPN</span>
      </span>
    </span>
  );
}

export function UsaFlagIcon({ className = 'w-6 h-6' }: { className?: string }) {
  const clipId = useId();
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      className={`${className} rounded-full shrink-0`}
      aria-hidden="true"
      focusable="false"
    >
      <clipPath id={clipId}>
        <circle cx="14" cy="14" r="14" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="28" height="28" fill="#FFFFFF" />
        <rect y="0" width="28" height="3.5" fill="#D83848" />
        <rect y="7" width="28" height="3.5" fill="#D83848" />
        <rect y="14" width="28" height="3.5" fill="#D83848" />
        <rect y="21" width="28" height="3.5" fill="#D83848" />
        <rect y="25.5" width="28" height="2.5" fill="#D83848" />
        <rect width="14" height="14" fill="#2A4480" />
        <circle cx="4" cy="4" r="1" fill="#FFFFFF" />
        <circle cx="9.5" cy="4" r="1" fill="#FFFFFF" />
        <circle cx="6.7" cy="7" r="1" fill="#FFFFFF" />
        <circle cx="4" cy="10" r="1" fill="#FFFFFF" />
        <circle cx="9.5" cy="10" r="1" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function UkFlagIcon({ className = 'w-6 h-6' }: { className?: string }) {
  const clipId = useId();
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      className={`${className} rounded-full shrink-0`}
      aria-hidden="true"
      focusable="false"
    >
      <clipPath id={clipId}>
        <circle cx="14" cy="14" r="14" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="28" height="28" fill="#1E3A8A" />
        <path d="M0 0L28 28M28 0L0 28" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M0 0L28 28M28 0L0 28" stroke="#DC2626" strokeWidth="2.4" />
        <path d="M14 0V28M0 14H28" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M14 0V28M0 14H28" stroke="#DC2626" strokeWidth="4" />
      </g>
    </svg>
  );
}

import type { ReactNode, SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

// Original line icons drawn in an SF-Symbols-like style (2px round strokes on 24 grid).
const make = (children: ReactNode) =>
  function IconCmp({ size = 22, ...rest }: P) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        {...rest}
      >
        {children}
      </svg>
    );
  };

export const HomeIcon = make(
  <>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9.5a.5.5 0 0 0 .5.5H10v-5h4v5h4a.5.5 0 0 0 .5-.5V10" />
  </>
);
export const GridIcon = make(
  <>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </>
);
export const SparklesIcon = make(
  <>
    <path d="M11 3.5l1.9 5.3L18 10.7l-5.1 1.9L11 18l-1.9-5.4L4 10.7l5.1-1.9z" />
    <path d="M19 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
  </>
);
export const ChatIcon = make(<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-4.9A8.5 8.5 0 1 1 21 11.5z" />);
export const GlobeIcon = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
  </>
);
export const SunIcon = make(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </>
);
export const MoonIcon = make(<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />);
export const CloseIcon = make(<path d="M6 6l12 12M18 6L6 18" />);
export const CheckIcon = make(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const ChevLeftIcon = make(<path d="M15 5l-7 7 7 7" />);
export const ChevRightIcon = make(<path d="M9 5l7 7-7 7" />);
export const HeartIcon = make(
  <path d="M12 20s-7.5-4.6-9-9.2C2 7.7 4 5 6.8 5c1.9 0 3.2 1 5.2 3 2-2 3.3-3 5.2-3C20 5 22 7.7 21 10.8 19.5 15.4 12 20 12 20z" />
);
export const ExpandIcon = make(<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />);
export const GemIcon = make(
  <>
    <path d="M6.5 4h11l3.5 5-9 11L3 9z" />
    <path d="M3 9h18M9.5 4 7.5 9 12 20l4.5-11-2-5" />
  </>
);
export const GiftIcon = make(
  <>
    <rect x="3" y="8" width="18" height="4" rx="1.2" />
    <path d="M12 8v13M5 12v7.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V12" />
    <path d="M12 8c-2.5 0-4.5-1-4.5-2.7S9 3 10.3 3C11.5 3 12 5 12 8zM12 8c2.5 0 4.5-1 4.5-2.7S15 3 13.7 3C12.5 3 12 5 12 8z" />
  </>
);
export const PhoneIcon = make(
  <path d="M5 4h3.5l1.8 4.6-2.2 1.4a11 11 0 0 0 5.9 5.9l1.4-2.2L20 15.5V19a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z" />
);

export function WhatsAppIcon({ size = 20, ...rest }: P) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" aria-hidden {...rest}>
      <path d="M16.003 3C8.83 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.72A12.94 12.94 0 0 0 16.003 29C23.17 29 29 23.17 29 16S23.17 3 16.003 3Zm0 23.6c-1.97 0-3.9-.53-5.58-1.53l-.4-.24-3.98 1.02 1.06-3.88-.26-.4A10.56 10.56 0 0 1 5.4 16c0-5.83 4.76-10.6 10.6-10.6S26.6 10.17 26.6 16s-4.76 10.6-10.6 10.6Zm5.8-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.1-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.55-1.57-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.6c-.21 0-.56.08-.85.4-.29.32-1.1 1.08-1.1 2.62s1.13 3.04 1.29 3.25c.16.21 2.22 3.4 5.4 4.76.75.33 1.34.52 1.8.67.76.24 1.45.2 2 .12.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.6-.37Z" />
    </svg>
  );
}

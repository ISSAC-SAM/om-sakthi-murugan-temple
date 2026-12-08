export type TempleIconName =
  | 'vel'
  | 'temple'
  | 'sparkles'
  | 'arrowDown'
  | 'arrowRight'
  | 'chevronDown'
  | 'chevronUp'
  | 'flare'
  | 'lotus'
  | 'zoomIn'
  | 'phone'
  | 'location'
  | 'clock'
  | 'map'
  | 'close'
  | 'menu';

interface TempleIconProps {
  name: TempleIconName;
  className?: string;
}

export function TempleIcon({ name, className = 'w-5 h-5' }: TempleIconProps) {
  switch (name) {
    case 'vel':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <path d="M12 2L14.5 7.5L12 10L9.5 7.5L12 2Z" fill="currentColor" stroke="none" />
          <path d="M12 10V22M8 14H16M6 22H18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'temple':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <path d="M12 3L15 7H9L12 3Z" strokeLinejoin="round" />
          <path d="M7 7H17L18.5 11H5.5L7 7Z" strokeLinejoin="round" />
          <path d="M4 11H20M6 11V20M10 11V20M14 11V20M18 11V20M3 20H21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11 3L12.6 7.4L17 9L12.6 10.6L11 15L9.4 10.6L5 9L9.4 7.4L11 3ZM18.5 14L19.4 16.6L22 17.5L19.4 18.4L18.5 21L17.6 18.4L15 17.5L17.6 16.6L18.5 14Z" />
        </svg>
      );
    case 'arrowDown':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
          <path d="M12 5v14m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
          <path d="M5 12h14m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'chevronDown':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'chevronUp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
          <path d="M18 15l-6-6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'flare':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" strokeLinecap="round" />
        </svg>
      );
    case 'lotus':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <path d="M12 4C9.5 7.5 9.5 11.5 12 15C14.5 11.5 14.5 7.5 12 4Z" strokeLinejoin="round" />
          <path d="M12 15C8.5 14.5 5.5 12 4.5 8.5C7.5 8.5 10 10.5 12 15Z" strokeLinejoin="round" />
          <path d="M12 15C15.5 14.5 18.5 12 19.5 8.5C16.5 8.5 14 10.5 12 15Z" strokeLinejoin="round" />
          <path d="M5 18.5H19" strokeLinecap="round" />
        </svg>
      );
    case 'zoomIn':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" strokeLinecap="round" />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'location':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <path d="M12 21s-6-5.5-6-10a6 6 0 1112 0c0 4.5-6 10-6 10Z" strokeLinejoin="round" />
          <circle cx="12" cy="11" r="2.25" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'map':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={className} aria-hidden="true">
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z" strokeLinejoin="round" />
          <path d="M9 4v14M15 6v14" />
        </svg>
      );
    case 'close':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      );
    case 'menu':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
      );
  }
}

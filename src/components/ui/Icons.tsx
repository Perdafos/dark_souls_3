type IconProps = { className?: string };

export function FlameIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c1 3-2 4-2 7a2 2 0 0 0 4 0c1 1 2 2.5 2 4.5A4.5 4.5 0 0 1 7 13c0-4 3-6 3-8 0-1-.3-2-1-3 1.8.2 3 1.4 3 0Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M9 15a3 3 0 1 0 6 0c0-1.2-.6-2-1.5-3-.2 1-.9 1.6-1.5 1.6S10.7 13 10.5 12c-.9 1-1.5 1.8-1.5 3Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function SwordIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 19 17 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14 4l6 0 0 6-3 -1-2 -2 -1-3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M4 20l3-1 -2-2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M9 14l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M12 7v10M8.5 9.5h7" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

export function SkullIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3a7 7 0 0 0-7 7c0 2.5 1.2 4 2 5v3h2v-2h1v2h4v-2h1v2h2v-3c.8-1 2-2.5 2-5a7 7 0 0 0-7-7Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="11" r="1.1" fill="currentColor" />
      <circle cx="14.5" cy="11" r="1.1" fill="currentColor" />
      <path d="M11 13.2h2l-1 1.4-1-1.4Z" fill="currentColor" />
    </svg>
  );
}

export function ChaliceIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 4h12M7 4c0 4 1.5 7 5 7s5-3 5-7M12 11v6M8 20h8M9.5 20c0-1.6 1-2.4 2.5-3 1.5.6 2.5 1.4 2.5 3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EmberRingIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" opacity="0.85" />
      <path
        d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  );
}

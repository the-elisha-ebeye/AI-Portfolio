/**
 * EE monogram: two mirrored E forms sharing one spine, which also reads as a
 * node with connections on both sides.
 */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
    >
      <path d="M16 6v20" />
      <path d="M7 6h18M10 16h12M7 26h18" />
      <circle cx="16" cy="16" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

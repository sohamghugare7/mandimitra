type MandiMitraLogoProps = {
  size?: number;
  showWordmark?: boolean;
  className?: string;
};

export default function MandiMitraLogo({
  size = 40,
  showWordmark = false,
  className = "",
}: MandiMitraLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        role="img"
        aria-labelledby="mandimitra-logo-title"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="mandimitra-logo-title">MandiMitra</title>
        <path
          fill="#0E3B25"
          d="M16 3C8.82 3 3 8.82 3 16v13h26V16C29 8.82 23.18 3 16 3Z"
        />
        <path
          fill="#D97706"
          d="M16 8.5c-2.75 3.4-5.25 6.55-5.25 9.63a5.25 5.25 0 0 0 10.5 0C21.25 15.05 18.75 11.9 16 8.5Z"
        />
        <path
          d="M10.6 16.9 14.35 20.65 21.5 13.5"
          fill="none"
          stroke="#FAF8F4"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark ? (
        <span className="font-[var(--font-jakarta)] text-[1.35em] font-extrabold tracking-[-0.03em] text-forest">
          MandiMitra
        </span>
      ) : null}
    </span>
  );
}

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
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        role="img"
        aria-labelledby="mandimitra-logo-title"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="mandimitra-logo-title">MandiMitra</title>
        <path
          d="M58 58V41C58 29 48 16 26 15C26 32 37 44 55 46V74L60 71V46C79 44 90 32 90 15C68 16 58 29 58 41"
          fill="#0B6B36"
          className="dark:fill-emerald-400"
        />
        <path
          d="M51 39C44 33 38 28 33 24"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          className="text-canvas dark:text-forest-deep"
        />
        <path
          d="M65 39C72 33 78 28 83 24"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          className="text-canvas dark:text-forest-deep"
        />
        <path
          d="M22 106V40L55 64V76L36 62V106H22Z"
          fill="#0B6B36"
          className="dark:fill-emerald-500"
        />
        <path
          d="M94 106V40L61 64V76L80 62V106H94Z"
          fill="#0B6B36"
          className="dark:fill-emerald-500"
        />
        <path d="M40 106V88L49 85V106H40Z" fill="#F59E0B" />
        <path d="M53.5 106V82L62.5 79V106H53.5Z" fill="#F59E0B" />
        <path d="M67 106V76L76 73V106H67Z" fill="#F59E0B" />
      </svg>

      {showWordmark ? (
        <span className="font-heading text-[1.28em] font-extrabold tracking-[-0.03em] text-forest dark:text-emerald-300">
          Mandi<span className="text-emerald-600 dark:text-amber-400">Mitra</span>
        </span>
      ) : null}
    </span>
  );
}

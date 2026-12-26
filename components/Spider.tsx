export default function Spider() {
  return (
    <div className="spider" aria-hidden="true">
      <div className="flex flex-col items-center">
        <div className="w-px flex-1 bg-ink" />
        <svg viewBox="0 0 64 55" className="-mt-px w-full shrink-0">
          <path
            d="M25 18 17 8 8 1M39 18 47 8 56 1M27 26 12 17 1 23M37 26 52 17 63 23M27 28H9L1 41M37 28H55L63 41M28 31 15 36 10 54M36 31 49 36 54 54"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M32 0C38 0 41 5 41 11S36 24 32 24 23 17 23 11 26 0 32 0Z" />
          <circle cx="32" cy="28.5" r="5.8" />
          <path d="M29 7H35L29 17H35Z" className="fill-widow" />
        </svg>
      </div>
    </div>
  );
}

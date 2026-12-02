export function LogoSymbol({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-1 -1 200 119"
      className={className}
      role="img"
      aria-label="WhyNot symbol"
      fill="none"
      stroke="currentColor"
      strokeWidth="23.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 11.25H182" />
      <path d="M14.5 102L99 14.5L184 102" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <>
      <LogoSymbol className="h-5 w-auto" />
      <span className="text-sm font-light tracking-[0.4em] uppercase">WhyNot</span>
    </>
  );
}

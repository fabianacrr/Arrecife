export default function AnimatedMap({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex aspect-square min-h-0 items-center justify-center overflow-hidden p-4 md:p-10 ${dark ? "bg-transparent" : "rounded-lg bg-tan"}`}>
      <svg
        viewBox="0 0 520 360"
        role="img"
        aria-label="Contorno editorial de Pernambuco"
        className={`h-full w-full ${dark ? "text-tan" : "text-brown"}`}
      >
        <path
          d="M42 196 C76 177 112 170 148 151 C181 134 211 106 249 106 C284 106 304 126 337 119 C374 111 405 72 443 77 C467 80 477 96 470 113 C462 134 427 141 418 160 C409 180 438 196 428 215 C418 234 385 226 361 235 C335 245 321 271 291 274 C254 278 230 250 194 248 C157 246 124 270 91 255 C68 244 58 222 42 196 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1000"
          className="map-highlight-path is-visible"
        />
        <circle cx="423" cy="167" r="7" fill="currentColor" opacity=".8" />
        <text x="260" y="326" textAnchor="middle" fill="currentColor" className="font-sans text-[15px] font-bold tracking-[.2em]">
          PERNAMBUCO
        </text>
      </svg>
    </div>
  );
}

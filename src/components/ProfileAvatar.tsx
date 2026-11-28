import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function ProfileAvatar() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFlipped((prev) => !prev)}
      aria-label={isFlipped ? 'Show Divyansh portrait' : 'Flip portrait'}
      aria-pressed={isFlipped}
      className="group relative h-24 w-24 shrink-0 cursor-pointer rounded-full [perspective:1000px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] md:h-32 md:w-32"
    >
      <span
        className={`relative block h-full w-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* Front Face: Divyansh Portrait */}
        <span className="absolute inset-0 block overflow-hidden rounded-full border border-white/20 bg-[#09090b] transition-colors duration-200 group-hover:border-[#d98a5c]/65 [backface-visibility:hidden]">
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            referrerPolicy="no-referrer"
            className="h-full w-full origin-[48%_24%] scale-[1.24] object-cover brightness-[1.03] contrast-[1.04]"
          />
        </span>

        {/* Back Face: Space Shuttle Launch */}
        <span className="absolute inset-0 block overflow-hidden rounded-full border border-white/20 bg-[#050608] transition-colors duration-200 group-hover:border-sky-300/65 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <img
            src={PROFILE.altAvatarUrl}
            alt="Space shuttle launching above Earth"
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.05] object-cover object-center"
          />
        </span>
      </span>
    </button>
  );
}

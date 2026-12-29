import React from 'react';
import { UserCheck, User } from 'lucide-react';

interface PlaceholderPortraitProps {
  name: string;
  photoUrl?: string;
  variant?: 'chief' | 'speaker';
  isPlaceholder?: boolean;
}

export const PlaceholderPortrait: React.FC<PlaceholderPortraitProps> = ({
  name,
  photoUrl,
  variant = 'speaker',
  isPlaceholder = true,
}) => {
  const isChief = variant === 'chief';

  if (photoUrl) {
    return (
      <div
        className={`relative overflow-hidden shadow-speaker border-2 border-white bg-[#071E3D] ${
          isChief ? 'w-56 h-64 sm:w-64 sm:h-72 rounded-xl' : 'w-44 h-52 sm:w-48 sm:h-56 rounded-xl'
        }`}
      >
        <img
          src={photoUrl}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden shadow-speaker border-2 border-white flex flex-col items-center justify-center text-center select-none transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
        isChief
          ? 'w-56 h-64 sm:w-64 sm:h-72 rounded-xl bg-gradient-to-br from-[#090446] via-[#0B234D] to-[#071E3D]'
          : 'w-44 h-52 sm:w-48 sm:h-56 rounded-xl bg-gradient-to-br from-[#071E3D] via-[#0E2854] to-[#090446]'
      }`}
    >
      {/* Subtle blueprint texture */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-45" />
      <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-[#FD6B31]/20 blur-2xl" />
      <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-[#22C7D6]/20 blur-2xl" />

      {/* Top accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFA600] via-[#FD6B31] to-[#22C7D6]" />

      {/* Executive Portrait Silhouette Icon */}
      <div
        className={`relative z-10 flex items-center justify-center rounded-full border border-[#FFA600]/45 bg-white/5 backdrop-blur-sm ${
          isChief ? 'w-20 h-20 mb-4' : 'w-16 h-16 mb-3'
        }`}
      >
        {isChief ? (
          <UserCheck className="w-10 h-10 text-[#FFA600]" strokeWidth={1.5} />
        ) : (
          <User className="w-8 h-8 text-[#E6F8F9]" strokeWidth={1.5} />
        )}
      </div>

      <span className="relative z-10 text-[10px] font-secondary font-semibold uppercase tracking-[0.22em] text-[#FFA600] px-3">
        {isChief ? 'Distinguished Guest' : 'Invited Speaker'}
      </span>
      {isPlaceholder && (
        <span className="relative z-10 mt-1.5 px-2.5 py-0.5 text-[10px] font-sans text-[#E6F8F9]/75 border border-white/15 bg-white/5">
          Photo To Be Updated
        </span>
      )}
    </div>
  );
};

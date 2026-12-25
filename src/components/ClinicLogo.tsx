import React from 'react';

interface ClinicLogoProps {
  variant?: 'dark' | 'light';
  title: string;
  subtitle?: string;
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({
  variant = 'dark',
  title,
  subtitle,
}) => {
  const isLight = variant === 'light';

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
      <div
        className={`flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white transition-transform ${
          isLight
            ? 'ring-2 ring-white/35 shadow-md p-0.5'
            : 'ring-1 ring-[#0D4A3E]/15 shadow-xs p-0.5'
        }`}
      >
        <img
          src="/images/clinic-logo.png"
          alt={`${title} Logo`}
          width={48}
          height={48}
          className="h-full w-full rounded-full object-contain"
        />
      </div>
      <div className="min-w-0 leading-tight">
        <span
          className={`block truncate font-display text-sm sm:text-lg font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#141C1A]'
          }`}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className={`block truncate text-[10px] sm:text-xs font-medium ${
              isLight ? 'text-white/80' : 'text-[#4F5D58]'
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

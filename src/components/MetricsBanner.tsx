import React from 'react';
import { Award, CalendarCheck2, ShieldCheck, Users } from 'lucide-react';
import type { LocalizedContent, TrustMetric } from '../data/clinicContent';

interface MetricsBannerProps {
  content: LocalizedContent;
}

const iconMap: Record<TrustMetric['iconKey'], React.ReactNode> = {
  experience: <Award className="h-6 w-6" aria-hidden="true" />,
  patients: <Users className="h-6 w-6" aria-hidden="true" />,
  medicines: <ShieldCheck className="h-6 w-6" aria-hidden="true" />,
  days: <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />,
};

export const MetricsBanner: React.FC<MetricsBannerProps> = ({ content }) => {
  return (
    <section
      aria-label="Clinic trust highlights"
      className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-[24px] sm:rounded-[28px] bg-[#EFF5F0] border border-[#0D4A3E]/10 px-5 py-7 sm:px-10 sm:py-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0D4A3E]/12">
          {content.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 lg:justify-center lg:px-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0D4A3E] shadow-xs border border-[#0D4A3E]/8">
                {iconMap[metric.iconKey]}
              </span>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141C1A] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#4F5D58] mt-0.5">
                  {metric.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

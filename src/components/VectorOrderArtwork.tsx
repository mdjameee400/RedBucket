import React from 'react';
import { ORDER_STEPS } from '../data/mockData';
import type { OrderStatus } from '../types/redbucket';

export const VectorChannelBadge: React.FC<{ channel: 'Delivery' | 'Pickup' }> = ({ channel }) => {
  if (channel === 'Delivery') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF4EA] border border-[#EFE3D6] text-[11px] font-bold text-[#B45309]">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6.5" cy="17.5" r="2.5" />
          <circle cx="17.5" cy="17.5" r="2.5" />
          <path d="M9 17.5h6M14 7h3l2 4.5v6h-1.5M5 17.5H3.5v-3l3-3.5H13v6.5" />
        </svg>
        <span>Delivery</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FDEBEC] border border-[#F8D0D5] text-[11px] font-bold text-[#C8102E]">
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 9h14l-1.2 11H6.2L5 9Z" />
        <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
      </svg>
      <span>Pickup</span>
    </span>
  );
};

export const VectorOrderPipeline: React.FC<{ status: OrderStatus }> = ({ status }) => {
  const currentIdx = ORDER_STEPS.indexOf(status);

  return (
    <div className="flex items-center gap-1.5 w-full" aria-label={`Order stage: ${status}`}>
      {ORDER_STEPS.map((step, idx) => {
        const done = idx <= currentIdx;
        const isCurrent = idx === currentIdx;
        return (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center gap-1 shrink-0">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                  done
                    ? status === 'Delivered'
                      ? 'bg-[#1E8E4E] border-[#1E8E4E] text-white'
                      : 'bg-[#C8102E] border-[#C8102E] text-white'
                    : 'bg-[#FAF6F0] border-[#E5D6C6] text-[#9A948D]'
                } ${isCurrent ? 'ring-2 ring-[#C8102E]/20' : ''}`}
              >
                <svg viewBox="0 0 16 16" className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {done ? (
                    <path d="M3.5 8.5 6.5 11.5 12.5 5" />
                  ) : (
                    <circle cx="8" cy="8" r="2" fill="currentColor" stroke="none" />
                  )}
                </svg>
              </div>
            </div>
            {idx < ORDER_STEPS.length - 1 && (
              <div
                className={`h-0.5 flex-1 rounded-full ${
                  idx < currentIdx
                    ? status === 'Delivered'
                      ? 'bg-[#1E8E4E]'
                      : 'bg-[#C8102E]'
                    : 'bg-[#EFE3D6]'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const VectorTicketIllustration: React.FC<{ status: OrderStatus }> = ({ status }) => {
  const accent =
    status === 'Delivered' ? '#1E8E4E' : status === 'Ready' ? '#F59E0B' : '#C8102E';

  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="12" fill="#FFF4EA" stroke="#EFE3D6" strokeWidth="1.5" />
      <path
        d="M15 15h18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V17a2 2 0 0 1 2-2Z"
        fill="#FFFFFF"
        stroke={accent}
        strokeWidth="1.75"
      />
      <path d="M18 21h12M18 26h8" stroke="#6E6A65" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="33" cy="31" r="6" fill={accent} />
      <path d="M30.5 31l1.7 1.7 3.3-3.4" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

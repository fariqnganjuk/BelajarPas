import React from 'react';
import './SignalArt.css';

export function SignalArt({ className = '' }) {
  return (
    <div className={`signal-art-container ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 320 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="signal-svg"
      >
        {/* Visual: Mind map geometric shapes in #4F46E5 */}
        <g className="signal-group visual-group">
          <rect x="40" y="60" width="56" height="40" rx="8" stroke="#4F46E5" strokeWidth="2.5" fill="#FFFFFF" />
          <circle cx="140" cy="80" r="24" stroke="#4F46E5" strokeWidth="2.5" fill="#FFFFFF" />
          <polygon points="96,80 116,60 136,80 116,100" stroke="#4F46E5" strokeWidth="2.5" fill="#4F46E5" fillOpacity="0.1" />
          <path d="M96 80H116" stroke="#4F46E5" strokeWidth="2.5" />
          <path d="M68 60V40H180V80" stroke="#4F46E5" strokeWidth="2" strokeDasharray="4 4" />
        </g>

        {/* Auditory: Sound wave lines in #C2410C */}
        <g className="signal-group auditory-group">
          <path
            d="M40 160C60 160 60 130 80 130C100 130 100 190 120 190C140 190 140 140 160 140C180 140 180 170 200 170"
            stroke="#C2410C"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="80" cy="130" r="4" fill="#C2410C" />
          <circle cx="120" cy="190" r="4" fill="#C2410C" />
          <circle cx="160" cy="140" r="4" fill="#C2410C" />
        </g>

        {/* Kinesthetic: Dashed motion trail in #0F766E */}
        <g className="signal-group kinesthetic-group">
          <path
            d="M180 60C220 60 260 100 240 150C220 200 160 180 140 210"
            stroke="#0F766E"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <path d="M232 140L240 150L228 158" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="180" cy="60" r="5" fill="#0F766E" />
        </g>

        {/* Interconnection nodes */}
        <circle cx="140" cy="80" r="3" fill="#1C1B33" />
        <circle cx="160" cy="140" r="3" fill="#1C1B33" />
        <circle cx="180" cy="60" r="3" fill="#1C1B33" />
      </svg>
    </div>
  );
}

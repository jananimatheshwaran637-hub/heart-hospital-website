import React from 'react';

/**
 * Reusable ECG heartbeat SVG waveform.
 * Can be rendered as a live ambient line or driven by GSAP strokeDashoffset scrub.
 */
export const ECG_PATH_WIDE =
  'M0,50 L180,50 L210,50 L225,38 L242,50 L262,50 L274,62 L292,10 L312,92 L328,44 L344,50 L368,50 L388,36 L410,50 L620,50 L645,50 L658,40 L674,50 L692,50 L704,60 L720,16 L738,86 L752,46 L768,50 L790,50 L808,38 L828,50 L1060,50 L1085,50 L1098,40 L1114,50 L1132,50 L1144,60 L1160,14 L1178,88 L1192,45 L1208,50 L1440,50';

export const ECG_PATH_COMPACT =
  'M0,24 L42,24 L52,16 L60,24 L70,24 L76,32 L85,4 L94,44 L102,20 L110,24 L126,24 L136,15 L146,24 L200,24';

export function EcgLine({
  variant = 'wide',
  className = '',
  strokeColor = '#E02D44',
  strokeWidth = 2,
  live = false,
  withGlow = true,
  pathRef = null,
}) {
  const isWide = variant === 'wide';
  const viewBox = isWide ? '0 0 1440 100' : '0 0 200 48';
  const d = isWide ? ECG_PATH_WIDE : ECG_PATH_COMPACT;

  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio={isWide ? 'none' : 'xMidYMid meet'}
      fill="none"
      aria-hidden="true"
    >
      {withGlow && (
        <defs>
          <filter id={`ecg-glow-${variant}`} x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation={isWide ? '3.5' : '2'} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      <path
        d={d}
        stroke={strokeColor}
        strokeOpacity="0.16"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        ref={pathRef}
        d={d}
        className={live ? 'ecg-live-path' : undefined}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={withGlow ? `url(#ecg-glow-${variant})` : undefined}
      />
    </svg>
  );
}

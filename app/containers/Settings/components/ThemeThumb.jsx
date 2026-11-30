import React from 'react';

/**
 * 外观模式缩略预览图
 * 用极简的应用窗口线框示意「浅色 / 深色 / 跟随系统」
 * 颜色固定不随主题变化，因为展示的本身就是主题效果
 */
export default function ThemeThumb({ mode }) {
  if (mode === `dark`) {
    return (
      <svg width="96" height="56" viewBox="0 0 96 56" fill="none">
        <rect
          x="0.5"
          y="0.5"
          width="95"
          height="55"
          rx="5"
          fill="#2B2E33"
          stroke="#3D4046"
        />
        <rect x="7" y="7" width="24" height="42" rx="3" fill="#23262A" />
        <rect x="38" y="11" width="50" height="7" rx="3.5" fill="#565C64" />
        <rect x="38" y="24.5" width="36" height="7" rx="3.5" fill="#43484F" />
        <rect x="38" y="38" width="44" height="7" rx="3.5" fill="#43484F" />
      </svg>
    );
  }

  if (mode === `auto`) {
    return (
      <svg width="96" height="56" viewBox="0 0 96 56" fill="none">
        <defs>
          <clipPath id="settings-theme-thumb-auto">
            <rect x="1" y="1" width="94" height="54" rx="4.5" />
          </clipPath>
        </defs>
        <g clipPath="url(#settings-theme-thumb-auto)">
          <rect x="0" y="0" width="48" height="56" fill="#FFFFFF" />
          <rect x="48" y="0" width="48" height="56" fill="#2B2E33" />

          <rect x="3.5" y="3.5" width="12" height="45" rx="2" fill="#E7EAEE" />
          <rect x="19" y="9" width="24" height="5" rx="2.5" fill="#D6DBE1" />
          <rect x="19" y="21" width="18" height="5" rx="2.5" fill="#E1E5E9" />
          <rect x="19" y="33" width="21" height="5" rx="2.5" fill="#E1E5E9" />

          <rect x="51.5" y="3.5" width="12" height="45" rx="2" fill="#23262A" />
          <rect x="67" y="9" width="24" height="5" rx="2.5" fill="#565C64" />
          <rect x="67" y="21" width="18" height="5" rx="2.5" fill="#43484F" />
          <rect x="67" y="33" width="21" height="5" rx="2.5" fill="#43484F" />
        </g>
        <path d="M48 1V55" stroke="#9AA0A8" strokeWidth="1" opacity="0.7" />
        <rect x="0.5" y="0.5" width="95" height="55" rx="5" stroke="#DDE0E4" />
      </svg>
    );
  }

  return (
    <svg width="96" height="56" viewBox="0 0 96 56" fill="none">
      <rect
        x="0.5"
        y="0.5"
        width="95"
        height="55"
        rx="5"
        fill="#FFFFFF"
        stroke="#DDE0E4"
      />
      <rect x="7" y="7" width="24" height="42" rx="3" fill="#E7EAEE" />
      <rect x="38" y="11" width="50" height="7" rx="3.5" fill="#D6DBE1" />
      <rect x="38" y="24.5" width="36" height="7" rx="3.5" fill="#E1E5E9" />
      <rect x="38" y="38" width="44" height="7" rx="3.5" fill="#E1E5E9" />
    </svg>
  );
}

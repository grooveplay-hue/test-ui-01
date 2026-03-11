import { useState } from 'react';
import { student } from '../data/mockData';

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

export default function Header() {
  const [classOpen, setClassOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-6 h-[60px] flex items-center justify-between gap-4">
        {/* Left: Brand + Class Selector */}
        <div className="flex items-center gap-5">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm tracking-tight">U</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[11px] text-gray-400 font-medium tracking-wide">웨일교육청</span>
              <span className="text-[15px] font-bold text-gray-900 tracking-tight">UBT</span>
            </div>
          </div>

          <div className="w-px h-5 bg-gray-200" />

          {/* Class Selector */}
          <div className="relative">
            <button
              onClick={() => setClassOpen(!classOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              {student.class}
              <ChevronDown />
            </button>
            {classOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg py-1 min-w-[160px] z-50">
                {['2학년 3반', '2학년 수학 특별반'].map((cls) => (
                  <button
                    key={cls}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    onClick={() => setClassOpen(false)}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <button className="px-4 py-2 rounded-lg text-sm font-semibold text-blue-700 bg-blue-50">
            나의 평가
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-colors">
            클래스 홈
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-colors">
            학습 자료
          </button>
        </nav>

        {/* Right: Actions + Profile */}
        <div className="flex items-center gap-2">
          <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
            <BellIcon />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
            <GridIcon />
          </button>
          <div className="w-px h-5 bg-gray-200" />
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">{student.name[0]}</span>
              </div>
              <span className="text-sm font-medium text-gray-800">{student.name}</span>
              <ChevronDown />
            </button>
            {profileOpen && (
              <div className="absolute top-full right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg py-1 min-w-[160px] z-50">
                <div className="px-4 py-2 border-b border-gray-50">
                  <p className="text-sm font-semibold text-gray-900">{student.name}</p>
                  <p className="text-xs text-gray-400">{student.grade}</p>
                </div>
                {['내 정보', '설정', '로그아웃'].map((item) => (
                  <button
                    key={item}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

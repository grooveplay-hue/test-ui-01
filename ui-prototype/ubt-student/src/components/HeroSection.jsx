import { student, availableTests, upcomingTests, completedTests } from '../data/mockData';

const ArrowRight = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const FireIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2c0 0-4 4-4 8a4 4 0 0 0 8 0c0-1.5-.5-3-1.5-4.5C14 7 14 9 12 10c0 0 1-3-1-5 0 0-1 2-2 3.5C8.5 10 8 11 8 12a4 4 0 0 0 8 0c0-4-4-10-4-10z" />
  </svg>
);

export default function HeroSection({ onFilterChange }) {
  const available = availableTests.length;
  const upcoming = upcomingTests.length;
  const completed = completedTests.length;

  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-500">
      <div className="max-w-[1280px] mx-auto px-6 py-9">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          {/* Greeting + CTA */}
          <div>
            <p className="text-blue-200 text-[13px] font-medium mb-2 tracking-wide uppercase">
              2026년 3월 9일 월요일
            </p>
            <h1 className="text-[28px] lg:text-[32px] font-bold text-white leading-tight mb-1">
              {student.name}님, 안녕하세요.
            </h1>
            <p className="text-blue-100 text-[17px] font-medium mb-6">
              지금 응시할 수 있는 평가가{' '}
              <span className="text-yellow-300 font-bold">{available}개</span> 있어요.
            </p>

            <button
              onClick={() => onFilterChange('available')}
              className="group inline-flex items-center gap-2.5 bg-white text-blue-700 font-bold px-6 py-3 rounded-xl hover:bg-yellow-300 hover:text-blue-900 transition-all text-[15px] shadow-lg shadow-blue-900/20"
            >
              <span className="text-yellow-500 group-hover:text-blue-700">
                <FireIcon />
              </span>
              지금 바로 응시하기
              <ArrowRight />
            </button>
          </div>

          {/* Subtle inline summary — not analytics, just orientation */}
          <div className="flex items-center gap-1 self-start lg:self-auto">
            <button
              onClick={() => onFilterChange('available')}
              className="group flex flex-col items-center px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/10"
            >
              <span className="text-[22px] font-bold text-white leading-none">{available}</span>
              <span className="text-[11px] text-blue-200 mt-1 font-medium">응시 가능</span>
            </button>
            <div className="w-px h-10 bg-white/15 mx-1" />
            <button
              onClick={() => onFilterChange('upcoming')}
              className="flex flex-col items-center px-5 py-3 rounded-xl hover:bg-white/10 transition-all"
            >
              <span className="text-[22px] font-bold text-white/70 leading-none">{upcoming}</span>
              <span className="text-[11px] text-blue-300 mt-1 font-medium">오픈 예정</span>
            </button>
            <div className="w-px h-10 bg-white/15 mx-1" />
            <button
              onClick={() => onFilterChange('completed')}
              className="flex flex-col items-center px-5 py-3 rounded-xl hover:bg-white/10 transition-all"
            >
              <span className="text-[22px] font-bold text-white/50 leading-none">{completed}</span>
              <span className="text-[11px] text-blue-300 mt-1 font-medium">완료</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

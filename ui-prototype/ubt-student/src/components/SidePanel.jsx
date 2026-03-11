import { systemStatus, availableTests, upcomingTests, completedTests } from '../data/mockData';

const CheckCircle = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const AlertCircle = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const StatusItem = ({ item }) => {
  const isOk = item.status === 'ok';
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-2.5">
        <span className={isOk ? 'text-emerald-500' : 'text-amber-500'}>
          {isOk ? <CheckCircle /> : <AlertCircle />}
        </span>
        <span className="text-sm text-gray-700">{item.label}</span>
      </div>
      <span className={`text-xs font-semibold ${isOk ? 'text-emerald-600' : 'text-amber-600'}`}>
        {isOk ? '정상' : '확인 필요'}
      </span>
    </div>
  );
};

export default function SidePanel() {
  const total = availableTests.length + upcomingTests.length + completedTests.length;
  const completed = completedTests.length;
  const progress = Math.round((completed / total) * 100);

  const hasWarning = systemStatus.some((s) => s.status === 'warning');

  return (
    <aside className="flex flex-col gap-4 w-full">
      {/* Progress Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">내 응시 진행률</h3>

        {/* Donut-like progress */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative w-16 h-16 flex-shrink-0">
            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#f1f5f9" strokeWidth="3.5" />
              <circle
                cx="18" cy="18" r="14" fill="none"
                stroke="#2563eb"
                strokeWidth="3.5"
                strokeDasharray={`${progress * 0.88} 88`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-900">{progress}%</span>
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{completed}<span className="text-sm font-normal text-gray-400"> / {total}</span></p>
            <p className="text-xs text-gray-500 mt-0.5">총 {total}개 중 {completed}개 완료</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" />응시 가능</span>
            <span className="font-semibold text-gray-700">{availableTests.length}개</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400" />오픈 예정</span>
            <span className="font-semibold text-gray-700">{upcomingTests.length}개</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" />응시 완료</span>
            <span className="font-semibold text-gray-700">{completedTests.length}개</span>
          </div>
        </div>
      </div>

      {/* System Check Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-semibold text-gray-900">응시 전 확인</h3>
          {hasWarning && (
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              확인 필요
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 mb-3">응시 환경을 미리 점검하세요</p>

        <div className="divide-y divide-gray-50">
          {systemStatus.map((item) => (
            <StatusItem key={item.id} item={item} />
          ))}
        </div>

        {hasWarning && (
          <button className="mt-3 w-full text-center text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors py-2 rounded-lg">
            환경 점검 다시 실행
          </button>
        )}
      </div>

      {/* Help Card */}
      <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5">
        <h3 className="text-sm font-semibold text-blue-900 mb-1">도움이 필요하신가요?</h3>
        <p className="text-xs text-blue-600 mb-3 leading-relaxed">시험 응시 중 문제가 생기면 아래 채널로 문의하세요.</p>
        <div className="space-y-2">
          <button className="w-full text-left text-xs font-medium text-blue-700 hover:text-blue-900 transition-colors flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            자주 묻는 질문 (FAQ)
          </button>
          <button className="w-full text-left text-xs font-medium text-blue-700 hover:text-blue-900 transition-colors flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            선생님에게 문의
          </button>
        </div>
      </div>
    </aside>
  );
}

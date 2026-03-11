import { subjectColorMap } from '../data/mockData';

/* ─── Icons ──────────────────────────────────────────── */
const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ArrowRight = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const ExternalLink = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const CheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const LockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

/* ─── Shared subject pill ─────────────────────────────── */
const SubjectPill = ({ subject, type, subjectColor }) => {
  const colors = subjectColorMap[subjectColor] || subjectColorMap.blue;
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-[5px] rounded-lg text-[12px] font-semibold ${colors.bg} ${colors.text}`}>
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${colors.dot}`} />
        {subject}
      </span>
      <span className="text-[12px] text-gray-400 font-medium">{type}</span>
    </div>
  );
};

/* ─── Meta row (date, duration, teacher) ─────────────── */
const MetaRow = ({ period, openDate, completedDate, duration, teacher, muted }) => (
  <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 ${muted ? 'text-gray-400' : 'text-gray-500'}`}>
    {period && (
      <span className="flex items-center gap-1.5 text-[12px]">
        <CalendarIcon />
        {period}
      </span>
    )}
    {openDate && (
      <span className="flex items-center gap-1.5 text-[12px]">
        <CalendarIcon />
        오픈 예정 {openDate}
      </span>
    )}
    {completedDate && (
      <span className="flex items-center gap-1.5 text-[12px]">
        <CalendarIcon />
        응시일 {completedDate}
      </span>
    )}
    <span className="flex items-center gap-1.5 text-[12px]">
      <ClockIcon />
      {duration}분
    </span>
    {teacher && (
      <span className="text-[12px]">{teacher}</span>
    )}
  </div>
);

/* ─── Urgency badge ───────────────────────────────────── */
const UrgencyBadge = ({ urgency, urgencyLevel }) => {
  if (!urgency) return null;
  const styles = {
    critical: 'bg-red-100 text-red-700 ring-1 ring-red-200',
    warning: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-[4px] rounded-full text-[11px] font-bold tracking-wide ${styles[urgencyLevel] || styles.warning}`}>
      {urgency}
    </span>
  );
};

/* ═══════════════════════════════════════════════════════
   AVAILABLE TEST CARD — primary, action-oriented
═══════════════════════════════════════════════════════ */
export function AvailableTestCard({ test }) {
  const isUrgent = test.urgencyLevel === 'critical';
  const accentColor = isUrgent ? 'bg-red-500' : 'bg-blue-500';
  const cardBorder = isUrgent
    ? 'border-red-200 hover:border-red-300 hover:shadow-red-100'
    : 'border-blue-100 hover:border-blue-200 hover:shadow-blue-100';

  return (
    <div
      className={`group relative bg-white rounded-2xl border overflow-hidden
        transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5
        ${cardBorder}`}
    >
      {/* Left accent bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${accentColor}`} />

      <div className="pl-6 pr-5 py-5">
        <div className="flex items-start justify-between gap-5">

          {/* Left: content */}
          <div className="flex-1 min-w-0">
            {/* Top row: subject pill + type + urgency badge */}
            <div className="flex items-center gap-2 flex-wrap mb-3">
              <SubjectPill subject={test.subject} type={test.type} subjectColor={test.subjectColor} />
              {test.urgency && (
                <UrgencyBadge urgency={test.urgency} urgencyLevel={test.urgencyLevel} />
              )}
              {!test.urgency && (
                <span className="inline-flex items-center px-2.5 py-[4px] rounded-full text-[11px] font-semibold bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                  응시 가능
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-[17px] font-bold text-gray-900 mb-3 leading-snug tracking-tight">
              {test.title}
            </h3>

            {/* Meta */}
            <MetaRow
              period={test.period}
              duration={test.duration}
              teacher={test.teacher}
            />
          </div>

          {/* Right: CTA */}
          <div className="flex-shrink-0 flex flex-col items-end gap-2 pt-0.5">
            <button
              className={`flex items-center gap-2 font-bold text-[14px] px-6 py-3 rounded-xl
                transition-all duration-150 shadow-sm
                ${isUrgent
                  ? 'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white shadow-red-200 hover:shadow-md hover:shadow-red-200'
                  : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-blue-200 hover:shadow-md hover:shadow-blue-200'
                }`}
            >
              응시하기
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   UPCOMING TEST CARD — secondary, clearly locked
═══════════════════════════════════════════════════════ */
export function UpcomingTestCard({ test }) {
  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 p-5">
      <div className="flex items-start justify-between gap-5">

        {/* Left: content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-2.5">
            <SubjectPill subject={test.subject} type={test.type} subjectColor={test.subjectColor} />
            <span className="inline-flex items-center px-2.5 py-[4px] rounded-full text-[11px] font-semibold bg-gray-200 text-gray-500">
              {test.dday}
            </span>
          </div>

          <h3 className="text-[15px] font-semibold text-gray-600 mb-2.5 leading-snug">
            {test.title}
          </h3>

          <MetaRow
            openDate={test.openDate}
            duration={test.duration}
            teacher={test.teacher}
            muted
          />
        </div>

        {/* Right: locked button — clearly not clickable */}
        <div className="flex-shrink-0 pt-0.5">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-100 text-gray-400 text-[13px] font-semibold cursor-not-allowed border border-gray-200 select-none">
            <LockIcon />
            오픈 예정
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   COMPLETED TEST CARD — tertiary, de-emphasized
═══════════════════════════════════════════════════════ */
export function CompletedTestCard({ test }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-200 p-5">
      <div className="flex items-start justify-between gap-5">

        {/* Left: content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-2.5">
            <SubjectPill subject={test.subject} type={test.type} subjectColor={test.subjectColor} />
            <span className="inline-flex items-center gap-1 px-2.5 py-[4px] rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
              <CheckIcon />
              응시 완료
            </span>
            {test.score !== null && (
              <span className="text-[12px] font-bold text-blue-600 ml-1">
                {test.score}점
              </span>
            )}
          </div>

          <h3 className="text-[14px] font-medium text-gray-500 mb-2 leading-snug">
            {test.title}
          </h3>

          <MetaRow
            completedDate={test.completedDate}
            duration={test.duration}
            muted
          />
        </div>

        {/* Right: subtle action */}
        <div className="flex-shrink-0 pt-0.5">
          {test.hasResult ? (
            <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-gray-500 border border-gray-200 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50 transition-all">
              결과 보기
              <ExternalLink />
            </button>
          ) : (
            <span className="inline-flex items-center px-4 py-2.5 text-[12px] text-gray-400 font-medium">
              채점 중
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

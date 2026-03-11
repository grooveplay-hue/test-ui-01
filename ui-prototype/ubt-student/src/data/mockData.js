export const student = {
  name: '조인성',
  grade: '중학교 2학년',
  class: '2학년 3반',
  avatar: null,
};

export const availableTests = [
  {
    id: 1,
    subject: '수학',
    subjectColor: 'blue',
    type: '진단평가',
    title: '1학기 수학 기초학력 진단검사',
    period: '2026.03.09 ~ 2026.03.09',
    duration: 40,
    urgency: '오늘 마감',
    urgencyLevel: 'critical',
    teacher: '김민준 선생님',
  },
  {
    id: 2,
    subject: '영어',
    subjectColor: 'green',
    type: '단원평가',
    title: 'Unit 2. Communication 단원평가',
    period: '2026.03.08 ~ 2026.03.10',
    duration: 30,
    urgency: 'D-1',
    urgencyLevel: 'warning',
    teacher: '이수연 선생님',
  },
];

export const upcomingTests = [
  {
    id: 3,
    subject: '과학',
    subjectColor: 'purple',
    type: '형성평가',
    title: '생명과학 개념 확인 평가',
    openDate: '2026.03.12',
    dday: 'D-3',
    duration: 25,
    teacher: '박지훈 선생님',
  },
  {
    id: 4,
    subject: '국어',
    subjectColor: 'orange',
    type: '단원평가',
    title: '1단원 문학의 이해 단원평가',
    openDate: '2026.03.15',
    dday: 'D-6',
    duration: 35,
    teacher: '최영희 선생님',
  },
  {
    id: 5,
    subject: '사회',
    subjectColor: 'teal',
    type: '진단평가',
    title: '역사 영역 기초학력 진단검사',
    openDate: '2026.03.18',
    dday: 'D-9',
    duration: 30,
    teacher: '한동훈 선생님',
  },
];

export const completedTests = [
  {
    id: 6,
    subject: '수학',
    subjectColor: 'blue',
    type: '형성평가',
    title: '정수와 유리수 형성평가',
    completedDate: '2026.03.05',
    score: 88,
    totalScore: 100,
    hasResult: true,
  },
  {
    id: 7,
    subject: '영어',
    subjectColor: 'green',
    type: '진단평가',
    title: '영어 기초학력 진단검사',
    completedDate: '2026.03.03',
    score: 92,
    totalScore: 100,
    hasResult: true,
  },
  {
    id: 8,
    subject: '과학',
    subjectColor: 'purple',
    type: '단원평가',
    title: '물질의 구성 단원평가',
    completedDate: '2026.02.28',
    score: null,
    totalScore: 100,
    hasResult: false,
  },
];

export const systemStatus = [
  { id: 1, label: '인터넷 연결', status: 'ok' },
  { id: 2, label: '웹캠 상태', status: 'ok' },
  { id: 3, label: '입력 장치', status: 'ok' },
  { id: 4, label: '브라우저 환경', status: 'warning', detail: '팝업 차단 확인 필요' },
];

export const subjectColorMap = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500', border: 'border-blue-200' },
  green: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500', border: 'border-emerald-200' },
  purple: { bg: 'bg-violet-50', text: 'text-violet-700', dot: 'bg-violet-500', border: 'border-violet-200' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-500', border: 'border-orange-200' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-700', dot: 'bg-teal-500', border: 'border-teal-200' },
};

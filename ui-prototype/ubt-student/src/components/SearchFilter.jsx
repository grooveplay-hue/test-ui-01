const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const tabs = [
  { id: 'all', label: '전체' },
  { id: 'available', label: '응시 가능' },
  { id: 'upcoming', label: '오픈 예정' },
  { id: 'completed', label: '응시 완료' },
];

export default function SearchFilter({ activeTab, onTabChange, searchQuery, onSearchChange }) {
  return (
    <div className="bg-white border-b border-gray-100 sticky top-[60px] z-40">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between gap-4 py-0">
          {/* Tabs */}
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative px-4 py-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-700 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-600 after:rounded-t'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-[240px]">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <SearchIcon />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="평가명 검색"
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors placeholder-gray-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

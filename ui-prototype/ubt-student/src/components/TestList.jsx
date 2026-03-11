import { availableTests, upcomingTests, completedTests } from '../data/mockData';
import { AvailableTestCard, UpcomingTestCard, CompletedTestCard } from './TestCard';

const SectionHeading = ({ title, count, badge }) => (
  <div className="flex items-center gap-3 mb-4">
    <h2 className="text-base font-bold text-gray-900">{title}</h2>
    {count > 0 && (
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badge || 'bg-gray-100 text-gray-600'}`}>
        {count}
      </span>
    )}
  </div>
);

const EmptyState = ({ message }) => (
  <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
    <p className="text-gray-400 text-sm">{message}</p>
  </div>
);

export default function TestList({ activeTab, searchQuery }) {
  const filterBySearch = (tests) =>
    searchQuery
      ? tests.filter(
          (t) =>
            t.title.includes(searchQuery) ||
            t.subject.includes(searchQuery) ||
            t.type?.includes(searchQuery)
        )
      : tests;

  const filteredAvailable = filterBySearch(availableTests);
  const filteredUpcoming = filterBySearch(upcomingTests);
  const filteredCompleted = filterBySearch(completedTests);

  const showAvailable = activeTab === 'all' || activeTab === 'available';
  const showUpcoming = activeTab === 'all' || activeTab === 'upcoming';
  const showCompleted = activeTab === 'all' || activeTab === 'completed';

  const hasAnyResults =
    (showAvailable && filteredAvailable.length > 0) ||
    (showUpcoming && filteredUpcoming.length > 0) ||
    (showCompleted && filteredCompleted.length > 0);

  if (!hasAnyResults) {
    return (
      <EmptyState
        message={
          searchQuery
            ? `"${searchQuery}"에 해당하는 평가가 없습니다.`
            : '표시할 평가가 없습니다.'
        }
      />
    );
  }

  return (
    <div className="space-y-10">
      {/* Available Tests */}
      {showAvailable && filteredAvailable.length > 0 && (
        <section id="available">
          <SectionHeading
            title="지금 응시 가능한 평가"
            count={filteredAvailable.length}
            badge="bg-blue-100 text-blue-700"
          />
          <div className="space-y-3">
            {filteredAvailable.map((test) => (
              <AvailableTestCard key={test.id} test={test} />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Tests */}
      {showUpcoming && filteredUpcoming.length > 0 && (
        <section id="upcoming">
          <SectionHeading
            title="곧 열리는 평가"
            count={filteredUpcoming.length}
            badge="bg-amber-100 text-amber-700"
          />
          <div className="space-y-3">
            {filteredUpcoming.map((test) => (
              <UpcomingTestCard key={test.id} test={test} />
            ))}
          </div>
        </section>
      )}

      {/* Completed Tests */}
      {showCompleted && filteredCompleted.length > 0 && (
        <section id="completed">
          <SectionHeading
            title="완료한 평가"
            count={filteredCompleted.length}
            badge="bg-emerald-100 text-emerald-700"
          />
          <div className="space-y-3">
            {filteredCompleted.map((test) => (
              <CompletedTestCard key={test.id} test={test} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

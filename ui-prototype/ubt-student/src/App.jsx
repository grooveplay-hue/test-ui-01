import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SearchFilter from './components/SearchFilter';
import TestList from './components/TestList';
import SidePanel from './components/SidePanel';

export default function App() {
  const [activeTab, setActiveTab] = useState('available');
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterChange = (tab) => {
    setActiveTab(tab);
    document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <Header />
      <HeroSection onFilterChange={handleFilterChange} />
      <SearchFilter
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main id="main-content" className="max-w-[1280px] mx-auto px-6 py-8">
        <div className="flex gap-8">
          <div className="flex-1 min-w-0">
            <TestList activeTab={activeTab} searchQuery={searchQuery} />
          </div>
          <div className="hidden lg:block w-[280px] flex-shrink-0">
            <div className="sticky top-[112px]">
              <SidePanel />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

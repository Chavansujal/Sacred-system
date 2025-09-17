import React, { useState } from 'react';
import { Search, Mic, MicOff, Sparkles, Filter, MapPin, Calendar } from 'lucide-react';

interface AISearchProps {
  onSearch: (query: string, filters: any) => void;
}

export const AISearch: React.FC<AISearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    tradition: 'all',
    altitude: 'all',
    accessibility: 'all',
    festivals: false
  });

  const aiSuggestions = [
    "Show me monasteries with mountain views",
    "Find monasteries celebrating festivals this month",
    "Ancient monasteries founded before 1800",
    "Monasteries accessible by road",
    "Kagyu tradition monasteries in East Sikkim"
  ];

  const handleVoiceSearch = () => {
    setIsListening(!isListening);
    // Voice search implementation would go here
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setQuery("Show me monasteries with best mountain views");
      }, 3000);
    }
  };

  const handleSearch = () => {
    onSearch(query, filters);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    onSearch(suggestion, filters);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
      <div className="flex items-center mb-4">
        <Sparkles className="w-6 h-6 text-amber-600 mr-2" />
        <h3 className="text-xl font-bold text-red-900">AI-Powered Monastery Search</h3>
      </div>

      {/* Main Search Bar */}
      <div className="relative mb-4">
        <div className="flex items-center bg-gray-50 rounded-xl border-2 border-gray-200 focus-within:border-red-500 transition-colors duration-300">
          <Search className="w-5 h-5 text-gray-400 ml-4" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask me anything about Sikkim's monasteries..."
            className="flex-1 px-4 py-3 bg-transparent focus:outline-none text-gray-700"
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button
            onClick={handleVoiceSearch}
            className={`p-3 mr-2 rounded-lg transition-all duration-300 ${
              isListening 
                ? 'bg-red-600 text-white animate-pulse' 
                : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-3 mr-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300"
          >
            <Filter className="w-5 h-5" />
          </button>
          <button
            onClick={handleSearch}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors duration-300 mr-2"
          >
            Search
          </button>
        </div>
        
        {isListening && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center text-red-700">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2" />
              Listening... Try saying "Show me ancient monasteries" or "Find festivals this month"
            </div>
          </div>
        )}
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-3">Advanced Filters</h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tradition</label>
              <select
                value={filters.tradition}
                onChange={(e) => setFilters({...filters, tradition: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">All Traditions</option>
                <option value="nyingma">Nyingma School</option>
                <option value="kagyu">Kagyu School</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Altitude</label>
              <select
                value={filters.altitude}
                onChange={(e) => setFilters({...filters, altitude: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">Any Altitude</option>
                <option value="low">Below 1500m</option>
                <option value="medium">1500m - 2000m</option>
                <option value="high">Above 2000m</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Accessibility</label>
              <select
                value={filters.accessibility}
                onChange={(e) => setFilters({...filters, accessibility: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">All Access Types</option>
                <option value="road">Road Accessible</option>
                <option value="trek">Trekking Required</option>
              </select>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="festivals"
                checked={filters.festivals}
                onChange={(e) => setFilters({...filters, festivals: e.target.checked})}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <label htmlFor="festivals" className="ml-2 text-sm text-gray-700">
                Has upcoming festivals
              </label>
            </div>
          </div>
        </div>
      )}

      {/* AI Suggestions */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3">Popular AI Searches</h4>
        <div className="flex flex-wrap gap-2">
          {aiSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="bg-gradient-to-r from-red-100 to-amber-100 text-red-800 px-4 py-2 rounded-full text-sm hover:from-red-200 hover:to-amber-200 transition-all duration-300 border border-red-200"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Search Results Preview */}
      {query && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center mb-2">
            <Sparkles className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-semibold text-blue-800">AI Analysis</span>
          </div>
          <p className="text-sm text-blue-700">
            Based on your search "{query}", I found monasteries matching your criteria. 
            The results include historical context, visiting information, and cultural significance.
          </p>
        </div>
      )}
    </div>
  );
};
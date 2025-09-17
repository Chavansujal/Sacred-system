import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw, Maximize, Languages } from 'lucide-react';

interface VirtualTourProps {
  monastery: {
    id: number;
    name: string;
    image: string;
    virtualTourImages?: string[];
  };
  onClose: () => void;
}

export const VirtualTour: React.FC<VirtualTourProps> = ({ monastery, onClose }) => {
  const [currentView, setCurrentView] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('english');

  const tourImages = monastery.virtualTourImages || [
    monastery.image,
    "https://images.pexels.com/photos/7001263/pexels-photo-7001263.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/4906141/pexels-photo-4906141.jpeg?auto=compress&cs=tinysrgb&w=1200"
  ];

  const languages = [
    { code: 'english', name: 'English', flag: '🇺🇸' },
    { code: 'hindi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'nepali', name: 'नेपाली', flag: '🇳🇵' },
    { code: 'bhutia', name: 'Bhutia', flag: '🏔️' }
  ];

  const audioGuideContent = {
    english: `Welcome to ${monastery.name}. This sacred monastery has been a center of Buddhist learning and meditation for centuries. As you explore, notice the intricate murals depicting Buddhist teachings and the peaceful atmosphere that has been maintained by generations of monks.`,
    hindi: `${monastery.name} में आपका स्वागत है। यह पवित्र मठ सदियों से बौद्ध शिक्षा और ध्यान का केंद्र रहा है।`,
    nepali: `${monastery.name} मा तपाईंलाई स्वागत छ। यो पवित्र गुम्बा शताब्दीयौंदेखि बौद्ध शिक्षा र ध्यानको केन्द्र भएको छ।`,
    bhutia: `Welcome to this sacred place of meditation and learning.`
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
      <div className="w-full h-full max-w-7xl mx-auto p-4">
        <div className="bg-white rounded-2xl h-full flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-900 to-amber-900 text-white p-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">{monastery.name} - Virtual Tour</h2>
              <p className="text-red-200">360° Immersive Experience</p>
            </div>
            <button
              onClick={onClose}
              className="bg-black/20 hover:bg-black/40 p-2 rounded-full transition-colors duration-300"
            >
              ✕
            </button>
          </div>

          {/* Main Tour Area */}
          <div className="flex-1 flex">
            {/* Virtual Tour Viewer */}
            <div className="flex-1 relative bg-gray-900">
              <img
                src={tourImages[currentView]}
                alt={`${monastery.name} view ${currentView + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* 360° Overlay Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent opacity-20 animate-pulse" />
              
              {/* Navigation Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {tourImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentView(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentView === index ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>

              {/* Virtual Tour Controls */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <button className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors duration-300">
                  <RotateCcw className="w-5 h-5" />
                </button>
                <button className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors duration-300">
                  <Maximize className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Audio Guide Panel */}
            <div className="w-80 bg-gradient-to-b from-red-50 to-amber-50 p-6 flex flex-col">
              <h3 className="text-xl font-bold text-red-900 mb-4">Audio Guide</h3>
              
              {/* Language Selection */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-red-800 mb-2">
                  <Languages className="w-4 h-4 inline mr-1" />
                  Select Language
                </label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full p-2 border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Audio Controls */}
              <div className="bg-white rounded-lg p-4 mb-4 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors duration-300"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-red-600 hover:text-red-800 transition-colors duration-300"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                </div>
                
                {/* Audio Progress Bar */}
                <div className="w-full bg-red-200 rounded-full h-2 mb-2">
                  <div className="bg-red-600 h-2 rounded-full w-1/3 transition-all duration-300" />
                </div>
                <p className="text-xs text-gray-600">2:34 / 7:45</p>
              </div>

              {/* Audio Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="bg-white rounded-lg p-4 shadow-lg">
                  <h4 className="font-semibold text-red-800 mb-2">Current Narration</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {audioGuideContent[selectedLanguage as keyof typeof audioGuideContent]}
                  </p>
                </div>
              </div>

              {/* Offline Indicator */}
              <div className="mt-4 bg-green-100 border border-green-300 rounded-lg p-3">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                  <span className="text-sm text-green-800 font-semibold">Available Offline</span>
                </div>
                <p className="text-xs text-green-700 mt-1">
                  This tour and audio guide work without internet connection
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="bg-gray-100 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentView(Math.max(0, currentView - 1))}
                disabled={currentView === 0}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-300"
              >
                Previous View
              </button>
              <button
                onClick={() => setCurrentView(Math.min(tourImages.length - 1, currentView + 1))}
                disabled={currentView === tourImages.length - 1}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-300"
              >
                Next View
              </button>
            </div>
            
            <div className="text-sm text-gray-600">
              View {currentView + 1} of {tourImages.length} • 360° Interactive Tour
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
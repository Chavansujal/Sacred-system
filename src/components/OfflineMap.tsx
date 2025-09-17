import React, { useState } from 'react';
import { MapPin, Navigation, Download, Wifi, WifiOff, Calendar, Clock, Phone } from 'lucide-react';

interface Monastery {
  id: number;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  altitude: string;
  accessibility: string;
  nearestTown: string;
  travelTime: string;
  festivals: Array<{ name: string; date: string; description: string }>;
}

const monasteryLocations: Monastery[] = [
  {
    id: 1,
    name: "Rumtek Monastery",
    location: "Rumtek, East Sikkim",
    coordinates: { lat: 27.3389, lng: 88.5583 },
    altitude: "1,500m",
    accessibility: "Road accessible",
    nearestTown: "Gangtok (24km)",
    travelTime: "45 minutes from Gangtok",
    festivals: [
      { name: "Tibetan New Year", date: "Feb 2025", description: "Colorful celebrations with traditional dances" },
      { name: "Buddha Purnima", date: "May 2025", description: "Sacred day commemorating Buddha's birth" }
    ]
  },
  {
    id: 2,
    name: "Pemayangtse Monastery",
    location: "Pelling, West Sikkim",
    coordinates: { lat: 27.2951, lng: 88.2158 },
    altitude: "2,085m",
    accessibility: "Road accessible",
    nearestTown: "Pelling (2km)",
    travelTime: "2 hours from Gangtok",
    festivals: [
      { name: "Chaam Dance", date: "Mar 2025", description: "Sacred mask dance performed by monks" }
    ]
  },
  {
    id: 3,
    name: "Enchey Monastery",
    location: "Gangtok, East Sikkim",
    coordinates: { lat: 27.3314, lng: 88.6138 },
    altitude: "1,575m",
    accessibility: "Road accessible",
    nearestTown: "Gangtok (3km)",
    travelTime: "15 minutes from city center",
    festivals: [
      { name: "Enchey Chaam", date: "Jan 2025", description: "Annual religious festival with traditional performances" }
    ]
  }
];

export const OfflineMap: React.FC = () => {
  const [selectedMonastery, setSelectedMonastery] = useState<Monastery | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [downloadedMaps, setDownloadedMaps] = useState<number[]>([1, 2]);

  const handleDownloadMap = (monasteryId: number) => {
    if (!downloadedMaps.includes(monasteryId)) {
      setDownloadedMaps([...downloadedMaps, monasteryId]);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Interactive Monastery Map</h3>
            <p className="text-green-100">Navigate to sacred sites with offline support</p>
          </div>
          <div className="flex items-center space-x-2">
            {isOffline ? (
              <div className="flex items-center bg-red-500/20 px-3 py-1 rounded-full">
                <WifiOff className="w-4 h-4 mr-1" />
                <span className="text-sm">Offline Mode</span>
              </div>
            ) : (
              <div className="flex items-center bg-green-500/20 px-3 py-1 rounded-full">
                <Wifi className="w-4 h-4 mr-1" />
                <span className="text-sm">Online</span>
              </div>
            )}
            <button
              onClick={() => setIsOffline(!isOffline)}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full text-sm transition-colors duration-300"
            >
              Toggle Mode
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-96">
        {/* Map Area */}
        <div className="flex-1 relative bg-gradient-to-br from-green-100 to-blue-100">
          {/* Simulated Map Background */}
          <div className="absolute inset-0 opacity-20">
            <svg viewBox="0 0 400 300" className="w-full h-full">
              {/* Mountain ranges */}
              <path d="M0,200 Q100,150 200,180 T400,160 L400,300 L0,300 Z" fill="#8B7355" opacity="0.3" />
              <path d="M0,220 Q150,170 300,190 T400,180 L400,300 L0,300 Z" fill="#A0522D" opacity="0.2" />
              
              {/* Rivers */}
              <path d="M0,250 Q100,240 200,260 T400,250" stroke="#4A90E2" strokeWidth="3" fill="none" opacity="0.4" />
              
              {/* Roads */}
              <path d="M50,280 Q150,200 250,220 T380,200" stroke="#666" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.6" />
            </svg>
          </div>

          {/* Monastery Markers */}
          {monasteryLocations.map((monastery) => (
            <button
              key={monastery.id}
              onClick={() => setSelectedMonastery(monastery)}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                selectedMonastery?.id === monastery.id ? 'scale-125' : 'hover:scale-110'
              }`}
              style={{
                left: `${20 + monastery.id * 25}%`,
                top: `${30 + monastery.id * 15}%`
              }}
            >
              <div className="relative">
                <MapPin className={`w-8 h-8 ${
                  downloadedMaps.includes(monastery.id) ? 'text-green-600' : 'text-red-600'
                } drop-shadow-lg`} />
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {monastery.name}
                </div>
              </div>
            </button>
          ))}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <h4 className="font-semibold text-gray-800 mb-2 text-sm">Legend</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-green-600 mr-2" />
                <span>Downloaded for offline</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-red-600 mr-2" />
                <span>Online only</span>
              </div>
            </div>
          </div>
        </div>

        {/* Monastery Details Panel */}
        <div className="w-80 bg-gray-50 p-6 overflow-y-auto">
          {selectedMonastery ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-gray-800">{selectedMonastery.name}</h4>
                {!downloadedMaps.includes(selectedMonastery.id) && (
                  <button
                    onClick={() => handleDownloadMap(selectedMonastery.id)}
                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {selectedMonastery.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Navigation className="w-4 h-4 mr-2" />
                  {selectedMonastery.nearestTown}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  {selectedMonastery.travelTime}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h5 className="font-semibold text-gray-800 mb-2">Travel Information</h5>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Altitude:</span> {selectedMonastery.altitude}</p>
                  <p><span className="font-medium">Access:</span> {selectedMonastery.accessibility}</p>
                </div>
              </div>

              {selectedMonastery.festivals.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h5 className="font-semibold text-amber-800 mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Upcoming Festivals
                  </h5>
                  <div className="space-y-2">
                    {selectedMonastery.festivals.map((festival, index) => (
                      <div key={index} className="text-sm">
                        <p className="font-medium text-amber-800">{festival.name}</p>
                        <p className="text-amber-700">{festival.date}</p>
                        <p className="text-amber-600 text-xs">{festival.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">Navigation Options</h5>
                <div className="space-y-2">
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm">
                    Get Directions
                  </button>
                  <button className="w-full border border-blue-600 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors duration-300 text-sm">
                    Share Location
                  </button>
                </div>
              </div>

              {downloadedMaps.includes(selectedMonastery.id) && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center text-green-800">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                    <span className="text-sm font-semibold">Available Offline</span>
                  </div>
                  <p className="text-xs text-green-700 mt-1">
                    Map and directions work without internet
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-8">
              <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select a monastery on the map to view details and get directions</p>
            </div>
          )}
        </div>
      </div>

      {/* Download All Maps */}
      <div className="bg-gray-100 p-4 border-t">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">Offline Maps</p>
            <p className="text-sm text-gray-600">{downloadedMaps.length} of {monasteryLocations.length} downloaded</p>
          </div>
          <button
            onClick={() => setDownloadedMaps(monasteryLocations.map(m => m.id))}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300 text-sm"
          >
            Download All Maps
          </button>
        </div>
      </div>
    </div>
  );
};
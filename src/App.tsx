import React, { useState } from 'react';
import { MapPin, Calendar, Users, Camera, Book, Mountain, Clock, Phone, Mail, Globe, Play, Sparkles, Navigation } from 'lucide-react';
import { VirtualTour } from './components/VirtualTour';
import { AISearch } from './components/AISearch';
import { OfflineMap } from './components/OfflineMap';

interface Monastery {
  id: number;
  name: string;
  location: string;
  founded: string;
  tradition: string;
  significance: string;
  description: string;
  visitingHours: string;
  bestTimeToVisit: string;
  image: string;
  altitude: string;
  highlights: string[];
}

const monasteries: Monastery[] = [
  {
    id: 1,
    name: "Rumtek Monastery",
    location: "Rumtek, East Sikkim",
    founded: "1740 (Relocated 1960s)",
    tradition: "Kagyu School",
    significance: "Seat of the 16th Karmapa",
    description: "The largest monastery in Sikkim, Rumtek serves as the main seat of the Kagyu lineage. Known for its golden stupas and intricate murals, it houses some of the world's most sacred Buddhist artifacts.",
    visitingHours: "6:00 AM - 6:00 PM",
    bestTimeToVisit: "March to June, September to November",
    image: "https://images.pexels.com/photos/7001263/pexels-photo-7001263.jpeg?auto=compress&cs=tinysrgb&w=800",
    altitude: "1,500m",
    highlights: ["Golden Stupas", "Sacred Artifacts", "Traditional Architecture", "Prayer Wheels"]
  },
  {
    id: 2,
    name: "Pemayangtse Monastery",
    location: "Pelling, West Sikkim",
    founded: "1705",
    tradition: "Nyingma School",
    significance: "Second oldest monastery in Sikkim",
    description: "Perched on a hilltop, Pemayangtse offers breathtaking views of Kangchenjunga. The monastery is famous for its seven-tiered painted wooden sculpture depicting the celestial palace of Guru Rinpoche.",
    visitingHours: "7:00 AM - 5:00 PM",
    bestTimeToVisit: "October to May",
    image: "https://images.pexels.com/photos/4906141/pexels-photo-4906141.jpeg?auto=compress&cs=tinysrgb&w=800",
    altitude: "2,085m",
    highlights: ["Kangchenjunga Views", "Celestial Palace Model", "Ancient Manuscripts", "Mountain Setting"]
  },
  {
    id: 3,
    name: "Enchey Monastery",
    location: "Gangtok, East Sikkim",
    founded: "1840",
    tradition: "Nyingma School",
    significance: "Guardian monastery of Gangtok",
    description: "Built on a site blessed by Lama Drupthob Karpo, Enchey Monastery is believed to be inhabited by protective deities. The monastery hosts the vibrant Cham dance during festivals.",
    visitingHours: "6:00 AM - 7:00 PM",
    bestTimeToVisit: "Year-round",
    image: "https://images.pexels.com/photos/10471920/pexels-photo-10471920.jpeg?auto=compress&cs=tinysrgb&w=800",
    altitude: "1,575m",
    highlights: ["Cham Dance", "City Views", "Protective Deities", "Festival Celebrations"]
  },
  {
    id: 4,
    name: "Tashiding Monastery",
    location: "Tashiding, West Sikkim",
    founded: "1717",
    tradition: "Nyingma School",
    significance: "Sacred heart of Sikkim",
    description: "Considered the holiest monastery in Sikkim, Tashiding sits atop a conical hill between two rivers. The monastery is famous for its Bhumchu ceremony and ancient chortens.",
    visitingHours: "6:00 AM - 6:00 PM",
    bestTimeToVisit: "February to May, October to December",
    image: "https://images.pexels.com/photos/6136150/pexels-photo-6136150.jpeg?auto=compress&cs=tinysrgb&w=800",
    altitude: "1,465m",
    highlights: ["Holiest Site", "Bhumchu Ceremony", "Ancient Chortens", "Sacred Geography"]
  },
  {
    id: 5,
    name: "Labrang Monastery",
    location: "Yuksom, West Sikkim",
    founded: "1701",
    tradition: "Nyingma School",
    significance: "First monastery in Sikkim",
    description: "The historic first monastery of Sikkim, Labrang holds immense significance as it was here that the first Chogyal was crowned. The monastery overlooks the historic town of Yuksom.",
    visitingHours: "7:00 AM - 5:00 PM",
    bestTimeToVisit: "March to June, September to November",
    image: "https://images.pexels.com/photos/10471916/pexels-photo-10471916.jpeg?auto=compress&cs=tinysrgb&w=800",
    altitude: "1,780m",
    highlights: ["First Monastery", "Historic Significance", "Coronation Site", "Traditional Architecture"]
  },
  {
    id: 6,
    name: "Ralang Monastery",
    location: "Ralang, South Sikkim",
    founded: "1768",
    tradition: "Kagyu School",
    significance: "Center of Kagyu learning",
    description: "Founded by the 9th Karmapa's representative, Ralang is known for its strict adherence to traditional Buddhist practices and its beautiful location amidst terraced fields.",
    visitingHours: "6:30 AM - 5:30 PM",
    bestTimeToVisit: "October to May",
    image: "https://images.pexels.com/photos/7001260/pexels-photo-7001260.jpeg?auto=compress&cs=tinysrgb&w=800",
    altitude: "1,200m",
    highlights: ["Traditional Practices", "Terraced Setting", "Kagyu Teachings", "Peaceful Atmosphere"]
  }
];

function App() {
  const [selectedMonastery, setSelectedMonastery] = useState<Monastery | null>(null);
  const [showVirtualTour, setShowVirtualTour] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTradition, setFilterTradition] = useState('all');
  const [searchResults, setSearchResults] = useState<Monastery[]>([]);

  const filteredMonasteries = monasteries.filter(monastery => {
    const matchesSearch = monastery.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         monastery.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTradition = filterTradition === 'all' || monastery.tradition.includes(filterTradition);
    return matchesSearch && matchesTradition;
  });

  const traditions = [...new Set(monasteries.map(m => m.tradition))];

  const handleAISearch = (query: string, filters: any) => {
    // AI search logic would go here
    let results = monasteries;
    
    if (query.toLowerCase().includes('mountain views')) {
      results = monasteries.filter(m => m.highlights.some(h => h.toLowerCase().includes('views')));
    } else if (query.toLowerCase().includes('ancient')) {
      results = monasteries.filter(m => parseInt(m.founded) < 1800);
    } else if (query.toLowerCase().includes('kagyu')) {
      results = monasteries.filter(m => m.tradition.includes('Kagyu'));
    }
    
    setSearchResults(results);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-red-50 to-orange-50">
      {/* Virtual Tour Modal */}
      {showVirtualTour && selectedMonastery && (
        <VirtualTour 
          monastery={selectedMonastery} 
          onClose={() => setShowVirtualTour(false)} 
        />
      )}

      {/* Header */}
      <header className="bg-gradient-to-r from-red-900 via-red-800 to-amber-900 text-white shadow-2xl">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Mountain className="w-12 h-12 text-amber-300" />
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent flex items-center">
                  Monastery360
                  <Sparkles className="w-8 h-8 text-amber-300 ml-2" />
                </h1>
                <p className="text-amber-200 text-lg">Your Virtual Gateway to Sikkim's Sacred Heritage</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => setActiveTab('overview')} 
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'overview' 
                    ? 'bg-amber-600 shadow-lg' 
                    : 'hover:bg-red-700'
                }`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('monasteries')} 
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'monasteries' 
                    ? 'bg-amber-600 shadow-lg' 
                    : 'hover:bg-red-700'
                }`}
              >
                Monasteries
              </button>
              <button 
                onClick={() => setActiveTab('map')} 
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'map' 
                    ? 'bg-amber-600 shadow-lg' 
                    : 'hover:bg-red-700'
                }`}
              >
                Interactive Map
              </button>
              <button 
                onClick={() => setActiveTab('culture')} 
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'culture' 
                    ? 'bg-amber-600 shadow-lg' 
                    : 'hover:bg-red-700'
                }`}
              >
                Culture
              </button>
              <button 
                onClick={() => setActiveTab('visit')} 
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'visit' 
                    ? 'bg-amber-600 shadow-lg' 
                    : 'hover:bg-red-700'
                }`}
              >
                Visit
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <section className="text-center py-16 bg-gradient-to-r from-red-100 to-amber-100 rounded-3xl shadow-xl">
              <h2 className="text-5xl font-bold text-red-900 mb-6">
                Experience Sacred Heritage Digitally
              </h2>
              <p className="text-xl text-red-700 max-w-4xl mx-auto leading-relaxed">
                Monastery360 brings Sikkim's 200+ ancient monasteries to your fingertips through cutting-edge 
                360° virtual tours, AI-powered search, and offline accessibility. Preserve endangered heritage 
                while inspiring global pilgrimage to these sacred Himalayan sites.
              </p>
              <div className="mt-8 flex justify-center space-x-4">
                <button 
                  onClick={() => setActiveTab('monasteries')}
                  className="bg-red-800 text-white px-8 py-4 rounded-full hover:bg-red-900 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Explore Monasteries
                </button>
                <button 
                  onClick={() => setActiveTab('map')}
                  className="border-2 border-red-800 text-red-800 px-8 py-4 rounded-full hover:bg-red-800 hover:text-white transition-all duration-300 flex items-center"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Interactive Map
                </button>
              </div>
            </section>

            {/* Statistics */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Mountain, label: 'Monasteries', value: '200+' },
                { icon: Calendar, label: 'Years of History', value: '300+' },
                { icon: Users, label: 'Annual Visitors', value: '50K+' },
                { icon: Camera, label: '360° Virtual Tours', value: '50+' }
              ].map((stat, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <stat.icon className="w-12 h-12 text-red-600 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-red-900">{stat.value}</h3>
                  <p className="text-red-600">{stat.label}</p>
                </div>
              ))}
            </section>

            {/* Key Features */}
            <section className="bg-gradient-to-r from-blue-900 to-purple-900 text-white rounded-3xl p-12">
              <h3 className="text-4xl font-bold text-center mb-12">Revolutionary Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <Play className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">360° Virtual Tours</h4>
                  <p className="text-blue-100">
                    Immersive virtual reality experiences of monastery interiors and breathtaking Himalayan views, 
                    accessible from anywhere in the world.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">AI-Powered Discovery</h4>
                  <p className="text-blue-100">
                    Smart search with voice commands in multiple languages. Find monasteries by tradition, 
                    festivals, accessibility, or ask natural questions.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <Navigation className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">Offline Accessibility</h4>
                  <p className="text-blue-100">
                    Download maps, audio guides, and virtual tours for offline access. Perfect for remote 
                    locations with limited connectivity.
                  </p>
                </div>
              </div>
            </section>
            {/* Featured Monasteries Preview */}
            <section>
              <h3 className="text-3xl font-bold text-red-900 mb-8 text-center">Featured Sacred Sites</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {monasteries.slice(0, 3).map((monastery) => (
                  <div key={monastery.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={monastery.image} 
                        alt={monastery.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <button
                        onClick={() => {
                          setSelectedMonastery(monastery);
                          setShowVirtualTour(true);
                        }}
                        className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors duration-300"
                      >
                        <Play className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h4 className="text-xl font-bold">{monastery.name}</h4>
                        <p className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {monastery.location}
                        </p>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-600 mb-4 line-clamp-3">{monastery.description}</p>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setSelectedMonastery(monastery);
                            setActiveTab('monasteries');
                          }}
                          className="flex-1 text-red-600 hover:text-red-800 font-semibold transition-colors duration-300 text-center py-2 border border-red-200 rounded-lg hover:bg-red-50"
                        >
                          Learn More
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedMonastery(monastery);
                            setShowVirtualTour(true);
                          }}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-300 flex items-center"
                        >
                          <Play className="w-4 h-4 mr-1" />
                          360° Tour
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'monasteries' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-red-900 mb-4">Sacred Monasteries</h2>
              <p className="text-xl text-red-700">Explore the spiritual heart of Sikkim with AI-powered discovery</p>
            </div>

            {/* AI Search Component */}
            <AISearch onSearch={handleAISearch} />

            {selectedMonastery ? (
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="relative h-96">
                  <img 
                    src={selectedMonastery.image} 
                    alt={selectedMonastery.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <button
                    onClick={() => setShowVirtualTour(true)}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white p-6 rounded-full hover:bg-red-700 transition-all duration-300 hover:scale-110"
                  >
                    <Play className="w-8 h-8" />
                  </button>
                  <div className="absolute bottom-8 left-8 text-white">
                    <h3 className="text-4xl font-bold mb-2">{selectedMonastery.name}</h3>
                    <p className="text-xl flex items-center">
                      <MapPin className="w-5 h-5 mr-2" />
                      {selectedMonastery.location}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedMonastery(null)}
                    className="absolute top-6 right-6 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors duration-300"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                      <div>
                        <h4 className="text-2xl font-bold text-red-900 mb-4">About</h4>
                        <p className="text-gray-700 leading-relaxed">{selectedMonastery.description}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-2xl font-bold text-red-900 mb-4">Highlights</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {selectedMonastery.highlights.map((highlight, index) => (
                            <div key={index} className="flex items-center bg-red-50 p-3 rounded-lg">
                              <div className="w-2 h-2 bg-red-600 rounded-full mr-3" />
                              <span className="text-red-800">{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
                        <h4 className="text-xl font-bold text-blue-900 mb-4">Digital Experiences</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <button
                            onClick={() => setShowVirtualTour(true)}
                            className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center"
                          >
                            <Play className="w-5 h-5 mr-2" />
                            360° Virtual Tour
                          </button>
                          <button className="border border-blue-600 text-blue-600 p-4 rounded-lg hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 mr-2" />
                            AI Audio Guide
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-gradient-to-br from-red-50 to-amber-50 p-6 rounded-xl">
                        <h4 className="text-xl font-bold text-red-900 mb-4">Essential Information</h4>
                        <div className="space-y-3">
                          <div className="flex items-center">
                            <Calendar className="w-5 h-5 text-red-600 mr-3" />
                            <div>
                              <p className="font-semibold">Founded</p>
                              <p className="text-gray-600">{selectedMonastery.founded}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Book className="w-5 h-5 text-red-600 mr-3" />
                            <div>
                              <p className="font-semibold">Tradition</p>
                              <p className="text-gray-600">{selectedMonastery.tradition}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Mountain className="w-5 h-5 text-red-600 mr-3" />
                            <div>
                              <p className="font-semibold">Altitude</p>
                              <p className="text-gray-600">{selectedMonastery.altitude}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-5 h-5 text-red-600 mr-3" />
                            <div>
                              <p className="font-semibold">Visiting Hours</p>
                              <p className="text-gray-600">{selectedMonastery.visitingHours}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-amber-50 p-6 rounded-xl">
                        <h4 className="text-lg font-bold text-amber-900 mb-2">Best Time to Visit</h4>
                        <p className="text-amber-800">{selectedMonastery.bestTimeToVisit}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(searchResults.length > 0 ? searchResults : filteredMonasteries).map((monastery) => (
                  <div key={monastery.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={monastery.image} 
                        alt={monastery.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <button
                        onClick={() => {
                          setSelectedMonastery(monastery);
                          setShowVirtualTour(true);
                        }}
                        className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors duration-300 opacity-0 group-hover:opacity-100"
                      >
                        <Play className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h4 className="text-xl font-bold">{monastery.name}</h4>
                        <p className="flex items-center text-sm">
                          <MapPin className="w-4 h-4 mr-1" />
                          {monastery.location}
                        </p>
                      </div>
                      <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                        {monastery.tradition}
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-600 mb-4 line-clamp-3">{monastery.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-red-600 font-semibold">
                          Founded {monastery.founded}
                        </span>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setSelectedMonastery(monastery)}
                            className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors duration-300 text-sm"
                          >
                            Details
                          </button>
                          <button 
                            onClick={() => {
                              setSelectedMonastery(monastery);
                              setShowVirtualTour(true);
                            }}
                            className="border border-red-600 text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors duration-300 text-sm flex items-center"
                          >
                            <Play className="w-3 h-3 mr-1" />
                            Tour
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'map' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-red-900 mb-4">Interactive Monastery Map</h2>
              <p className="text-xl text-red-700">Navigate to sacred sites with offline support and real-time information</p>
            </div>
            <OfflineMap />
          </div>
        )}
        {activeTab === 'culture' && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-red-900 mb-4">Buddhist Heritage & Culture</h2>
              <p className="text-xl text-red-700">Understanding the spiritual traditions of Sikkim</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-red-900 mb-6">Buddhist Schools in Sikkim</h3>
                <div className="space-y-6">
                  <div className="border-l-4 border-red-600 pl-6">
                    <h4 className="text-xl font-bold text-red-800 mb-2">Nyingma School</h4>
                    <p className="text-gray-700">The oldest school of Tibetan Buddhism, emphasizing the teachings of Padmasambhava. Known for its dzogchen meditation practices and treasure texts.</p>
                  </div>
                  <div className="border-l-4 border-amber-600 pl-6">
                    <h4 className="text-xl font-bold text-amber-800 mb-2">Kagyu School</h4>
                    <p className="text-gray-700">Focuses on meditation practices and the oral transmission of teachings. The Karmapa lineage is particularly significant in Sikkim.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-red-900 mb-6">Sacred Architecture</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-red-800">Prayer Wheels</h4>
                      <p className="text-gray-600">Cylindrical wheels containing mantras, spun to accumulate merit</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-red-800">Stupas</h4>
                      <p className="text-gray-600">Sacred monuments representing Buddha's enlightened mind</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-red-800">Murals</h4>
                      <p className="text-gray-600">Intricate paintings depicting Buddhist deities and teachings</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-900 to-amber-900 text-white rounded-2xl p-8">
              <h3 className="text-3xl font-bold mb-6">Monastery360 Preservation Technology</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Camera className="w-12 h-12 mx-auto mb-4 text-amber-300" />
                  <h4 className="text-xl font-bold mb-2">360° Capture Technology</h4>
                  <p className="text-red-100">Advanced drone photography and 3D scanning creating immersive virtual experiences</p>
                </div>
                <div className="text-center">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-amber-300" />
                  <h4 className="text-xl font-bold mb-2">AI-Powered Archives</h4>
                  <p className="text-red-100">Machine learning algorithms catalog and make searchable thousands of artifacts and manuscripts</p>
                </div>
                <div className="text-center">
                  <Users className="w-12 h-12 mx-auto mb-4 text-amber-300" />
                  <h4 className="text-xl font-bold mb-2">Community Engagement</h4>
                  <p className="text-red-100">Empowering monks and locals to contribute content, creating sustainable preservation jobs</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'visit' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-red-900 mb-4">Plan Your Sacred Journey</h2>
              <p className="text-xl text-red-700">Essential information enhanced with digital tools for visiting Sikkim's monasteries</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8">
                  <h3 className="text-2xl font-bold mb-6">Monastery360 Travel Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-bold mb-2 flex items-center">
                        <Navigation className="w-5 h-5 mr-2" />
                        Offline Navigation
                      </h4>
                      <p className="text-blue-100">Download detailed maps and GPS coordinates that work without internet connection</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2 flex items-center">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Multilingual Audio Guides
                      </h4>
                      <p className="text-blue-100">Available in English, Hindi, Nepali, and Bhutia - works offline too!</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2 flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        Festival Calendar
                      </h4>
                      <p className="text-blue-100">Real-time updates on ceremonies and celebrations at each monastery</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2 flex items-center">
                        <Camera className="w-5 h-5 mr-2" />
                        Virtual Pre-visits
                      </h4>
                      <p className="text-blue-100">Experience monasteries virtually before your physical journey</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-red-900 mb-6">Visiting Guidelines</h3>
                  <div className="space-y-4">
                    {[
                      "Dress modestly and remove shoes before entering prayer halls",
                      "Photography inside monasteries requires permission",
                      "Maintain silence and respect during prayers",
                      "Walk clockwise around stupas and prayer wheels",
                      "Make modest donations to support monastery upkeep",
                      "Respect the monks and their daily routines"
                    ].map((guideline, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-red-600 rounded-full mt-3 flex-shrink-0" />
                        <p className="text-gray-700">{guideline}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-red-900 mb-6">Best Times to Visit</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-green-50 p-6 rounded-xl">
                      <h4 className="text-xl font-bold text-green-800 mb-3">Peak Season</h4>
                      <p className="text-green-700 mb-2">March - June, September - November</p>
                      <p className="text-sm text-green-600">Clear weather, best mountain views, comfortable temperatures</p>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-xl">
                      <h4 className="text-xl font-bold text-blue-800 mb-3">Festival Season</h4>
                      <p className="text-blue-700 mb-2">Various throughout the year</p>
                      <p className="text-sm text-blue-600">Experience traditional dances and ceremonies</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-amber-50 rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-amber-900 mb-4">Travel Essentials</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-amber-800">Inner Line Permit</h4>
                      <p className="text-sm text-amber-700">Required for Indian citizens</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-800">Protected Area Permit</h4>
                      <p className="text-sm text-amber-700">Required for foreign tourists</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-800">Warm Clothing</h4>
                      <p className="text-sm text-amber-700">Necessary for high-altitude monasteries</p>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-purple-900 mb-4">Download Monastery360 App</h3>
                  <div className="space-y-3">
                    <p className="text-sm text-purple-700">Get the complete experience with our mobile app:</p>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-purple-600 rounded-full mr-2" />
                        <span className="text-sm text-purple-800">Offline maps and audio guides</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-purple-600 rounded-full mr-2" />
                        <span className="text-sm text-purple-800">360° virtual tours</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-purple-600 rounded-full mr-2" />
                        <span className="text-sm text-purple-800">AI-powered search</span>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 text-sm">
                        Download for Android
                      </button>
                      <button className="w-full border border-purple-600 text-purple-600 py-2 px-4 rounded-lg hover:bg-purple-50 transition-colors duration-300 text-sm">
                        Download for iOS
                      </button>
                    </div>
                  </div>
                </div>
                <div className="bg-red-50 rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-red-900 mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-red-600" />
                      <div>
                        <p className="font-semibold">Tourism Office</p>
                        <p className="text-sm text-gray-600">+91-3592-202721</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-red-600" />
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-sm text-gray-600">info@sikkimtourism.gov.in</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-red-600" />
                      <div>
                        <p className="font-semibold">Website</p>
                        <p className="text-sm text-gray-600">sikkimtourism.gov.in</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-red-600 to-amber-600 text-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-3">Emergency Contacts</h3>
                  <div className="space-y-2">
                    <p className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      Tourist Helpline: 1363
                    </p>
                    <p className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      Police: 100
                    </p>
                    <p className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      Medical Emergency: 108
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-red-900 via-red-800 to-amber-900 text-white mt-16">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Mountain className="w-8 h-8 text-amber-300" />
                <h3 className="text-2xl font-bold">Monastery360</h3>
              </div>
              <p className="text-red-100">
                Your virtual gateway to Sikkim's sacred heritage. Preserving 200+ monasteries through cutting-edge technology.
              </p>
              <div className="mt-4">
                <p className="text-amber-200 text-sm">For SIH 2025: Empowering Sikkim's culture globally</p>
                <p className="text-amber-200 text-sm">Contact: monastery360@sih.in</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Explore</h4>
              <ul className="space-y-2 text-red-100">
                <li><button onClick={() => setActiveTab('monasteries')} className="hover:text-white transition-colors duration-300">Monasteries</button></li>
                <li><button onClick={() => setActiveTab('map')} className="hover:text-white transition-colors duration-300">Interactive Map</button></li>
                <li><button onClick={() => setActiveTab('culture')} className="hover:text-white transition-colors duration-300">Culture</button></li>
                <li><button onClick={() => setActiveTab('visit')} className="hover:text-white transition-colors duration-300">Visit</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Digital Features</h4>
              <ul className="space-y-2 text-red-100">
                <li><a href="#" className="hover:text-white transition-colors duration-300">360° Virtual Tours</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">AI-Powered Search</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Offline Audio Guides</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Mobile App</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Connect</h4>
              <p className="text-red-100 mb-2">Government of Sikkim</p>
              <p className="text-red-100 mb-2">Tourism & Civil Aviation Department</p>
              <p className="text-red-100">Gangtok, Sikkim - 737101</p>
              <div className="mt-4">
                <p className="text-amber-200 text-sm font-semibold">Powered by SIH 2025</p>
                <p className="text-amber-200 text-sm">Smart India Hackathon Initiative</p>
              </div>
            </div>
          </div>
          <div className="border-t border-red-700 mt-8 pt-8 text-center">
            <p className="text-red-200">
              © 2025 Monastery360 Digital Heritage Platform. Revolutionizing cultural preservation through technology.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
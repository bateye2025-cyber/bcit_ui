import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  MapPin, 
  AlertTriangle, 
  Download, 
  FileText, 
  Clock,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Edit3,
  Sun,
  Moon,
  Server,
  Monitor,
  Play,
  Pause,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Power,
  PowerOff,
  Save,
  ArrowLeft
} from 'lucide-react';

const BatMonitoringSystem = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [expandedServers, setExpandedServers] = useState({});
  const [selectedBatCall, setSelectedBatCall] = useState(null);
  const [currentPage, setCurrentPage] = useState({});
  const [editingServer, setEditingServer] = useState(null);
  const [editingClient, setEditingClient] = useState(null);
  const [newServerName, setNewServerName] = useState('');
  const [newClientName, setNewClientName] = useState('');
  const [showBatDetails, setShowBatDetails] = useState(false);
  const [servers, setServers] = useState([
    {
      id: 1,
      name: 'Server 1',
      clients: [
        { 
          id: 1, 
          name: 'Client 1', 
          recordings: generateMockRecordings(),
          isActive: false,
          startTime: '18:00',
          endTime: '06:00',
          startDate: '2024-01-01',
          endDate: '2024-12-31'
        },
        { 
          id: 2, 
          name: 'Client 2', 
          recordings: generateMockRecordings(),
          isActive: false,
          startTime: '19:00',
          endTime: '05:00',
          startDate: '2024-01-01',
          endDate: '2024-12-31'
        },
        { 
          id: 3, 
          name: 'Client 3', 
          recordings: generateMockRecordings(),
          isActive: true,
          startTime: '20:00',
          endTime: '04:00',
          startDate: '2024-01-01',
          endDate: '2024-12-31'
        }
      ]
    },
    {
      id: 2,
      name: 'Server 2',
      clients: [
        { 
          id: 4, 
          name: 'Client 1', 
          recordings: generateMockRecordings(),
          isActive: false,
          startTime: '18:30',
          endTime: '06:30',
          startDate: '2024-01-01',
          endDate: '2024-12-31'
        },
        { 
          id: 5, 
          name: 'Client 2', 
          recordings: generateMockRecordings(),
          isActive: true,
          startTime: '19:30',
          endTime: '05:30',
          startDate: '2024-01-01',
          endDate: '2024-12-31'
        },
        { 
          id: 6, 
          name: 'Client 3', 
          recordings: generateMockRecordings(),
          isActive: false,
          startTime: '20:30',
          endTime: '04:30',
          startDate: '2024-01-01',
          endDate: '2024-12-31'
        }
      ]
    }
  ]);

  function generateMockRecordings() {
    const species = ['Pipistrellus pipistrellus', 'Myotis lucifugus', 'Eptesicus fuscus', 'Rhinolophus ferrumequinum'];
    const locations = ['Kolar', 'Bangalore Rural', 'Mysore', 'Coorg', 'Chikmagalur'];
    
    return Array.from({ length: 15 }, (_, i) => ({
      id: `BAT${String(i + 1).padStart(3, '0')}`,
      location: locations[Math.floor(Math.random() * locations.length)],
      time: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toLocaleDateString('en-GB'),
      species: species[Math.floor(Math.random() * species.length)],
      spectrogramImage: `spectrogram_${i + 1}.jpg`,
      soundTracks: Array.from({ length: Math.floor(Math.random() * 3) + 1 }, (_, j) => `audio_${i + 1}_${j + 1}.wav`),
      environmentalData: {
        temperature: Math.floor(Math.random() * 15) + 20,
        humidity: Math.floor(Math.random() * 30) + 60,
        windSpeed: Math.floor(Math.random() * 10) + 1,
        pressure: Math.floor(Math.random() * 50) + 1000,
        lightLevel: Math.floor(Math.random() * 100)
      }
    }));
  }

  const handleLogin = () => {
    if (!showOtpInput) {
      if (email) {
        setShowOtpInput(true);
      }
    } else {
      if (otp === '123456') {
        setIsLoggedIn(true);
      }
    }
  };

  const toggleServerExpansion = (serverId) => {
    setExpandedServers(prev => ({
      ...prev,
      [serverId]: !prev[serverId]
    }));
  };

  const addNewServer = () => {
    const newServer = {
      id: Date.now(),
      name: `Server ${servers.length + 1}`,
      clients: []
    };
    setServers([...servers, newServer]);
  };

  const addNewClient = (serverId) => {
    setServers(servers.map(server => 
      server.id === serverId 
        ? { ...server, clients: [...server.clients, { 
            id: Date.now(), 
            name: `Client ${server.clients.length + 1}`, 
            recordings: generateMockRecordings(),
            isActive: false,
            startTime: '18:00',
            endTime: '06:00',
            startDate: '2024-01-01',
            endDate: '2024-12-31'
          }]}
        : server
    ));
  };

  const deleteServer = (serverId) => {
    setServers(servers.filter(server => server.id !== serverId));
  };

  const deleteClient = (serverId, clientId) => {
    setServers(servers.map(server => 
      server.id === serverId 
        ? { ...server, clients: server.clients.filter(client => client.id !== clientId)}
        : server
    ));
  };

  const startEditingServer = (server) => {
    setEditingServer(server.id);
    setNewServerName(server.name);
  };

  const startEditingClient = (client) => {
    setEditingClient(client.id);
    setNewClientName(client.name);
  };

  const saveServerName = (serverId) => {
    setServers(servers.map(server => 
      server.id === serverId 
        ? { ...server, name: newServerName }
        : server
    ));
    setEditingServer(null);
    setNewServerName('');
  };

  const saveClientName = (serverId, clientId) => {
    setServers(servers.map(server => 
      server.id === serverId 
        ? { ...server, clients: server.clients.map(client => 
            client.id === clientId 
              ? { ...client, name: newClientName }
              : client
          )}
        : server
    ));
    setEditingClient(null);
    setNewClientName('');
  };

  const toggleClientStatus = (serverId, clientId) => {
    setServers(servers.map(server => 
      server.id === serverId 
        ? { ...server, clients: server.clients.map(client => 
            client.id === clientId 
              ? { ...client, isActive: !client.isActive }
              : client
          )}
        : server
    ));
  };

  const updateClientSchedule = (serverId, clientId, field, value) => {
    setServers(servers.map(server => 
      server.id === serverId 
        ? { ...server, clients: server.clients.map(client => 
            client.id === clientId 
              ? { ...client, [field]: value }
              : client
          )}
        : server
    ));
  };

  const handleBatCallClick = (recording) => {
    setSelectedBatCall(recording);
    setShowBatDetails(true);
  };

  const getPageData = (recordings, clientId) => {
    const itemsPerPage = 5;
    const currentPageNum = currentPage[clientId] || 1;
    const startIndex = (currentPageNum - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return {
      items: recordings.slice(startIndex, endIndex),
      totalPages: Math.ceil(recordings.length / itemsPerPage),
      currentPage: currentPageNum
    };
  };

  const changePage = (clientId, newPage) => {
    setCurrentPage(prev => ({
      ...prev,
      [clientId]: newPage
    }));
  };

  // Login Screen (without dark/light toggle)
  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 to-emerald-100'
      }`}>
        <div className={`max-w-md w-full mx-4 p-8 rounded-xl shadow-xl transition-colors duration-300 ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-green-200'
        }`}>
          <div className="text-center mb-8">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
              darkMode ? 'bg-green-800' : 'bg-green-100'
            }`}>
              🦇
            </div>
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              Bat Organization Trust
            </h1>
            <p className={`mt-2 transition-colors duration-300 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Wildlife Monitoring System
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
                }`}
                placeholder="Enter your email"
              />
            </div>

            {showOtpInput && (
              <div>
                <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                  darkMode ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  OTP Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
                  }`}
                  placeholder="Enter OTP (123456)"
                />
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
            >
              {showOtpInput ? 'Verify OTP' : 'Send OTP'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'
    }`}>
      {/* Header */}
      <header className={`border-b transition-colors duration-300 ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-xl">🦇</span>
              <h1 className="text-lg lg:text-xl font-bold">Bat Monitoring System</h1>
            </div>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors duration-300 ${
              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-r`}>
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className={`p-1 rounded transition-colors duration-300 lg:hidden ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <nav className="p-4 space-y-2">
            <a href="#" className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-300 ${
              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}>
              <MapPin className="w-5 h-5 text-green-600" />
              <span>Network Map</span>
            </a>
            
            <div>
              <a href="#" className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-300 ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}>
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span>Alerts</span>
              </a>
              <div className="ml-8 mt-2 space-y-1 text-sm">
                <div className={`px-3 py-1 rounded ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>• Server/Client Down</div>
                <div className={`px-3 py-1 rounded ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>• Frequency Cutoff</div>
                <div className={`px-3 py-1 rounded ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>• New Species Detected</div>
                <div className={`px-3 py-1 rounded ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>• Environmental Changes</div>
              </div>
            </div>
            
            <a href="#" className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-300 ${
              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}>
              <Download className="w-5 h-5 text-blue-600" />
              <span>Downloads</span>
            </a>
            
            <a href="#" className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-300 ${
              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}>
              <FileText className="w-5 h-5 text-purple-600" />
              <span>Reports</span>
            </a>
            
            <a href="#" className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-300 ${
              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}>
              <Clock className="w-5 h-5 text-red-600" />
              <span>Call Timeline</span>
            </a>
          </nav>
        </div>

        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 lg:ml-64`}>
          {!showBatDetails ? (
            // Server & Client Management View
            <div className="p-4 lg:p-6">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6 space-y-4 lg:space-y-0">
                <h2 className="text-xl lg:text-2xl font-bold">Server & Client Management</h2>
                <button
                  onClick={addNewServer}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 w-full lg:w-auto justify-center"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Server</span>
                </button>
              </div>

              <div className="space-y-4">
                {servers.map(server => (
                  <div key={server.id} className={`rounded-lg border transition-colors duration-300 ${
                    darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  }`}>
                    <div className="p-4">
                      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
                        <div className="flex items-center space-x-3 w-full lg:w-auto">
                          <button
                            onClick={() => toggleServerExpansion(server.id)}
                            className={`p-1 rounded transition-colors duration-300 ${
                              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                            }`}
                          >
                            {expandedServers[server.id] ? 
                              <ChevronUp className="w-5 h-5" /> : 
                              <ChevronDown className="w-5 h-5" />
                            }
                          </button>
                          <Server className="w-5 h-5 text-blue-600" />
                          {editingServer === server.id ? (
                            <div className="flex items-center space-x-2 flex-1">
                              <input
                                type="text"
                                value={newServerName}
                                onChange={(e) => setNewServerName(e.target.value)}
                                className={`px-3 py-1 rounded border text-sm transition-colors duration-300 flex-1 ${
                                  darkMode 
                                    ? 'bg-gray-700 border-gray-600 text-white' 
                                    : 'bg-white border-gray-300 text-gray-800'
                                }`}
                                onKeyPress={(e) => e.key === 'Enter' && saveServerName(server.id)}
                              />
                              <button
                                onClick={() => saveServerName(server.id)}
                                className="text-green-600 hover:text-green-700"
                              >
                                <Save className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-2">
                              <h3 className="text-lg font-semibold">{server.name}</h3>
                              <button
                                onClick={() => startEditingServer(server)}
                                className={`p-1 rounded transition-colors duration-300 ${
                                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                                }`}
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => addNewClient(server.id)}
                            className={`p-2 rounded-lg transition-colors duration-300 ${
                              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                            }`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteServer(server.id)}
                            className={`p-2 rounded-lg transition-colors duration-300 ${
                              darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                            }`}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>

                      {expandedServers[server.id] && (
                        <div className="mt-4 space-y-3">
                          {server.clients.map(client => {
                            const pageData = getPageData(client.recordings, client.id);
                            
                            return (
                              <div key={client.id} className={`ml-4 lg:ml-8 p-4 rounded-lg border transition-colors duration-300 ${
                                darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                              }`}>
                                {/* Client Header */}
                                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-4 space-y-4 lg:space-y-0">
                                  <div className="flex items-center space-x-2">
                                    <Monitor className="w-4 h-4 text-green-600" />
                                    {editingClient === client.id ? (
                                      <div className="flex items-center space-x-2">
                                        <input
                                          type="text"
                                          value={newClientName}
                                          onChange={(e) => setNewClientName(e.target.value)}
                                          className={`px-3 py-1 rounded border text-sm transition-colors duration-300 ${
                                            darkMode 
                                              ? 'bg-gray-600 border-gray-500 text-white' 
                                              : 'bg-white border-gray-300 text-gray-800'
                                          }`}
                                          onKeyPress={(e) => e.key === 'Enter' && saveClientName(server.id, client.id)}
                                        />
                                        <button
                                          onClick={() => saveClientName(server.id, client.id)}
                                          className="text-green-600 hover:text-green-700"
                                        >
                                          <Save className="w-4 h-4" />
                                        </button>
                                      </div>
                                    ) : (
                                      <div className="flex items-center space-x-2">
                                        <h4 className="font-medium">{client.name}</h4>
                                        <button
                                          onClick={() => startEditingClient(client)}
                                          className={`p-1 rounded transition-colors duration-300 ${
                                            darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'
                                          }`}
                                        >
                                          <Edit3 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    )}
                                    <div className={`px-2 py-1 rounded-full text-xs ${
                                      client.isActive 
                                        ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200'
                                        : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200'
                                    }`}>
                                      {client.isActive ? 'Active' : 'Inactive'}
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <button
                                      onClick={() => toggleClientStatus(server.id, client.id)}
                                      className={`p-2 rounded-lg transition-colors duration-300 ${
                                        client.isActive 
                                          ? 'bg-red-100 hover:bg-red-200 dark:bg-red-800 dark:hover:bg-red-700' 
                                          : 'bg-green-100 hover:bg-green-200 dark:bg-green-800 dark:hover:bg-green-700'
                                      }`}
                                    >
                                      {client.isActive ? 
                                        <PowerOff className="w-4 h-4 text-red-600" /> : 
                                        <Power className="w-4 h-4 text-green-600" />
                                      }
                                    </button>
                                    <button
                                      onClick={() => deleteClient(server.id, client.id)}
                                      className={`p-2 rounded transition-colors duration-300 ${
                                        darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'
                                      }`}
                                    >
                                      <Trash2 className="w-4 h-4 text-red-500" />
                                    </button>
                                  </div>
                                </div>

                                {/* Client Schedule Settings */}
                                <div className="mb-4 p-3 rounded-lg bg-opacity-50 border border-blue-200 dark:border-blue-800">
                                  <h5 className="text-sm font-medium mb-3 text-blue-700 dark:text-blue-300">Schedule Settings</h5>
                                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                                    <div>
                                      <label className="block text-xs font-medium mb-1">Start Time</label>
                                      <input
                                        type="time"
                                        value={client.startTime}
                                        onChange={(e) => updateClientSchedule(server.id, client.id, 'startTime', e.target.value)}
                                        className={`w-full px-2 py-1 rounded border text-xs ${
                                          darkMode 
                                            ? 'bg-gray-600 border-gray-500 text-white' 
                                            : 'bg-white border-gray-300 text-gray-800'
                                        }`}
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-xs font-medium mb-1">End Time</label>
                                      <input
                                        type="time"
                                        value={client.endTime}
                                        onChange={(e) => updateClientSchedule(server.id, client.id, 'endTime', e.target.value)}
                                        className={`w-full px-2 py-1 rounded border text-xs ${
                                          darkMode 
                                            ? 'bg-gray-600 border-gray-500 text-white' 
                                            : 'bg-white border-gray-300 text-gray-800'
                                        }`}
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-xs font-medium mb-1">Start Date</label>
                                      <input
                                        type="date"
                                        value={client.startDate}
                                        onChange={(e) => updateClientSchedule(server.id, client.id, 'startDate', e.target.value)}
                                        className={`w-full px-2 py-1 rounded border text-xs ${
                                          darkMode 
                                            ? 'bg-gray-600 border-gray-500 text-white' 
                                            : 'bg-white border-gray-300 text-gray-800'
                                        }`}
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-xs font-medium mb-1">End Date</label>
                                      <input
                                        type="date"
                                        value={client.endDate}
                                        onChange={(e) => updateClientSchedule(server.id, client.id, 'endDate', e.target.value)}
                                        className={`w-full px-2 py-1 rounded border text-xs ${
                                          darkMode 
                                            ? 'bg-gray-600 border-gray-500 text-white' 
                                            : 'bg-white border-gray-300 text-gray-800'
                                        }`}
                                      />
                                    </div>
                                  </div>
                                </div>

                                {/* Recordings Table */}
                                <div className="overflow-x-auto">
                                  <table className="w-full text-sm">
                                    <thead>
                                      <tr className={`border-b transition-colors duration-300 ${
                                        darkMode ? 'border-gray-600' : 'border-gray-200'
                                      }`}>
                                        <th className="text-left py-2 px-3">BAT ID</th>
                                        <th className="text-left py-2 px-3">Location</th>
                                        <th className="text-left py-2 px-3">Time</th>
                                        <th className="text-left py-2 px-3">Spectrogram</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {pageData.items.map(recording => (
                                        <tr 
                                          key={recording.id}
                                          onClick={() => handleBatCallClick(recording)}
                                          className={`border-b cursor-pointer transition-colors duration-300 ${
                                            darkMode 
                                              ? 'border-gray-600 hover:bg-gray-600' 
                                              : 'border-gray-200 hover:bg-gray-100'
                                          }`}
                                        >
                                          <td className="py-2 px-3 font-mono text-blue-600 dark:text-blue-400">{recording.id}</td>
                                          <td className="py-2 px-3">{recording.location}</td>
                                          <td className="py-2 px-3">{recording.time}</td>
                                          <td className="py-2 px-3 text-blue-600 dark:text-blue-400">{recording.spectrogramImage}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>

                                {/* Pagination */}
                                {pageData.totalPages > 1 && (
                                  <div className="flex items-center justify-between mt-4">
                                    <div className={`text-sm transition-colors duration-300 ${
                                      darkMode ? 'text-gray-300' : 'text-gray-600'
                                    }`}>
                                      Page {pageData.currentPage} of {pageData.totalPages}
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <button
                                        onClick={() => changePage(client.id, Math.max(1, pageData.currentPage - 1))}
                                        disabled={pageData.currentPage === 1}
                                        className={`p-1 rounded transition-colors duration-300 disabled:opacity-50 ${
                                          darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'
                                        }`}
                                      >
                                        <ChevronLeft className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={() => changePage(client.id, Math.min(pageData.totalPages, pageData.currentPage + 1))}
                                        disabled={pageData.currentPage === pageData.totalPages}
                                        className={`p-1 rounded transition-colors duration-300 disabled:opacity-50 ${
                                          darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'
                                        }`}
                                      >
                                        <ChevronRight className="w-4 h-4" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            // Bat Call Details View (Scrollable instead of popup)
            <div className="p-4 lg:p-6">
              {/* Back Button */}
              <div className="flex items-center mb-6">
                <button
                  onClick={() => {
                    setShowBatDetails(false);
                    setSelectedBatCall(null);
                  }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors duration-300 ${
                    darkMode 
                      ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                      : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Servers</span>
                </button>
              </div>

              {/* Bat Call Details Header */}
              <div className="mb-6">
                <h2 className="text-2xl lg:text-3xl font-bold mb-2">Bat Call Details - {selectedBatCall.id}</h2>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Detailed analysis and environmental data for this bat recording
                </p>
              </div>

              {/* 6 Sections Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Section 1: Basic Info */}
                <div className={`p-6 rounded-lg border transition-colors duration-300 ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Basic Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Species:</span>
                      <span className="text-right">{selectedBatCall.species}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Scientific Name:</span>
                      <span className="text-right italic">{selectedBatCall.species}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">BAT ID:</span>
                      <span className="text-right font-mono text-blue-600 dark:text-blue-400">{selectedBatCall.id}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Location:</span>
                      <span className="text-right">{selectedBatCall.location}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Date & Time:</span>
                      <span className="text-right">{selectedBatCall.time}</span>
                    </div>
                  </div>
                </div>

                {/* Section 2: Species Photo */}
                <div className={`p-6 rounded-lg border transition-colors duration-300 ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Species Photo</h3>
                  <div className={`h-40 rounded-lg flex flex-col items-center justify-center transition-colors duration-300 ${
                    darkMode ? 'bg-gray-700' : 'bg-gray-100'
                  }`}>
                    <span className="text-6xl mb-2">🦇</span>
                    <p className="text-sm text-center">Raspberry Pi Camera</p>
                    <p className="text-xs text-center mt-1 opacity-75">High-resolution capture</p>
                  </div>
                </div>

                {/* Section 3: Sound Files */}
                <div className={`p-6 rounded-lg border transition-colors duration-300 ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Audio Recordings</h3>
                  <div className="space-y-3">
                    {selectedBatCall.soundTracks.map((track, index) => (
                      <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-300 ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-50'
                      }`}>
                        <button className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300">
                          <Play className="w-5 h-5" />
                        </button>
                        <span className="text-sm font-mono flex-1">{track}</span>
                        <Volume2 className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500">2.3s</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-center">
                    <button className={`px-4 py-2 rounded-lg border transition-colors duration-300 ${
                      darkMode 
                        ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                        : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                    }`}>
                      Download All Audio
                    </button>
                  </div>
                </div>

                {/* Section 4: Spectrogram */}
                <div className={`p-6 rounded-lg border transition-colors duration-300 ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Spectrogram Analysis</h3>
                  <div className={`h-40 rounded-lg flex flex-col items-center justify-center transition-colors duration-300 ${
                    darkMode ? 'bg-gray-700' : 'bg-gray-100'
                  }`}>
                    <div className="text-center">
                      <div className="text-4xl mb-2">📊</div>
                      <div className="text-sm font-mono">{selectedBatCall.spectrogramImage}</div>
                      <div className="text-xs mt-2 opacity-75">Frequency Analysis</div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                    <div>
                      <div className="font-medium text-blue-600 dark:text-blue-400">42kHz</div>
                      <div className="opacity-75">Peak Freq</div>
                    </div>
                    <div>
                      <div className="font-medium text-purple-600 dark:text-purple-400">12ms</div>
                      <div className="opacity-75">Duration</div>
                    </div>
                    <div>
                      <div className="font-medium text-orange-600 dark:text-orange-400">85%</div>
                      <div className="opacity-75">Confidence</div>
                    </div>
                  </div>
                </div>

                {/* Section 5: GUANO Metadata */}
                <div className={`p-6 rounded-lg border transition-colors duration-300 ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">GUANO Metadata</h3>
                  <div className="space-y-2 text-sm font-mono">
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-gray-500">GUANO|Version:</span>
                      <span className="col-span-2">1.0</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-gray-500">Species:</span>
                      <span className="col-span-2">{selectedBatCall.species}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-gray-500">Location:</span>
                      <span className="col-span-2">{selectedBatCall.location}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-gray-500">Timestamp:</span>
                      <span className="col-span-2">{selectedBatCall.time}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-gray-500">Filter:</span>
                      <span className="col-span-2">High-pass 10kHz</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-gray-500">Sample Rate:</span>
                      <span className="col-span-2">384kHz</span>
                    </div>
                  </div>
                </div>

                {/* Section 6: Environmental Data */}
                <div className={`p-6 rounded-lg border transition-colors duration-300 ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Environmental Conditions</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Temperature:</span>
                        <span className="font-medium">{selectedBatCall.environmentalData.temperature}°C</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Humidity:</span>
                        <span className="font-medium">{selectedBatCall.environmentalData.humidity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Wind Speed:</span>
                        <span className="font-medium">{selectedBatCall.environmentalData.windSpeed} km/h</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Pressure:</span>
                        <span className="font-medium">{selectedBatCall.environmentalData.pressure} hPa</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Light Level:</span>
                        <span className="font-medium">{selectedBatCall.environmentalData.lightLevel} lux</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Moon Phase:</span>
                        <span className="font-medium">🌓 Waxing</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Analysis Summary */}
              <div className={`p-6 rounded-lg border transition-colors duration-300 mb-6 ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Analysis Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">85%</div>
                    <div className="text-sm text-gray-500">Species Identification Confidence</div>
                    <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div className="h-full bg-blue-600" style={{width: '85%'}}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">42kHz</div>
                    <div className="text-sm text-gray-500">Peak Frequency Detected</div>
                    <div className="text-xs text-gray-400">Typical range: 35-50kHz</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">12ms</div>
                    <div className="text-sm text-gray-500">Average Call Duration</div>
                    <div className="text-xs text-gray-400">Within species norm</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end space-y-3 sm:space-y-0 sm:space-x-3">
                <button className={`w-full sm:w-auto px-6 py-2 rounded-lg border transition-colors duration-300 ${
                  darkMode 
                    ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                    : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                }`}>
                  Export Data
                </button>
                <button className="w-full sm:w-auto px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-300">
                  Generate Report
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default BatMonitoringSystem;
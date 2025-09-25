
function App() {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-700 text-white flex flex-col p-6 shadow-lg">
        <div className="mb-8 flex items-center gap-2">
          <span className="text-2xl font-bold tracking-wide">Satark</span>
        </div>
        <nav className="flex-1">
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-blue-300 font-medium">Dashboard</a></li>
            <li><a href="#" className="hover:text-blue-300 font-medium">Scan Email</a></li>
            <li><a href="#" className="hover:text-blue-300 font-medium">Reports</a></li>
            <li><a href="#" className="hover:text-blue-300 font-medium">Incidents</a></li>
            <li><a href="#" className="hover:text-blue-300 font-medium">Chatbot</a></li>
          </ul>
        </nav>
        <div className="mt-8">
          <button className="w-full py-2 bg-blue-800 rounded-lg hover:bg-blue-600 transition">Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-white shadow flex items-center px-8 justify-between">
          <h1 className="text-xl font-semibold text-gray-800">Dashboard Overview</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Welcome, User</span>
            <img src="https://ui-avatars.com/api/?name=User" alt="avatar" className="w-10 h-10 rounded-full border" />
          </div>
        </header>

        {/* Dashboard Cards */}
        <main className="flex-1 p-8 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
              <span className="text-sm text-gray-500 mb-2">Emails Scanned</span>
              <span className="text-2xl font-bold text-blue-800">1,245</span>
            </div>
            <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
              <span className="text-sm text-gray-500 mb-2">Phishing Detected</span>
              <span className="text-2xl font-bold text-red-600">37</span>
            </div>
            <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
              <span className="text-sm text-gray-500 mb-2">Incidents</span>
              <span className="text-2xl font-bold text-yellow-500">5</span>
            </div>
            <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
              <span className="text-sm text-gray-500 mb-2">Reports Generated</span>
              <span className="text-2xl font-bold text-green-600">112</span>
            </div>
          </div>
          {/* Placeholder for more content */}
          <div className="bg-white rounded-xl shadow p-8 mt-4 min-h-[300px] flex items-center justify-center text-gray-400">
            <span>More dashboard features coming soon...</span>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

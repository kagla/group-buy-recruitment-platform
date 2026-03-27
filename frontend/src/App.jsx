import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import GroupBuyList from './components/GroupBuyList';
import GroupBuyDetail from './components/GroupBuyDetail';
import CreateGroupBuy from './components/CreateGroupBuy';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-indigo-600 transition-colors">
              공동구매 모집 플랫폼
            </Link>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<GroupBuyList />} />
            <Route path="/create" element={<CreateGroupBuy />} />
            <Route path="/group-buy/:id" element={<GroupBuyDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App

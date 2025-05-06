import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Layout from './layouts/Layout';
import AIRatingPage from './pages/AIRatingPage';
import StaticSnapshotPage from './pages/StaticSnapshotPage';
import TrendPage from './pages/TrendPage';

function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<StaticSnapshotPage />} />
            <Route path="/ai-rating" element={<AIRatingPage />} />
            <Route path="/trends" element={<TrendPage />} />
          </Route>
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
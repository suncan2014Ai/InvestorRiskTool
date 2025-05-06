import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import AIRatingPage from './pages/AIRatingPage';
import StaticSnapshotPage from './pages/StaticSnapshotPage';
import TrendPage from './pages/TrendPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<StaticSnapshotPage />} />
          <Route path="/ai-rating" element={<AIRatingPage />} />
          <Route path="/trends" element={<TrendPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
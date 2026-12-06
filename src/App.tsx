import { Route, Routes } from 'react-router-dom';
import { DetailPage } from './pages/DetailPage';
import { SearchPage } from './pages/SearchPage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/repos/:owner/:repo" element={<DetailPage />} />
      <Route path="*" element={<SearchPage />} />
    </Routes>
  );
}

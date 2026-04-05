import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AdsListPage from './pages/AdsListPage';
import AdViewPage from './pages/AdViewPage';
import AdEditPage from './pages/AdEditPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/ads" replace />} />
        <Route path="/ads" element={<AdsListPage />} />
        <Route path="/ads/:id" element={<AdViewPage />} />
        <Route path="/ads/:id/edit" element={<AdEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

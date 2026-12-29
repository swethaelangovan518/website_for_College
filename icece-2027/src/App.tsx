import React, { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { PageLoader } from './components/PageLoader';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);

  const handleComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PageLoader onComplete={handleComplete} />
        <Routes>
          <Route path="/" element={<HomePage ready={loaderDone} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

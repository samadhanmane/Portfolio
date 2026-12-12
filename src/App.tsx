import React, { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StudioThemeProvider } from './components/StudioThemeProvider';
import { StudioCursor } from './components/StudioCursor';
import StudioHome from './pages/StudioHome';

const StudioProjectDetail = lazy(() => import('./components/StudioProjectDetail'));
const StudioNotFound = lazy(() => import('./pages/StudioNotFound'));

const RouteLoader: React.FC = () => (
  <div className="min-h-screen bg-plaster text-ink-muted flex items-center justify-center font-mono text-xs">
    Loading study…
  </div>
);

export const App = () => (
  <StudioThemeProvider>
    <MotionConfig reducedMotion="user">
      <StudioCursor />
      <BrowserRouter>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<StudioHome />} />
            <Route path="/projects/:projectId" element={<StudioProjectDetail />} />
            <Route path="*" element={<StudioNotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  </StudioThemeProvider>
);

export default App;

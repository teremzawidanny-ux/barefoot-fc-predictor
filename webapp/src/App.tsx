import { useEffect } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { ArchiveBanner } from '@/components/layout/ArchiveBanner';
import { GroupLayout } from '@/components/group/Chrome';
import { BarefootFcPage, CoachingPage, DivisionPage, GlobalPage, GroupHomePage } from './pages/group/GroupPages';
import { ColombiaPage } from './pages/group/ColombiaPage';
import { ProgramPage } from './pages/group/ProgramPage';
import { ShortlistPage } from './pages/group/ShortlistPage';
import Home from './pages/Home';
import Join from './pages/Join';
import Login from './pages/Login';
import Predictions from './pages/Predictions';
import PredictionForm from './pages/PredictionForm';
import Leaderboard from './pages/Leaderboard';
import Rules from './pages/Rules';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';
import { verifySession } from './lib/storage';

const queryClient = new QueryClient();

function PredictorLayout() {
  const location = useLocation();
  const isAdmin = location.pathname === '/admin';

  useEffect(() => {
    document.title = 'Archived World Cup Predictor · Barefoot FC';
  }, []);

  return (
    <>
      <ArchiveBanner />
      {isAdmin ? null : <Navbar />}
      <Outlet />
    </>
  );
}

const App = () => {
  useEffect(() => {
    verifySession();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<GroupLayout />}>
              <Route path="/" element={<GroupHomePage />} />
              <Route path="/performance" element={<DivisionPage division="Performance" />} />
              <Route path="/development" element={<DivisionPage division="Development" />} />
              <Route path="/global" element={<GlobalPage />} />
              <Route path="/global/colombia-2028" element={<ColombiaPage />} />
              <Route path="/coaching" element={<CoachingPage />} />
              <Route path="/barefoot-fc" element={<BarefootFcPage />} />
              <Route path="/programs/:slug" element={<ProgramPage />} />
              <Route path="/shortlist" element={<ShortlistPage />} />
            </Route>
            <Route element={<PredictorLayout />}>
              <Route path="/archive/predictor" element={<Home />} />
              <Route path="/join" element={<Join />} />
              <Route path="/login" element={<Login />} />
              <Route path="/predictions" element={<Predictions />} />
              <Route path="/predictions/:matchId" element={<PredictionForm />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/rules" element={<Rules />} />
              <Route path="/admin" element={<Admin />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

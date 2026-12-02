import { lazy, Suspense } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GroupLayout } from '@/components/group/Chrome';
import { BarefootFcPage, CoachingPage, DivisionPage, GlobalPage, GroupHomePage } from './pages/group/GroupPages';
import { ColombiaPage } from './pages/group/ColombiaPage';
import { ProgramPage } from './pages/group/ProgramPage';
import { ShortlistPage } from './pages/group/ShortlistPage';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();
const PredictorLayout = lazy(() => import('./archive/PredictorLayout'));
const Home = lazy(() => import('./pages/Home'));
const Join = lazy(() => import('./pages/Join'));
const Login = lazy(() => import('./pages/Login'));
const Predictions = lazy(() => import('./pages/Predictions'));
const PredictionForm = lazy(() => import('./pages/PredictionForm'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const Rules = lazy(() => import('./pages/Rules'));
const Admin = lazy(() => import('./pages/Admin'));
const ApparelPage = lazy(() => import('./pages/group/ApparelPage'));

const App = () => {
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
              <Route path="/apparel" element={(
                <Suspense fallback={<p className="route-status" role="status">Loading apparel…</p>}>
                  <ApparelPage />
                </Suspense>
              )} />
              <Route path="/barefoot-fc" element={<BarefootFcPage />} />
              <Route path="/programs/:slug" element={<ProgramPage />} />
              <Route path="/shortlist" element={<ShortlistPage />} />
            </Route>
            <Route element={(
              <Suspense fallback={<p className="route-status" role="status">Loading the predictor archive…</p>}>
                <PredictorLayout />
              </Suspense>
            )}>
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

import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArchiveBanner } from '@/components/layout/ArchiveBanner';
import { Navbar } from '@/components/layout/Navbar';
import { verifySession } from '@/lib/storage';

const queryClient = new QueryClient();

export default function PredictorLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = 'Archived World Cup Predictor · Barefoot FC';
    void verifySession();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ArchiveBanner />
        {pathname === '/admin' ? null : <Navbar />}
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

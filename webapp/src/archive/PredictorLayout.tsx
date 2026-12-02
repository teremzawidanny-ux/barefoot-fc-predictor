import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArchiveBanner } from '@/components/layout/ArchiveBanner';
import { Navbar } from '@/components/layout/Navbar';
import { verifySession } from '@/lib/storage';

export default function PredictorLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = 'Archived World Cup Predictor · Barefoot FC';
    void verifySession();
  }, []);

  return (
    <>
      <ArchiveBanner />
      {pathname === '/admin' ? null : <Navbar />}
      <Outlet />
    </>
  );
}

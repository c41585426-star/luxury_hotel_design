import React, { useCallback, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AuthModal } from '../common/AuthModal';
import { BookingModal, BookingModalContext } from '../common/BookingModal';
import { Icon } from '../common/Icon';
import { BottomNav } from './BottomNav';
import { Header } from './Header';
import { NavigationDrawer } from './NavigationDrawer';

export interface LayoutOutletContext {
  openBookingModal: (ctx: BookingModalContext) => void;
  openAuthModal: () => void;
  showToast: (message: string) => void;
}

export const AppShell: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<BookingModalContext | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const location = useLocation();

  const isOverview = location.pathname === '/overview';

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3200);
  }, []);

  const openBookingModal = useCallback((ctx: BookingModalContext) => {
    setModalContext(ctx);
  }, []);

  const openAuthModal = useCallback(() => {
    setAuthModalOpen(true);
  }, []);

  const handleHeaderBookNow = () => {
    openBookingModal({
      title: 'Reserve Your Royal Stay',
      subtitle: 'The Haveli Grand Heritage • Lake Pichola, Udaipur',
    });
  };

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased flex flex-col min-h-screen w-full">
      <Header
        onOpenMenu={() => setDrawerOpen(true)}
        onBookNow={handleHeaderBookNow}
        onOpenAuth={openAuthModal}
        subtitle={isOverview ? 'Udaipur • Palace Overview' : 'Grand Heritage • Udaipur'}
      />

      <NavigationDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onBookNow={handleHeaderBookNow}
        onOpenAuth={openAuthModal}
      />

      <main className="flex-1 flex flex-col relative w-full pt-20 pb-24 md:pb-12 bg-surface">
        <Outlet
          context={{ openBookingModal, openAuthModal, showToast } satisfies LayoutOutletContext}
        />
      </main>

      <BottomNav />

      <BookingModal
        context={modalContext}
        onClose={() => setModalContext(null)}
        onSuccess={(msg) => showToast(msg)}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(msg) => showToast(msg)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[80] bg-inverse-surface text-inverse-on-surface px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap"
        >
          <Icon name="check_circle" className="text-secondary-fixed text-[18px]" />
          <span className="font-label-md text-label-md">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

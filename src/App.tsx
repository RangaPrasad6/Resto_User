import React from 'react';
import { useApp } from './context/AppContext';
import { TopToolbar } from './components/layout/TopToolbar';
import { IPhoneFrame } from './components/layout/IPhoneFrame';
import { BottomNav } from './components/layout/BottomNav';
import { HomePage } from './pages/HomePage';
import { SavedPage } from './pages/SavedPage';
import { CartPage } from './pages/CartPage';
import { OffersPage } from './pages/OffersPage';
import { ProfilePage } from './pages/ProfilePage';
import { DishDetailModal } from './components/modals/DishDetailModal';
import { AddressModal } from './components/modals/AddressModal';
import { NotificationsModal } from './components/modals/NotificationsModal';
import { LiveTrackingModal } from './components/modals/LiveTrackingModal';
import { TableBookingModal } from './components/modals/TableBookingModal';
import { BookingTicketModal } from './components/modals/BookingTicketModal';
import { PayBillModal } from './components/modals/PayBillModal';
import { DineoutDetailModal } from './components/modals/DineoutDetailModal';
import { Toast } from './components/common/Toast';
import { Confetti } from './components/common/Confetti';

export const App: React.FC = () => {
  const { currentTab } = useApp();

  const renderActivePage = () => {
    switch (currentTab) {
      case 'home':
        return <HomePage />;
      case 'saved':
        return <SavedPage />;
      case 'cart':
        return <CartPage />;
      case 'offers':
        return <OffersPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-zinc-950 text-gray-900 dark:text-zinc-100 min-h-screen antialiased flex flex-col items-center justify-start font-sans selection:bg-emerald-500 selection:text-white py-0 sm:py-6 overflow-x-hidden">
      {/* Top Toolbar with device mode, theme and sound switches */}
      <TopToolbar />

      {/* Main Container / iPhone Mockup */}
      <IPhoneFrame>
        <div id="main-scroll-view" className="flex-1 overflow-y-auto smooth-scroll relative pb-16">
          {renderActivePage()}
        </div>
        <BottomNav />
      </IPhoneFrame>

      {/* Global Modals & Overlays */}
      <DishDetailModal />
      <AddressModal />
      <NotificationsModal />
      <LiveTrackingModal />
      <TableBookingModal />
      <BookingTicketModal />
      <PayBillModal />
      <DineoutDetailModal />
      <Toast />
      <Confetti />
    </div>
  );
};

export default App;

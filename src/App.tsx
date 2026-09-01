import React, { useState } from 'react';
import { useApp, AppProvider } from './context/AppContext';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { DemoBar } from './components/demo/DemoBar';
import { LanguageSelect } from './components/auth/LanguageSelect';
import { PhoneOtpLogin } from './components/auth/PhoneOtpLogin';
import { LandingPage } from './components/landing/LandingPage';
import { NewOrderModal } from './components/seller/NewOrderModal';
import { SellerDashboard } from './components/seller/SellerDashboard';
import { SellerProducts } from './components/seller/SellerProducts';
import { SellerBulkRequests } from './components/seller/SellerBulkRequests';
import { SellerEarnings } from './components/seller/SellerEarnings';
import { GroceryDashboard } from './components/buyer/grocery/GroceryDashboard';
import { OrderTrackingView } from './components/buyer/grocery/OrderTrackingView';
import { BulkDashboard } from './components/buyer/bulk/BulkDashboard';
import { ProfileView } from './components/common/ProfileView';

const MainContent: React.FC = () => {
  const {
    isOnboarded,
    currentUser,
    activeTab,
    incomingSellerOrder,
    sellerAcceptOrder,
    sellerRejectOrder
  } = useApp();

  const [showLoginFlow, setShowLoginFlow] = useState(false);

  // 1. First-time language onboarding screen
  if (!isOnboarded) {
    return <LanguageSelect onComplete={() => setShowLoginFlow(true)} />;
  }

  // 2. Not logged in -> Show Landing Page or Login Modal
  if (!currentUser) {
    if (showLoginFlow) {
      return <PhoneOtpLogin onComplete={() => setShowLoginFlow(false)} />;
    }
    return <LandingPage onGetStarted={() => setShowLoginFlow(true)} />;
  }

  // 3. Render content based on User Role and Tab
  const renderTabContent = () => {
    // SELLER FLOW
    if (currentUser.role === 'seller') {
      switch (activeTab) {
        case 'home':
        case 'orders':
          return <SellerDashboard />;
        case 'products':
          return <SellerProducts />;
        case 'earnings':
          return <SellerEarnings />;
        case 'requirements':
          return <SellerBulkRequests />;
        case 'profile':
          return <ProfileView />;
        default:
          return <SellerDashboard />;
      }
    }

    // BULK BUYER FLOW
    if (currentUser.buyerType === 'bulk') {
      switch (activeTab) {
        case 'home':
        case 'requirements':
        case 'responses':
        case 'deals':
          return <BulkDashboard />;
        case 'profile':
          return <ProfileView />;
        default:
          return <BulkDashboard />;
      }
    }

    // GROCERY BUYER FLOW
    switch (activeTab) {
      case 'home':
      case 'products':
      case 'cart':
        return <GroceryDashboard />;
      case 'orders':
        return <OrderTrackingView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <GroceryDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAF8] text-[#1A2E1A] flex flex-col justify-between selection:bg-emerald-600 selection:text-white">
      {/* Top SIH evaluation controller */}
      <DemoBar />

      {/* Global Application Header */}
      <Header />

      {/* Main Tab View */}
      <main className="flex-1 w-full max-w-5xl mx-auto">
        {renderTabContent()}
      </main>

      {/* Role-Specific Bottom Navigation Bar */}
      <BottomNav />

      {/* Rapido-Style Incoming Order Broadcast Popup for Seller */}
      {incomingSellerOrder && currentUser.role === 'seller' && (
        <NewOrderModal
          order={incomingSellerOrder}
          onAccept={sellerAcceptOrder}
          onReject={sellerRejectOrder}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

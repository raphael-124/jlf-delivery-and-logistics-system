import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import Onboarding from './components/Onboarding';
import SignUpLogin from './components/SignUpLogin';
import OtpVerification from './components/OtpVerification';
import ResetPassword from './components/ResetPassword';
import HomeScreen from './components/HomeScreen';
import SearchResults from './components/SearchResults';
import StoreDetails from './components/StoreDetails';
import YourCart from './components/YourCart';
import Checkout from './components/Checkout';
import AddressManagement from './components/AddressManagement';
import PaymentMethods from './components/PaymentMethods';
import AddPaymentMethod from './components/AddPaymentMethod';
import PaymentConfirmation from './components/PaymentConfirmation';
import OrderConfirmation from './components/OrderConfirmation';
import LiveTracking from './components/LiveTracking';
import ChatWithDriver from './components/ChatWithDriver';
import CallDriver from './components/CallDriver';
import OrderDetailsReceipt from './components/OrderDetailsReceipt';
import OrderHistory from './components/OrderHistory';
import Notifications from './components/Notifications';
import ProfilePage from './components/ProfilePage';
import Settings from './components/Settings';
import AnimatedBackground from './components/AnimatedBackground';
import ThemeToggle from './components/ThemeToggle';
import BottomNav from './components/BottomNav';
import PageTransition from './components/PageTransition';
import { ToastProvider } from './components/ToastProvider';
import CourierRoleSelection from './components/CourierRoleSelection';
import DriverLogin from './components/DriverLogin';
import DriverSignUp from './components/DriverSignUp';
import DriverDocuments from './components/DriverDocuments';
import DriverPendingApproval from './components/DriverPendingApproval';
import DriverHomeScreen from './components/DriverHomeScreen';
import DriverTripManagement from './components/DriverTripManagement';
import DriverEarnings from './components/DriverEarnings';
import DriverProfile from './components/DriverProfile';
import DriverSettings from './components/DriverSettings';
import BookRide from './components/BookRide';
import BookDelivery from './components/BookDelivery';

// Screens where bottom nav should NOT show
const AUTH_SCREENS = ['splash', 'onboarding', 'auth', 'otp_verification', 'reset_password'];
// Screens where theme toggle should be hidden (full-screen dark branded screens)
const HIDE_TOGGLE_SCREENS = ['payment_confirmation', 'call_driver'];

function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [prevScreen, setPrevScreen]       = useState(null);
  const [userPhone, setUserPhone]         = useState('');
  const [onboardingSlide, setOnboardingSlide] = useState(0);

  // Courier Portal states
  const [courierRole, setCourierRole] = useState(null); // 'rider' | 'driver' | null
  const [activeTrip, setActiveTrip] = useState(null);

  // ── Dark / Light Theme ──────────────────────────────────────
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('jlf-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const html = document.documentElement;
    isDark ? html.classList.add('dark') : html.classList.remove('dark');
    localStorage.setItem('jlf-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleToggleTheme = () => setIsDark((prev) => !prev);
  // ────────────────────────────────────────────────────────────

  // ── Navigation with direction tracking ──────────────────────
  // Treat these groups as "going back" to previous level
  const BACK_TRANSITIONS = {
    auth: ['otp_verification', 'reset_password', 'home', 'onboarding'],
    onboarding: ['auth'],
    home: ['store_details', 'search_results', 'cart', 'checkout', 'order_history',
            'profile', 'notifications', 'settings', 'live_tracking'],
    store_details: ['cart', 'checkout'],
    cart: ['checkout'],
  };

  const getDirection = () => {
    if (!prevScreen) return 'forward';
    for (const [parent, children] of Object.entries(BACK_TRANSITIONS)) {
      if (parent === currentScreen && children.includes(prevScreen)) return 'back';
    }
    return 'forward';
  };
  // ────────────────────────────────────────────────────────────

  // ── Cart State ───────────────────────────────────────────────
  const [cart, setCart] = useState({});
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [selectedPayment, setSelectedPayment] = useState('visa');
  const [selectedStoreId, setSelectedStoreId] = useState('mama_cass');

  const handleUpdateCart = (itemId, itemData) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (!itemData) { delete updated[itemId]; }
      else { updated[itemId] = itemData; }
      return updated;
    });
  };
  const handleClearCart = () => setCart({});
  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);

  const navigate = (screen, param = null) => {
    setPrevScreen(currentScreen);
    setCurrentScreen(screen);
    if (param) {
      if (screen === 'store_details') {
        setSelectedStoreId(param);
      }
    }
  };
  // ────────────────────────────────────────────────────────────

  // ── Splash auto-advance ──────────────────────────────────────
  useEffect(() => {
    if (currentScreen === 'splash') {
      const t = setTimeout(() => { setOnboardingSlide(0); navigate('onboarding'); }, 3000);
      return () => clearTimeout(t);
    }
  }, [currentScreen]);
  // ────────────────────────────────────────────────────────────

  const handleFinishOnboarding = () => navigate('auth');
  const handleSendOtp  = (phone) => { setUserPhone(phone); navigate('otp_verification'); };
  const handleVerifyOtp = () => navigate('reset_password');
  const handleSavePin   = () => navigate('home');
  const handleBackToOnboarding = () => { setOnboardingSlide(2); navigate('onboarding'); };
  const handleBackToAuth = () => navigate('auth');
  const handleBackToOtp  = () => navigate('otp_verification');

  const isAuthScreen  = AUTH_SCREENS.includes(currentScreen) || currentScreen.startsWith('driver_') || currentScreen === 'role_selection';
  const hideToggle    = HIDE_TOGGLE_SCREENS.includes(currentScreen) || currentScreen.startsWith('driver_') || currentScreen === 'role_selection';
  const direction     = getDirection();

  return (
    <ToastProvider>
      <AnimatedBackground isDark={isDark} />

      {/* Theme toggle — hidden on branded full-screen and auth screens */}
      {!hideToggle && (
        <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
      )}

      {/* Bottom nav — hidden on auth/splash/branded screens */}
      {!isAuthScreen && (
        <BottomNav
          currentScreen={currentScreen}
          onNavigate={navigate}
          cartCount={cartCount}
        />
      )}

      {/* ── Screen Router ── */}
      <PageTransition transitionKey={currentScreen} direction={direction}>

        {currentScreen === 'splash' && <SplashScreen />}

        {currentScreen === 'onboarding' && (
          <Onboarding initialSlide={onboardingSlide} onFinish={handleFinishOnboarding} />
        )}

        {currentScreen === 'role_selection' && (
          <CourierRoleSelection
            onSelectRole={(role) => { setCourierRole(role); navigate('driver_login'); }}
            onBack={() => navigate('onboarding')}
          />
        )}

        {currentScreen === 'driver_login' && (
          <DriverLogin
            role={courierRole}
            onLoginSuccess={() => navigate('driver_home')}
            onRegister={() => navigate('driver_signup')}
            onBack={() => navigate('role_selection')}
          />
        )}

        {currentScreen === 'driver_signup' && (
          <DriverSignUp
            role={courierRole}
            onCompleteSignUp={() => navigate('driver_documents')}
            onBack={() => navigate('driver_login')}
          />
        )}

        {currentScreen === 'driver_documents' && (
          <DriverDocuments
            role={courierRole}
            onDocumentsSubmitted={() => navigate('driver_pending')}
            onBack={() => navigate('driver_signup')}
          />
        )}

        {currentScreen === 'driver_pending' && (
          <DriverPendingApproval
            role={courierRole}
            onApproveBypass={() => navigate('driver_home')}
            onBack={() => navigate('driver_documents')}
          />
        )}

        {currentScreen === 'driver_home' && (
          <DriverHomeScreen
            role={courierRole}
            onNavigate={navigate}
            onAcceptOrder={(trip) => {
              setActiveTrip(trip);
              navigate('driver_trip');
            }}
          />
        )}

        {currentScreen === 'driver_trip' && (
          <DriverTripManagement
            role={courierRole}
            trip={activeTrip}
            onTripCompleted={() => {
              navigate('driver_home');
            }}
            onBackToMap={() => navigate('driver_home')}
          />
        )}

        {currentScreen === 'driver_earnings' && (
          <DriverEarnings
            role={courierRole}
            onNavigate={navigate}
          />
        )}

        {currentScreen === 'driver_profile' && (
          <DriverProfile
            role={courierRole}
            onNavigate={navigate}
            onLogout={() => {
              setCourierRole(null);
              navigate('role_selection');
            }}
          />
        )}

        {currentScreen === 'driver_settings' && (
          <DriverSettings
            role={courierRole}
            onBack={() => navigate('driver_profile')}
          />
        )}

        {currentScreen === 'auth' && (
          <SignUpLogin onSendOtp={handleSendOtp} onBack={handleBackToOnboarding} />
        )}

        {currentScreen === 'otp_verification' && (
          <OtpVerification phoneNumber={userPhone} onVerify={handleVerifyOtp} onBack={handleBackToAuth} />
        )}

        {currentScreen === 'reset_password' && (
          <ResetPassword onSave={handleSavePin} onBack={handleBackToOtp} />
        )}

        {currentScreen === 'home' && (
          <HomeScreen onNavigate={navigate} cartCount={cartCount} isDark={isDark} />
        )}

        {currentScreen === 'search_results' && (
          <SearchResults onNavigate={navigate} cartCount={cartCount} isDark={isDark} />
        )}

        {currentScreen === 'store_details' && (
          <StoreDetails storeId={selectedStoreId} onNavigate={navigate} cart={cart} onUpdateCart={handleUpdateCart} />
        )}

        {currentScreen === 'cart' && (
          <YourCart onNavigate={navigate} cart={cart} onUpdateCart={handleUpdateCart} />
        )}

        {currentScreen === 'checkout' && (
          <Checkout
            onNavigate={navigate}
            cart={cart}
            selectedAddress={selectedAddress}
            selectedPayment={selectedPayment}
            isDark={isDark}
          />
        )}

        {currentScreen === 'address_management' && (
          <AddressManagement onNavigate={navigate} onSelectAddress={setSelectedAddress} />
        )}

        {currentScreen === 'payment_methods' && (
          <PaymentMethods onNavigate={navigate} onSelectPayment={setSelectedPayment} />
        )}

        {currentScreen === 'add_payment_method' && (
          <AddPaymentMethod
            onNavigate={navigate}
            onAddCard={(card) => setSelectedPayment(card.id)}
          />
        )}

        {currentScreen === 'payment_confirmation' && (
          <PaymentConfirmation onComplete={() => navigate('order_confirmation')} />
        )}

        {currentScreen === 'order_confirmation' && (
          <OrderConfirmation onNavigate={navigate} />
        )}

        {currentScreen === 'live_tracking' && (
          <LiveTracking onNavigate={navigate} isDark={isDark} />
        )}

        {currentScreen === 'chat_with_driver' && (
          <ChatWithDriver onNavigate={navigate} />
        )}

        {currentScreen === 'call_driver' && (
          <CallDriver onNavigate={navigate} />
        )}

        {currentScreen === 'receipt' && (
          <OrderDetailsReceipt onNavigate={navigate} cart={cart} onClearCart={handleClearCart} />
        )}

        {currentScreen === 'order_history' && (
          <OrderHistory onNavigate={navigate} cartCount={cartCount} />
        )}

        {currentScreen === 'notifications' && (
          <Notifications onNavigate={navigate} />
        )}

        {currentScreen === 'profile' && (
          <ProfilePage onNavigate={navigate} cartCount={cartCount} />
        )}

        {currentScreen === 'book_ride' && (
          <BookRide onNavigate={navigate} />
        )}

        {currentScreen === 'book_delivery' && (
          <BookDelivery onNavigate={navigate} />
        )}

        {currentScreen === 'settings' && (
          <Settings onNavigate={navigate} />
        )}

      </PageTransition>
    </ToastProvider>
  );
}

export default App;

import { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { SignInScreen } from './components/SignInScreen';
import { StatusSelector } from './components/StatusSelector';
import { ProfileCreation } from './components/ProfileCreation';
import { DiscoverFeed } from './components/DiscoverFeed';
import { ProfileSpace } from './components/ProfileSpace';
import { ZeroDateSetup } from './components/ZeroDateSetup';
import { ZeroDateSession } from './components/ZeroDateSession';
import { PaymentModal } from './components/PaymentModal';
import { VibeScreen } from './components/VibeScreen';
import { SharedSpace } from './components/SharedSpace';
import { SettingsScreen } from './components/SettingsScreen';
import { BottomNavigation } from './components/BottomNavigation';
import { EmptySharedSpace } from './components/EmptySharedSpace';
import { PersonalSpace } from './components/PersonalSpace';
import { PartnerConnect } from './components/PartnerConnect';

export type Screen =
  | 'splash'
  | 'signin'
  | 'status'
  | 'profile-creation'
  | 'partner-connect'
  | 'discover'
  | 'profile-space'
  | 'zero-date-setup'
  | 'zero-date-session'
  | 'vibe'
  | 'shared-space'
  | 'settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [showPayment, setShowPayment] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'discover' | 'shared' | 'personal'>('discover');
  const [hasVibed, setHasVibed] = useState(false);
  const [userStatus, setUserStatus] = useState<'single' | 'taken'>('single');

  // User's own profile data
  const [userProfile, setUserProfile] = useState({
    name: 'Alex',
    age: 27,
    city: 'Mumbai',
    status: 'single' as 'single' | 'taken',
    tags: ['Books', 'Coffee', 'Travel'],
    bio: 'Coffee enthusiast and bookworm looking for genuine connections',
  });

  const navigateTo = (screen: Screen, data?: any) => {
    if (data) setSelectedProfile(data);
    setCurrentScreen(screen);
  };

  const handleStatusSelection = (status: 'single' | 'taken') => {
    setUserStatus(status);
    setUserProfile({ ...userProfile, status });

    // If taken, go to partner connect screen, otherwise to profile creation
    if (status === 'taken') {
      navigateTo('partner-connect');
    } else {
      navigateTo('profile-creation');
    }
  };

  const handlePartnerConnect = () => {
    setHasVibed(true);
    setCurrentScreen('discover');
    setActiveTab('shared');
  };

  const handleTabChange = (tab: 'discover' | 'shared' | 'personal') => {
    setActiveTab(tab);
  };

  const handleVibeComplete = () => {
    setHasVibed(true);
    setCurrentScreen('discover');
    setActiveTab('shared');
  };

  // Check if we should show bottom navigation
  const showBottomNav = currentScreen === 'discover' &&
    ['splash', 'signin', 'status', 'profile-creation', 'partner-connect', 'settings'].indexOf(currentScreen) === -1;

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex items-center justify-center p-4 font-sans">
      {/* Mobile Frame */}
      <div className="w-full max-w-[390px] h-[844px] bg-background rounded-[40px] shadow-2xl border-[8px] border-white overflow-hidden relative flex flex-col">
        <div className="flex-1 overflow-hidden relative z-0">
          {currentScreen === 'splash' && <SplashScreen onNext={() => navigateTo('signin')} />}
          {currentScreen === 'signin' && <SignInScreen onNext={() => navigateTo('status')} />}
          {currentScreen === 'status' && <StatusSelector onNext={handleStatusSelection} />}
          {currentScreen === 'profile-creation' && <ProfileCreation onNext={() => navigateTo('discover')} />}
          {currentScreen === 'partner-connect' && <PartnerConnect onConnect={handlePartnerConnect} />}

          {/* Main App with Bottom Navigation */}
          {currentScreen === 'discover' && (
            <>
              {activeTab === 'discover' && (
                <DiscoverFeed
                  onViewSpace={(profile) => navigateTo('profile-space', profile)}
                  onZeroDate={(profile) => navigateTo('zero-date-setup', profile)}
                  onSettings={() => navigateTo('settings')}
                />
              )}
              {activeTab === 'shared' && (
                hasVibed ? (
                  <SharedSpace onBack={() => setActiveTab('discover')} />
                ) : (
                  <EmptySharedSpace onNavigateToDiscover={() => setActiveTab('discover')} />
                )
              )}
              {activeTab === 'personal' && (
                <PersonalSpace
                  userProfile={userProfile}
                  onUpdateProfile={setUserProfile}
                />
              )}
            </>
          )}

          {currentScreen === 'profile-space' && (
            <ProfileSpace
              profile={selectedProfile}
              onBack={() => navigateTo('discover')}
              onZeroDate={() => navigateTo('zero-date-setup', selectedProfile)}
            />
          )}
          {currentScreen === 'zero-date-setup' && (
            <ZeroDateSetup
              profile={selectedProfile}
              onStart={() => navigateTo('zero-date-session')}
              onBack={() => navigateTo('profile-space', selectedProfile)}
            />
          )}
          {currentScreen === 'zero-date-session' && (
            <ZeroDateSession
              profile={selectedProfile}
              onPayment={() => setShowPayment(true)}
              onEnd={() => navigateTo('vibe')}
              onBack={() => navigateTo('discover')}
            />
          )}
          {currentScreen === 'vibe' && (
            <VibeScreen onNext={handleVibeComplete} />
          )}
          {currentScreen === 'shared-space' && (
            <SharedSpace onBack={() => navigateTo('discover')} />
          )}
          {currentScreen === 'settings' && (
            <SettingsScreen onBack={() => navigateTo('discover')} />
          )}
        </div>

        {/* Bottom Navigation - Only show on main discover screen */}
        {showBottomNav && (
          <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        )}

        {/* Payment Modal Overlay */}
        {showPayment && (
          <PaymentModal onClose={() => setShowPayment(false)} />
        )}
      </div>
    </div>
  );
}
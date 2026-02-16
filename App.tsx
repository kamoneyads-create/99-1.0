
import React, { useState, useEffect, useRef } from 'react';
import Splash from './components/Splash';
import MainDashboard from './components/MainDashboard';
import ProfilePage from './components/ProfilePage';
import PublicProfile from './components/PublicProfile';
import VehiclePage from './components/VehiclePage';
import EditProfilePage from './components/EditProfilePage';
import FacialRecognitionPage from './components/FacialRecognitionPage';
import FacialScanPage from './components/FacialScanPage';
import PreferencesPage from './components/PreferencesPage';
import StatusTestPage from './components/StatusTestPage';
import CampaignsPage from './components/CampaignsPage';

export type CategoryType = 'POP' | 'MOTO' | 'PLUS' | 'BLACK' | 'BICICLETA';

export interface UserProfile {
  name: string;
  photo: string;
  city: string;
  vehiclePlate: string;
  vehicleDesc: string;
  category: CategoryType;
  rideType: CategoryType;
}

const STORAGE_KEY = '99_driver_profile_v2_stable';

const DEFAULT_PROFILE: UserProfile = {
  name: "Motorista Parceiro",
  photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop",
  city: "São Paulo | Brazil",
  vehiclePlate: "ABC-1234",
  vehicleDesc: "Toyota Corolla - Prata",
  category: 'POP',
  rideType: 'POP'
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'profile' | 'public_profile' | 'vehicle' | 'edit' | 'facial_intro' | 'facial_scan' | 'preferences' | 'status_test' | 'campaigns'>('dashboard');
  const [isSearching, setIsSearching] = useState(false);
  
  // Inicialização robusta: Tenta carregar e mescla com os padrões para garantir integridade
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // "Defensive coding": Mesclamos com o DEFAULT para garantir que novos campos adicionados no futuro existam
        return { ...DEFAULT_PROFILE, ...parsed };
      }
    } catch (e) {
      console.error("Erro crítico ao carregar perfil do armazenamento:", e);
    }
    return DEFAULT_PROFILE;
  });

  // Efeito de Persistência Sólida: Sempre que o estado 'profile' mudar, ele é salvo imediatamente.
  // Isso garante que qualquer alteração seja persistida sem depender de chamadas manuais espalhadas.
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      console.log("Perfil persistido com sucesso.");
    } catch (e) {
      console.error("Falha ao persistir perfil no localStorage:", e);
    }
  }, [profile]);

  useEffect(() => {
    // Splash screen com delay de 5 segundos conforme solicitado originalmente
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleConnect = () => {
    setCurrentPage('facial_intro');
  };

  const startSearching = () => {
    setIsSearching(true);
    setCurrentPage('dashboard');
  };

  const saveProfile = (newProfile: UserProfile) => {
    // Apenas atualizamos o estado. O useEffect acima cuidará da persistência no disco.
    setProfile(newProfile);
    setCurrentPage('dashboard');
  };

  if (showSplash) {
    return <Splash />;
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-white flex flex-col relative">
      <div className="absolute inset-0 z-0">
        <MainDashboard 
          profile={profile}
          isSearching={isSearching}
          onOpenProfile={() => setCurrentPage('profile')}
          onOpenVehicle={() => setCurrentPage('vehicle')}
          onOpenEdit={() => setCurrentPage('edit')}
          onConnect={handleConnect}
          onOpenPreferences={() => setCurrentPage('preferences')}
          onOpenCampaigns={() => setCurrentPage('campaigns')}
        />
      </div>

      {currentPage === 'profile' && (
        <div className="absolute inset-0 z-50">
          <ProfilePage 
            profile={profile}
            onClose={() => setCurrentPage('dashboard')}
            onOpenPublicProfile={() => setCurrentPage('public_profile')}
          />
        </div>
      )}

      {currentPage === 'public_profile' && (
        <div className="absolute inset-0 z-[60]">
          <PublicProfile 
            profile={profile}
            onClose={() => setCurrentPage('profile')}
          />
        </div>
      )}

      {currentPage === 'vehicle' && (
        <div className="absolute inset-0 z-50">
          <VehiclePage 
            profile={profile}
            onClose={() => setCurrentPage('dashboard')}
          />
        </div>
      )}

      {currentPage === 'edit' && (
        <div className="absolute inset-0 z-50">
          <EditProfilePage 
            profile={profile}
            onSave={saveProfile}
            onClose={() => setCurrentPage('dashboard')}
          />
        </div>
      )}

      {currentPage === 'facial_intro' && (
        <div className="absolute inset-0 z-50">
          <FacialRecognitionPage 
            onClose={() => setCurrentPage('dashboard')}
            onVerify={() => setCurrentPage('facial_scan')}
          />
        </div>
      )}

      {currentPage === 'facial_scan' && (
        <div className="absolute inset-0 z-50">
          <FacialScanPage 
            profilePhoto={profile.photo}
            onClose={() => setCurrentPage('facial_intro')}
            onComplete={startSearching}
          />
        </div>
      )}

      {currentPage === 'preferences' && (
        <div className="absolute inset-0 z-50">
          <PreferencesPage 
            onClose={() => setCurrentPage('dashboard')}
            onDisconnect={() => {
              setIsSearching(false);
              setCurrentPage('dashboard');
            }}
            onOpenStatusTest={() => setCurrentPage('status_test')}
          />
        </div>
      )}

      {currentPage === 'status_test' && (
        <div className="absolute inset-0 z-50">
          <StatusTestPage 
            onClose={() => setCurrentPage('preferences')}
          />
        </div>
      )}

      {currentPage === 'campaigns' && (
        <div className="absolute inset-0 z-50">
          <CampaignsPage 
            onClose={() => setCurrentPage('dashboard')}
          />
        </div>
      )}
    </div>
  );
};

export default App;

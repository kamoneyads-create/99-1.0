
import React from 'react';
import { UserProfile } from '../App';

interface PublicProfileProps {
  profile: UserProfile;
  onClose: () => void;
}

const PublicProfile: React.FC<PublicProfileProps> = ({ profile, onClose }) => {
  return (
    <div className="h-full w-full bg-[#F3F4F6] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="flex items-center px-4 py-3 bg-white border-b border-gray-100">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-black text-gray-900 ml-3">Perfil público</h1>
      </header>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="bg-white rounded-[28px] overflow-hidden shadow-sm pb-10">
          {/* Grey label bar */}
          <div className="bg-[#F7F8FA] py-3 text-center">
            <p className="text-gray-900 font-bold text-base">Isto é o que os passageiros verão</p>
          </div>

          <div className="p-6">
            {/* Profile Header Card */}
            <div className="flex items-center space-x-5 mb-10">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-50 shadow-sm">
                <img 
                  src={profile.photo} 
                  alt={profile.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <h2 className="text-3xl font-black text-gray-900 mb-0.5 leading-none">{profile.name}</h2>
                <p className="text-gray-700 font-medium text-sm leading-tight">
                  De <span className="font-bold">{profile.city}</span>
                </p>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-start justify-between mb-10 px-1">
              <div className="flex flex-col items-center flex-1">
                <div className="flex items-center space-x-1 mb-1">
                  <span className="text-2xl font-black text-gray-900">5.00</span>
                  <svg className="w-5 h-5 text-gray-900 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.48-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span className="text-gray-400 font-bold text-base">Nota</span>
              </div>
              
              <div className="flex flex-col items-center flex-1 border-x border-gray-100">
                <span className="text-2xl font-black text-gray-900 mb-1">0</span>
                <span className="text-gray-400 font-bold text-base">Corridas</span>
              </div>

              <div className="flex flex-col items-center flex-1">
                <span className="text-2xl font-black text-gray-900 mb-1">0</span>
                <span className="text-gray-400 font-bold text-base">Anos</span>
              </div>
            </div>

            {/* Verificações Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-gray-900">Verificações</h3>
                <button className="text-gray-400 font-bold flex items-center text-base">
                  Mais <span className="ml-1 text-xs">›</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <VerificationChip label="Verificação de Antecedentes" />
                <VerificationChip label="CNH verificada" />
                <VerificationChip label="CRLV verificado" />
                <VerificationChip label="Foto com a CNH" />
                <VerificationChip label="Foto de perfil" />
                <VerificationChip label="Reconhecimento Facial" />
              </div>
            </div>

            {/* Avaliações Positivas Section */}
            <div className="mb-12">
              <h3 className="text-2xl font-black text-gray-900 mb-8">Avaliações positivas</h3>
              <div className="grid grid-cols-3 gap-4">
                <PositiveReviewItem 
                  count={0} 
                  label="Bom condutor" 
                  img="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" 
                />
                <PositiveReviewItem 
                  count={0} 
                  label="Sabe o caminho" 
                  img="https://cdn-icons-png.flaticon.com/512/854/854878.png" 
                />
                <PositiveReviewItem 
                  count={0} 
                  label="Veículo limpo" 
                  img="https://cdn-icons-png.flaticon.com/512/3067/3067443.png" 
                />
              </div>
            </div>

            {/* Conquistas Section */}
            <div className="mb-12">
              <h3 className="text-2xl font-black text-gray-900 mb-8">Conquistas</h3>
              <div className="grid grid-cols-3 gap-4">
                <AchievementHex 
                  label="0 km" 
                  icon={profile.category === 'MOTO' ? '🏍️' : '🚗'}
                />
                <AchievementHex 
                  label="0 anos com a 99" 
                  icon="🏆"
                />
                <AchievementHex 
                  label="5 estrelas 0 vezes" 
                  icon="👍"
                />
              </div>
            </div>

            {/* Avaliações 5 estrelas Section */}
            <div className="mb-4">
              <h3 className="text-2xl font-black text-gray-900 mb-6">Avaliações 5 estrelas</h3>
              <div className="flex flex-col items-center justify-center py-8 bg-[#F7F8FA] rounded-[24px] border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-bold text-sm">Nenhuma nota ainda</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className="p-4 bg-white border-t border-gray-50">
        <button 
          onClick={onClose}
          className="w-full bg-[#FFD100] text-gray-900 font-black py-4 rounded-[16px] text-xl active:scale-[0.98] transition-transform shadow-sm"
        >
          Fechar
        </button>
      </div>
    </div>
  );
};

const VerificationChip: React.FC<{ label: string }> = ({ label }) => (
  <div className="bg-[#F7F8FA] px-4 py-2.5 rounded-full flex items-center space-x-2">
    <svg className="w-3.5 h-3.5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
    </svg>
    <span className="text-gray-900 font-bold text-base leading-none">{label}</span>
  </div>
);

const PositiveReviewItem: React.FC<{ count: number; label: string; img: string }> = ({ count, label, img }) => (
  <div className="flex flex-col items-center">
    <div className="relative mb-4">
      <div className="w-20 h-20 rounded-full bg-[#F3F4F6] flex items-center justify-center p-4 overflow-hidden shadow-sm">
        <img src={img} alt={label} className="w-full h-full object-contain opacity-40 grayscale" />
      </div>
      <div className="absolute -top-1 -right-1 bg-[#FF6D00] text-white text-[11px] font-black px-2 py-0.5 rounded-full border-2 border-white min-w-[26px] text-center">
        {count}
      </div>
    </div>
    <span className="text-gray-900 font-black text-sm text-center leading-tight px-1 uppercase tracking-tighter opacity-70">{label}</span>
  </div>
);

const AchievementHex: React.FC<{ label: string; icon: string }> = ({ label, icon }) => (
  <div className="flex flex-col items-center opacity-40 grayscale">
    <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
      {/* Hexagon background using SVG */}
      <svg className="absolute inset-0 w-full h-full drop-shadow-sm" viewBox="0 0 100 100">
        <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="#FFB74D" />
        <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="#FFA726" />
      </svg>
      <span className="relative z-10 text-3xl">{icon}</span>
    </div>
    <span className="text-gray-900 font-black text-sm text-center leading-tight px-2">{label}</span>
  </div>
);

export default PublicProfile;

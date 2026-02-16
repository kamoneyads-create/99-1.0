
import React from 'react';
import { UserProfile } from '../App';

interface VehiclePageProps {
  profile: UserProfile;
  onClose: () => void;
}

const VehiclePage: React.FC<VehiclePageProps> = ({ profile, onClose }) => {
  return (
    <div className="h-full w-full bg-[#F3F4F6] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white border-b border-gray-100 sticky top-0 z-20">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-2xl font-black text-gray-900 ml-4">Veículo</h1>
      </header>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 pb-24">
        <VehicleCard 
          type={profile.category} 
          plate={profile.vehiclePlate} 
          description={profile.vehicleDesc} 
          isActive
        />
      </div>

      {/* Footer Button */}
      <div className="p-4 bg-white border-t border-gray-50 absolute bottom-0 left-0 right-0 z-20">
        <button 
          className="w-full bg-[#FFD100] text-gray-900 font-black py-4 rounded-[16px] text-xl active:scale-[0.98] transition-transform shadow-sm"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
};

interface VehicleCardProps {
  type: string;
  plate: string;
  description: string;
  isActive?: boolean;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ type, plate, description, isActive }) => (
  <div className="bg-white rounded-[24px] overflow-hidden shadow-sm flex flex-col">
    {/* Upper Content */}
    <div className="p-6 flex justify-between items-start relative">
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <div className="bg-[#E5E7EB] px-3 py-0.5 rounded-lg">
            <span className="text-[#6B7280] font-bold text-xs italic tracking-widest">{type}</span>
          </div>
          <span className="text-[#00BFA5] font-bold text-base">Aprovado</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-1">{plate}</h2>
        <p className="text-gray-400 font-bold text-xs uppercase">{description}</p>
      </div>
    </div>

    {/* Bottom Action Area */}
    <div className="border-t border-gray-50 px-6 py-4 flex items-center space-x-3">
      {isActive ? (
        <>
          <div className="w-6 h-6 rounded-full bg-[#00BFA5] flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-gray-900 font-black text-lg">Veículo ativo</span>
        </>
      ) : (
        <>
          <div className="w-6 h-6 rounded-full border-2 border-gray-200 bg-white"></div>
          <span className="text-gray-900 font-black text-lg">Definir como padrão</span>
        </>
      )}
    </div>
  </div>
);

export default VehiclePage;

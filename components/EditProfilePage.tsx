
import React, { useState, useRef } from 'react';
import { UserProfile, CategoryType } from '../App';

interface EditProfilePageProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onClose: () => void;
}

const EditProfilePage: React.FC<EditProfilePageProps> = ({ profile, onSave, onClose }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (name: 'category' | 'rideType', value: CategoryType) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-full w-full bg-[#F3F4F6] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white border-b border-gray-100 sticky top-0 z-20">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-2xl font-black text-gray-900 ml-4">Editar Perfil</h1>
      </header>

      {/* Form Content */}
      <div className="flex-1 p-6 overflow-y-auto space-y-8 pb-32">
        
        {/* Foto Section */}
        <section className="space-y-4 flex flex-col items-center">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest self-start">Foto do Motorista</label>
          <div className="relative group" onClick={handlePhotoClick}>
            <div className="w-36 h-36 rounded-full border-[6px] border-white shadow-xl overflow-hidden bg-gray-100 cursor-pointer active:scale-95 transition-transform">
              <img src={formData.photo} alt="Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-2 right-2 bg-[#FFD100] p-2.5 rounded-full shadow-lg border-2 border-white">
              <svg className="w-5 h-5 text-[#212121]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </section>

        {/* Informações Básicas */}
        <section className="space-y-4">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Localização e Nome</label>
          <div className="space-y-4">
            <InputField 
              label="Nome Completo" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
            />
            <div className="flex flex-col space-y-1.5">
              <span className="text-[11px] font-[900] text-gray-500 uppercase ml-2">Cidade de Atuação</span>
              <input 
                type="text" 
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Ex: São Paulo, Rio de Janeiro..."
                className="bg-white border border-gray-200 px-5 py-4 rounded-2xl text-lg font-bold text-[#212121] focus:outline-none focus:ring-4 focus:ring-yellow-400/20 transition-all shadow-sm"
              />
              <p className="text-[10px] text-gray-400 font-bold ml-2">O mapa será atualizado automaticamente para esta cidade.</p>
            </div>
          </div>
        </section>

        {/* Veículo */}
        <section className="space-y-4">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Detalhes do Veículo</label>
          <div className="space-y-4">
            <InputField 
              label="Placa" 
              name="vehiclePlate" 
              value={formData.vehiclePlate} 
              onChange={handleChange} 
            />
            <InputField 
              label="Modelo / Marca / Cor" 
              name="vehicleDesc" 
              value={formData.vehicleDesc} 
              onChange={handleChange} 
            />
          </div>
        </section>

        {/* Tipo de Veículo */}
        <section className="space-y-4">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Tipo de Veículo</label>
          <div className="bg-white p-5 rounded-3xl shadow-sm space-y-4 border border-gray-100">
            <span className="font-bold text-[#212121] text-lg block mb-2">Modalidade Principal</span>
            <div className="grid grid-cols-3 gap-2">
              <ToggleButton 
                active={formData.rideType === 'POP'} 
                label="Carro" 
                onClick={() => handleToggle('rideType', 'POP')} 
              />
              <ToggleButton 
                active={formData.rideType === 'MOTO'} 
                label="Moto" 
                onClick={() => handleToggle('rideType', 'MOTO')} 
              />
              <ToggleButton 
                active={formData.rideType === 'BICICLETA'} 
                label="Bicicleta" 
                onClick={() => handleToggle('rideType', 'BICICLETA')} 
              />
            </div>
          </div>
        </section>

        {/* Categorias */}
        <section className="space-y-4">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Serviços Disponíveis</label>
          <div className="bg-white p-5 rounded-3xl shadow-sm space-y-4 border border-gray-100">
            <span className="font-bold text-[#212121] text-lg block mb-2">Categoria de Aceitação</span>
            <div className="grid grid-cols-2 gap-2">
              <ToggleButton 
                active={formData.category === 'POP'} 
                label="POP" 
                onClick={() => handleToggle('category', 'POP')} 
              />
              <ToggleButton 
                active={formData.category === 'MOTO'} 
                label="MOTO" 
                onClick={() => handleToggle('category', 'MOTO')} 
              />
              <ToggleButton 
                active={formData.category === 'PLUS'} 
                label="PLUS" 
                onClick={() => handleToggle('category', 'PLUS')} 
              />
              <ToggleButton 
                active={formData.category === 'BLACK'} 
                label="BLACK" 
                onClick={() => handleToggle('category', 'BLACK')} 
              />
              <ToggleButton 
                active={formData.category === 'BICICLETA'} 
                label="BICICLETA" 
                onClick={() => handleToggle('category', 'BICICLETA')} 
              />
            </div>
          </div>
        </section>

      </div>

      {/* Save Button */}
      <div className="p-6 bg-white border-t border-gray-100 absolute bottom-0 left-0 right-0 z-20">
        <button 
          onClick={() => onSave(formData)}
          className="w-full bg-[#FFD100] text-[#1D2126] font-[900] py-5 rounded-2xl text-[22px] active:scale-[0.98] transition-transform shadow-xl shadow-yellow-200/50"
        >
          Salvar Alterações
        </button>
      </div>
    </div>
  );
};

const InputField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ label, name, value, onChange }) => (
  <div className="flex flex-col space-y-1.5">
    <span className="text-[11px] font-[900] text-gray-500 uppercase ml-2">{label}</span>
    <input 
      type="text" 
      name={name}
      value={value}
      onChange={onChange}
      className="bg-white border border-gray-200 px-5 py-4 rounded-2xl text-lg font-bold text-[#212121] focus:outline-none focus:ring-4 focus:ring-yellow-400/20 transition-all shadow-sm"
    />
  </div>
);

const ToggleButton: React.FC<{ active: boolean; label: string; onClick: () => void }> = ({ active, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-3 rounded-xl font-[900] text-[13px] transition-all flex items-center justify-center text-center ${active ? 'bg-[#FFD100] text-[#1D2126] shadow-md' : 'bg-gray-50 text-gray-400'}`}
  >
    {label}
  </button>
);

export default EditProfilePage;

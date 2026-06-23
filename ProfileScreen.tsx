import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Lock, 
  ChevronRight, 
  LogOut, 
  Trash2, 
  Check, 
  Calendar, 
  ShieldCheck, 
  X, 
  Mail, 
  Phone, 
  Sparkles, 
  Eye, 
  EyeOff 
} from 'lucide-react';

interface ProfileScreenProps {
  onNavigate: (screenId: any) => void;
  onLogout: () => void;
  userName: string;
  wonPrizes?: string[];
  isFestivalClaimed?: boolean;
  onUpdateUserName?: (name: string) => void;
}

export default function ProfileScreen({ 
  onNavigate, 
  onLogout, 
  userName, 
  wonPrizes = [], 
  isFestivalClaimed = false,
  onUpdateUserName
}: ProfileScreenProps) {
  // Overlay visibility states
  const [isPersonalInfoOpen, setIsPersonalInfoOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  // Personal details form state
  const [formName, setFormName] = useState(userName);
  const [formEmail, setFormEmail] = useState('julia.yvonne@outlook.com');
  const [formPhone, setFormPhone] = useState('+31 6 12345678');
  const [formBirthday, setFormBirthday] = useState('12-10-1996');
  const [formBio, setFormBio] = useState('Warmte deel je samen. 🕯️');
  const [personalInfoStatus, setPersonalInfoStatus] = useState('');

  // Password edit form state
  const [currentPassword, setCurrentPassword] = useState('JuliaLovesBolsius123');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState('');

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm(
      'Weet je absoluut zeker dat je jouw Bolsius profiel wilt verwijderen? Dit kan niet ongedaan worden gemaakt.'
    );
    if (confirmDelete) {
      alert('Je profiel is succesvol verwijderd. Je keert nu terug naar het startscherm.');
      onLogout();
    }
  };

  const handleSavePersonalInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setPersonalInfoStatus('Naam mag niet leeg zijn.');
      return;
    }
    if (!formEmail.includes('@')) {
      setPersonalInfoStatus('Voer een geldig e-mailadres in.');
      return;
    }

    // Call global callback to synchronize name across app
    if (onUpdateUserName) {
      onUpdateUserName(formName.trim());
    }

    setPersonalInfoStatus('success');
    setTimeout(() => {
      setIsPersonalInfoOpen(false);
      setPersonalInfoStatus('');
    }, 1200);
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword) {
      setPasswordStatus('Voer een nieuw wachtwoord in.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordStatus('Het nieuwe wachtwoord moet minimaal 6 tekens bevatten.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus('De nieuwe wachtwoorden komen niet overeen.');
      return;
    }

    setPasswordStatus('success');
    // Clear passwords fields
    setCurrentPassword(newPassword);
    setNewPassword('');
    setConfirmPassword('');

    setTimeout(() => {
      setIsChangePasswordOpen(false);
      setPasswordStatus('');
    }, 1200);
  };

  if (isPersonalInfoOpen) {
    return (
      <div className="h-full flex flex-col bg-[#F5EDE3] p-5 text-[#6B1E1E] text-left select-none relative" id="panel_personal_info">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#6B1E1E]/10 pb-3 mt-4 shrink-0">
          <span className="font-extrabold text-sm text-[#6B1E1E] flex items-center gap-2">
            <User className="w-4 h-4 text-[#E8847A]" />
            Persoonlijke Informatie
          </span>
          <button 
            type="button"
            onClick={() => setIsPersonalInfoOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
            id="btn_close_personal_info"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSavePersonalInfo} className="flex-1 py-4 space-y-4 overflow-y-auto text-left custom-scrollbar pb-24">
          <div className="space-y-1">
            <h4 className="text-xs font-black text-[#6B1E1E] uppercase">Profielgegevens bewerken</h4>
            <p className="text-[10px] text-[#6B1E1E]/60 font-semibold leading-relaxed">
              Wijzig hier je contactgegevens. Wijzigingen worden direct doorgevoerd in je Bolsius account.
            </p>
          </div>

          {/* Status Message */}
          {personalInfoStatus && personalInfoStatus !== 'success' && (
            <div className="p-2.5 bg-red-100 border border-red-200 text-red-700 rounded-xl text-[10px] font-bold">
              ⚠️ {personalInfoStatus}
            </div>
          )}

          {personalInfoStatus === 'success' && (
            <div className="p-3 bg-green-100 border border-green-300 text-green-800 rounded-xl text-[10px] font-black flex items-center gap-2 animate-bounce">
              <Check className="w-4 h-4 text-green-600 stroke-[3]" />
              <span>Gegevens succesvol opgeslagen!</span>
            </div>
          )}

          {/* Name field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              Volledige naam:
            </label>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full p-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-bold"
              placeholder="Typ je naam..."
              required
            />
          </div>

          {/* Email field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              E-mailadres:
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#6B1E1E]/40 pointer-events-none">
                <Mail className="w-3.5 h-3.5" />
              </span>
              <input
                type="email"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-semibold"
                placeholder="Typ je e-mail..."
                required
              />
            </div>
          </div>

          {/* Phone field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              Telefoonnummer:
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#6B1E1E]/40 pointer-events-none">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <input
                type="tel"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-semibold"
                placeholder="Typ je telefoonnummer..."
              />
            </div>
          </div>

          {/* Birthday field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              Geboortedatum:
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#6B1E1E]/40 pointer-events-none">
                <Calendar className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                value={formBirthday}
                onChange={(e) => setFormBirthday(e.target.value)}
                className="w-full pl-9 pr-3 py-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-bold"
                placeholder="DD-MM-YYYY"
              />
            </div>
          </div>

          {/* Slogan quotation */}
          <div className="space-y-1 pt-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              Mijn Persoonlijke Slogan:
            </label>
            <textarea
              value={formBio}
              onChange={(e) => setFormBio(e.target.value)}
              className="w-full p-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] h-16 font-semibold italic resize-none"
              placeholder="Bijv. Warmte deel je samen..."
            />
          </div>

          {/* Submit triggers */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={personalInfoStatus === 'success'}
              className="w-full py-3 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5"
              id="btn_save_personal_info"
            >
              <Check className="w-4 h-4" />
              {personalInfoStatus === 'success' ? 'Opgeslagen!' : 'Gegevens Opslaan'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (isChangePasswordOpen) {
    return (
      <div className="h-full flex flex-col bg-[#F5EDE3] p-5 text-[#6B1E1E] text-left select-none relative" id="panel_change_password">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#6B1E1E]/10 pb-3 mt-4 shrink-0">
          <span className="font-extrabold text-sm text-[#6B1E1E] flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#E8847A]" />
            Wachtwoord Wijzigen
          </span>
          <button 
            type="button"
            onClick={() => setIsChangePasswordOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
            id="btn_close_change_password"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSavePassword} className="flex-1 py-4 space-y-4 overflow-y-auto text-left custom-scrollbar pb-24">
          <div className="space-y-1">
            <h4 className="text-xs font-black text-[#6B1E1E] uppercase">Nieuw wachtwoord instellen</h4>
            <p className="text-[10px] text-[#6B1E1E]/60 font-semibold leading-relaxed">
              Beveilig je Bolsius-app profiel met een nieuw wachtwoord. Het wachtwoord moet minimaal 6 tekens bevatten.
            </p>
          </div>

          {/* Status Message */}
          {passwordStatus && passwordStatus !== 'success' && (
            <div className="p-2.5 bg-red-100 border border-red-200 text-red-700 rounded-xl text-[10px] font-bold">
              ⚠️ {passwordStatus}
            </div>
          )}

          {passwordStatus === 'success' && (
            <div className="p-3 bg-green-150 border border-green-300 text-green-805 rounded-xl text-[10px] font-black flex items-center gap-2 animate-bounce bg-green-100 text-green-800">
              <Check className="w-4 h-4 text-green-600 stroke-[3]" />
              <span>Wachtwoord succesvol gewijzigd!</span>
            </div>
          )}

          {/* Current Password Field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              Huidig wachtwoord:
            </label>
            <div className="relative">
              <input
                type={showCurrentPass ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full pl-3 pr-10 py-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-mono tracking-widest font-extrabold"
                required
              />
              <button
                type="button"
                onClick={() => setShowCurrentPass(!showCurrentPass)}
                className="absolute inset-y-0 right-3 flex items-center text-[#6B1E1E]/50 hover:text-[#6B1E1E]"
              >
                {showCurrentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* New Password Field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              Nieuw wachtwoord:
            </label>
            <div className="relative">
              <input
                type={showNewPass ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full pl-3 pr-10 py-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-mono tracking-widest font-extrabold"
                placeholder="Minimaal 6 tekens..."
                required
              />
              <button
                type="button"
                onClick={() => setShowNewPass(!showNewPass)}
                className="absolute inset-y-0 right-3 flex items-center text-[#6B1E1E]/50 hover:text-[#6B1E1E]"
              >
                {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm New Password Field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/65 block ml-1">
              Bevestig nieuw wachtwoord:
            </label>
            <div className="relative">
              <input
                type={showConfirmPass ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-3 pr-10 py-3 bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-mono tracking-widest font-extrabold"
                placeholder="Herhaal wachtwoord..."
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPass(!showConfirmPass)}
                className="absolute inset-y-0 right-3 flex items-center text-[#6B1E1E]/50 hover:text-[#6B1E1E]"
              >
                {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit triggers */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={passwordStatus === 'success'}
              className="w-full py-3 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5"
              id="btn_save_password"
            >
              <Lock className="w-4 h-4" />
              {passwordStatus === 'success' ? 'Wachtwoord Gewijzigd!' : 'Wachtwoord Opslaan'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-22 relative">
      
      {/* Colorful Header Cover Section */}
      <div className="relative bg-gradient-to-r from-[#6B1E1E] to-[#8B2020] pt-10 pb-6 px-4 text-center text-white rounded-b-[36px] shadow-md relative overflow-hidden shrink-0">
        
        {/* Ambient glow effects */}
        <div className="absolute top-1/2 left-1/10 w-24 h-24 bg-[#E8847A]/20 rounded-full blur-xl pointer-events-none" />
        <div className="absolute top-1/12 right-1/12 w-28 h-28 bg-white/5 rounded-full blur-lg pointer-events-none" />

        {/* Profile round avatar */}
        <div className="relative w-20 h-20 mx-auto mb-3 rounded-full border-4 border-white overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
            alt={userName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name and Citation Quote */}
        <h2 className="text-lg font-black tracking-tight">{userName}</h2>
        <p className="text-[11px] italic text-[#E8847A] mt-0.5">
          "Warmte deel je samen. 🕯️"
        </p>
      </div>

      {/* Profile Settings Cards */}
      <div className="p-4 space-y-5">

        {/* 🎟️ FESTIVAL UPGRADE TICKET */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-black tracking-wider uppercase text-[#6B1E1E]/50 pl-1.5 flex items-center justify-between">
            <span>Actieve Tickets & Upgrades</span>
            <span className="bg-[#6B1E1E] text-[#EDE0D0] px-2 py-0.5 rounded-full text-[8px] font-black">
              {isFestivalClaimed ? "1 TICKET" : "0 ACTIEF"}
            </span>
          </h3>

          {isFestivalClaimed ? (() => {
            const savedType = typeof window !== 'undefined' ? localStorage.getItem('dagje_weg_type') : null;
            const type = (savedType === 'dierentuin' || savedType === 'festival' || savedType === 'bioscoop') ? savedType : 'dierentuin';
            
            const perks = {
              dierentuin: {
                label: 'DIERENTUIN ACTIE 🦁 • 220 PTN',
                title: 'Bolsius Ranger Avontuur',
                p1: '🎟️ Inclusief gratis entreeticket voor de dierentuin',
                p2: '🍹 2x gratis consumptie-vouchers bij de horeca',
                p3: '🛍️ Luxe Bolsius sfeertas cadeau'
              },
              festival: {
                label: 'FESTIVAL ACTIE 🎪 • 300 PTN',
                title: 'Bolsius Festival Entree & Upgrade',
                p1: '🎟️ Inclusief gratis entree (Solar Weekend, Breda Live, etc.)',
                p2: '🍹 Gratis speciaal welkomstdrankje aan de Bolsius bar',
                p3: '🎪 VIP relax-weide & limited edition sfeer-kaars'
              },
              bioscoop: {
                label: 'BIOSCOOP ACTIE 🎬 • 180 PTN',
                title: 'Bolsius Cozy Filmavond',
                p1: '🎟️ Inclusief gratis bioscoop entreeticket',
                p2: '🍿 Gratis XXL Popcorn & loveseat upgrade',
                p3: '🥶 Comfortabele Bolsius warmtedeken om mee te nemen'
              }
            }[type];
            
            return (
              <div className="bg-gradient-to-r from-[#6B1E1E] to-[#9E2B2B] rounded-2xl p-4 text-white border-2 border-[#E8847A] shadow-md relative overflow-hidden text-left">
                <div className="absolute right-[-15px] top-[-15px] w-28 h-28 bg-[#E8847A] opacity-15 rounded-full pointer-events-none" />
                
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="inline-block bg-[#E8847A]/30 text-[#EDE0D0] px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-widest border border-white/10">
                      {perks.label}
                    </span>
                    <h4 className="text-sm font-black tracking-tight leading-tight">{perks.title}</h4>
                    <p className="text-[10px] text-[#EDE0D0]/80 font-bold">Gekoppeld aan account van: <b className="text-white">{userName}</b></p>
                  </div>
                  
                  {/* Mock QR-code representation */}
                  <div className="bg-white p-1 rounded-lg shrink-0 shadow-sm">
                    <div className="w-12 h-12 bg-neutral-900 flex flex-col items-center justify-center p-0.5 pointer-events-none">
                      <div className="grid grid-cols-4 gap-0.5 w-full h-full">
                        <div className="bg-white rounded-xs"></div><div className="bg-neutral-900"></div><div className="bg-white rounded-xs"></div><div className="bg-white rounded-xs"></div>
                        <div className="bg-neutral-900"></div><div className="bg-white rounded-xs"></div><div className="bg-neutral-900"></div><div className="bg-white rounded-xs"></div>
                        <div className="bg-white rounded-xs"></div><div className="bg-neutral-900"></div><div className="bg-white rounded-xs"></div><div className="bg-neutral-900"></div>
                        <div className="bg-white rounded-xs"></div><div className="bg-white rounded-xs"></div><div className="bg-neutral-900"></div><div className="bg-white rounded-xs"></div>
                      </div>
                    </div>
                    <span className="text-[6px] text-neutral-900 font-extrabold block text-center mt-0.5">SCAN ENTREE</span>
                  </div>
                </div>

                {/* Dotted border ticket separator */}
                <div className="border-t border-dashed border-white/25 my-3 relative">
                  <div className="absolute -left-6 -top-1.5 w-3 h-3 rounded-full bg-[#EDE0D0]" />
                  <div className="absolute -right-6 -top-1.5 w-3 h-3 rounded-full bg-[#EDE0D0]" />
                </div>

                {/* Perks list */}
                <div className="flex flex-col gap-1">
                  <span className="text-[7.5px] font-black text-[#EDE0D0]/60 uppercase tracking-widest">Inbegrepen extra's & entree:</span>
                  <p className="text-[10px] font-bold">{perks.p1}</p>
                  <p className="text-[10px] font-bold">{perks.p2}</p>
                  <p className="text-[10px] font-bold">{perks.p3}</p>
                </div>
              </div>
            );
          })() : (
            <div 
              onClick={() => onNavigate(8)}
              className="bg-[#EDE0D0]/50 hover:bg-[#EDE0D0] transition-all p-3.5 rounded-2xl border border-[#6B1E1E]/15 cursor-pointer text-left flex items-center justify-between gap-3 group"
            >
              <div className="space-y-1">
                <h4 className="text-xs font-black text-[#6B1E1E]">Toffe Bolsius Deals claimen?</h4>
                <p className="text-[10px] text-[#6B1E1E]/70 font-semibold leading-normal">
                  Plan je perfecte dierentuin, bioscoop of festival (zoals Solar & Breda Live) uitje met gratis entree via je gespaarde punten!
                </p>
              </div>
              <span className="bg-[#6B1E1E] text-[#EDE0D0] p-1.5 rounded-full shrink-0 group-hover:scale-110 transition-transform">
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          )}
        </div>

        {/* Gewonnen Prijzen & Coupons Section */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-black tracking-wider uppercase text-[#6B1E1E]/50 pl-1.5 flex items-center justify-between">
            <span>Mijn Actieve Coupons (Winwiel)</span>
            <span className="bg-[#E8847A] text-white px-2 py-0.5 rounded-full text-[8px] font-black">
              {wonPrizes.length} ACTIEF
            </span>
          </h3>
          
          <div className="bg-[#E8847A]/10 rounded-2xl border border-[#E8847A]/30 p-4 space-y-3">
            {wonPrizes.length === 0 ? (
              <div className="text-center py-5 space-y-1.5">
                <p className="text-xs font-bold text-[#6B1E1E]/80">Nog geen coupons gewonnen</p>
                <p className="text-[9.5px] text-[#6B1E1E]/60 font-semibold leading-normal">
                  Draai dagelijks aan het Bolsius Geluksrad om exclusieve kortingen, gratis refills of branduren te winnen!
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {wonPrizes.map((prize, i) => {
                  let code = 'BOLSIUS10FLAME';
                  if (prize.includes('Gratis')) code = 'FREE60ULIGHT';
                  else if (prize.includes('punten')) code = 'DOUBLEPOINTS';
                  else if (prize.includes('tegoed')) code = 'TEGOED5EU';
                  else if (prize.includes('edition')) code = 'SPECIALEDITION';

                  return (
                    <div key={i} className="bg-white p-3 rounded-xl border border-[#E8847A]/20 flex items-center justify-between gap-3 shadow-xs text-left">
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-black text-[#E8847A] uppercase tracking-wider block">GELUKSRAD BONUS</span>
                        <h4 className="text-xs font-black text-[#6B1E1E] leading-tight">{prize}</h4>
                        <p className="text-[9.5px] text-[#6B1E1E]/70 font-semibold select-all font-mono">
                          Code: <span className="bg-[#EDE0D0]/50 px-1 py-0.5 rounded text-[#8B2020] font-black">{code}</span>
                        </p>
                      </div>
                      <button 
                        onClick={() => alert(`Coupon ${code} gekopieerd naar klembord!`)}
                        className="bg-[#6B1E1E] hover:bg-[#8B2020] text-white px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-wide shrink-0 transition-colors"
                      >
                        Kopiëren
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        
        {/* Menu Section 1: Algemeen */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-black tracking-wider uppercase text-[#6B1E1E]/50 pl-1.5">
            Algemeen
          </h3>
          
          <div className="bg-white rounded-2xl border border-[#6B1E1E]/10 divide-y divide-[#6B1E1E]/5 overflow-hidden shadow-sm">
            {/* Row 1: Persoonlijke informatie */}
            <button 
              onClick={() => setIsPersonalInfoOpen(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-[#F5EDE3]/25 active:bg-[#F5EDE3]/50 transition-colors focus:outline-none text-left"
              id="menu_personal_info"
            >
              <div className="flex items-center space-x-3 text-[#6B1E1E]">
                <div className="p-1.5 rounded-lg bg-[#F5EDE3] text-[#6B1E1E]">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#6B1E1E]">Persoonlijke informatie</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6B1E1E]/30" />
            </button>

            {/* Row 2: Wijzig je wachtwoord */}
            <button 
              onClick={() => setIsChangePasswordOpen(true)}
              className="w-full p-4 flex items-center justify-between hover:bg-[#F5EDE3]/25 active:bg-[#F5EDE3]/50 transition-colors focus:outline-none text-left"
              id="menu_change_password"
            >
              <div className="flex items-center space-x-3 text-[#6B1E1E]">
                <div className="p-1.5 rounded-lg bg-[#F5EDE3] text-[#6B1E1E]">
                  <Lock className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#6B1E1E]">Wijzig je wachtwoord</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6B1E1E]/30" />
            </button>
          </div>
        </div>

        {/* Logout and Delete Actions */}
        <div className="space-y-3 pt-2">
          {/* Logout Button */}
          <motion.button
            onClick={onLogout}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors duration-200 cursor-pointer"
            id="btn_logout"
          >
            <LogOut className="w-4 h-4" />
            Uitloggen
          </motion.button>

          {/* Delete Account and Data Link */}
          <div className="text-center pt-1.5">
            <button
              onClick={handleDeleteAccount}
              className="text-xs text-[#8B2020] hover:underline font-extrabold focus:outline-none flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
              id="btn_delete_profile"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Verwijder je account en alle data
            </button>
            <span className="text-[8.5px] text-[#6B1E1E]/40 font-bold block mt-1">
              Gebruikers-ID: bolsius_9392_sarah
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

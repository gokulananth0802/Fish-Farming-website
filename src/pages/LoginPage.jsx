import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, Lock, User, ArrowRight, Building2, MapPin, Hash, Package, CheckCircle, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useBulk } from '../contexts/BulkContext';

const BUSINESS_TYPES = [
  { value: 'hotel', label: 'Hotel' },
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'mess', label: 'Mess / Canteen' },
  { value: 'apartment', label: 'Apartment Resident Welfare Association' },
  { value: 'function-hall', label: 'Function Hall / Caterer' },
  { value: 'reseller', label: 'Wholesale Reseller' },
  { value: 'other', label: 'Other' },
];

const PRODUCT_INTERESTS = [
  { id: 'fish', label: '🐟 Fish' },
  { id: 'poultry', label: '🍗 Poultry & Meat' },
  { id: 'vegetables', label: '🥬 Vegetables' },
  { id: 'fruits', label: '🍎 Fruits' },
  { id: 'all', label: '📦 All Categories' },
];

export default function LoginPage() {
  const { t } = useTranslation();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  // Business registration fields
  const [bizName, setBizName] = useState('');
  const [bizType, setBizType] = useState('restaurant');
  const [bizOtherType, setBizOtherType] = useState('');
  const [contactName, setContactName] = useState('');
  const [bizPhone, setBizPhone] = useState('');
  const [bizEmail, setBizEmail] = useState('');
  const [bizAddress, setBizAddress] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [monthlyVolume, setMonthlyVolume] = useState('');
  const [productsOfInterest, setProductsOfInterest] = useState([]);
  const [bizRegistered, setBizRegistered] = useState(false);

  const { login, loginBusiness } = useAuth();
  const { registerBusiness } = useBulk();
  const navigate = useNavigate();

  const handleEmailLogin = (e) => {
    e.preventDefault();
    login({ email, name: email.split('@')[0], phone: '' });
    navigate(-1);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    login({ name, email, phone });
    navigate('/');
  };

  const handleSendOTP = (e) => {
    e.preventDefault();
    setOtpSent(true);
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    login({ phone, name: 'User' });
    navigate(-1);
  };

  const handleBusinessRegister = (e) => {
    e.preventDefault();

    loginBusiness({
      businessName: bizName,
      businessType: bizType === 'other' ? bizOtherType : bizType,
      contactName,
      phone: bizPhone,
      email: bizEmail,
      businessAddress: bizAddress,
      gstNumber,
      monthlyVolume,
      productsOfInterest,
    });

    registerBusiness({
      businessName: bizName,
      businessType: bizType === 'other' ? bizOtherType : bizType,
      contactName,
      phone: bizPhone,
      email: bizEmail,
      address: bizAddress,
      gstNumber,
      monthlyVolume,
      productsOfInterest,
    });

    setBizRegistered(true);
  };

  const toggleProductInterest = (id) => {
    setProductsOfInterest(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const titleMap = {
    login: t('auth.welcomeBack'),
    register: t('auth.createAccount'),
    otp: t('auth.phoneLogin'),
    business: t('auth.businessRegistration'),
  };

  const subtitleMap = {
    login: t('auth.signInSubtitle'),
    register: t('auth.registerSubtitle'),
    otp: t('auth.phoneSubtitle'),
    business: t('auth.businessSubtitle'),
  };

  const tabs = [
    { id: 'login', label: t('auth.emailTab') },
    { id: 'otp', label: t('auth.phoneTab') },
    { id: 'register', label: t('auth.registerTab') },
    { id: 'business', label: t('auth.businessTab') },
  ];

  // Business registered success screen
  if (bizRegistered) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="glass-card p-8 w-full max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-amber-400/15 flex items-center justify-center mx-auto mb-4">
            <Clock size={30} className="text-amber-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">{t('auth.verificationPending')}</h2>
          <p className="text-white/50 text-sm mb-2">{t('auth.verificationSubmitted', { name: bizName })}</p>
          <p className="text-amber-400 text-xs font-medium mb-6">{t('auth.expectedApproval')}</p>
          <div className="glass-card p-4 text-left mb-6">
            <p className="text-white/40 text-xs mb-2">{t('auth.whatHappensNext')}</p>
            <ul className="space-y-2 text-white/50 text-xs">
              <li className="flex items-center gap-2"><CheckCircle size={12} className="text-green-400 shrink-0" /> {t('auth.teamReviews')}</li>
              <li className="flex items-center gap-2"><CheckCircle size={12} className="text-green-400 shrink-0" /> {t('auth.confirmationVia')}</li>
              <li className="flex items-center gap-2"><CheckCircle size={12} className="text-green-400 shrink-0" /> {t('auth.featuresUnlock')}</li>
            </ul>
          </div>
          <button onClick={() => navigate('/business-dashboard')} className="btn-cyan w-full !py-3">{t('auth.goToDashboard')}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className={`glass-card p-8 w-full ${mode === 'business' ? 'max-w-2xl' : 'max-w-md'}`}>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">{titleMap[mode]}</h1>
          <p className="text-white/40 text-sm">{subtitleMap[mode]}</p>
        </div>

        {/* Mode Tabs */}
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl mb-6">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => { setMode(tab.id); setOtpSent(false); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === tab.id ? 'bg-green-400/15 text-green-400' : 'text-white/50 hover:text-white/70'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Email Login */}
        {mode === 'login' && (
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="email" placeholder={t('auth.emailPlaceholder')} value={email} onChange={e => setEmail(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="password" placeholder={t('auth.passwordPlaceholder')} value={password} onChange={e => setPassword(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <button type="submit" className="btn-cyan w-full !py-3">{t('auth.signIn')} <ArrowRight size={16} /></button>
          </form>
        )}

        {/* Phone OTP */}
        {mode === 'otp' && (
          <form onSubmit={otpSent ? handleVerifyOTP : handleSendOTP} className="space-y-4">
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="tel" placeholder={t('auth.phonePlaceholder')} value={phone} onChange={e => setPhone(e.target.value)} className="glass-input w-full !pl-11" required disabled={otpSent} />
            </div>
            {otpSent && (
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" placeholder={t('auth.otpPlaceholder')} value={otp} onChange={e => setOtp(e.target.value)} className="glass-input w-full !pl-11" maxLength={6} required />
              </div>
            )}
            <button type="submit" className="btn-cyan w-full !py-3">
              {otpSent ? t('auth.verifyOtp') : t('auth.sendOtp')} <ArrowRight size={16} />
            </button>
            {otpSent && <p className="text-center text-white/40 text-xs">{t('auth.demoOtp')}</p>}
          </form>
        )}

        {/* Register */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="text" placeholder={t('auth.fullName')} value={name} onChange={e => setName(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="email" placeholder={t('auth.emailPlaceholder')} value={email} onChange={e => setEmail(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="tel" placeholder={t('auth.phone')} value={phone} onChange={e => setPhone(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="password" placeholder={t('auth.passwordPlaceholder')} value={password} onChange={e => setPassword(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <button type="submit" className="btn-cyan w-full !py-3">{t('auth.createAccountBtn')} <ArrowRight size={16} /></button>
          </form>
        )}

        {/* Business Registration */}
        {mode === 'business' && (
          <form onSubmit={handleBusinessRegister} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Building2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" placeholder={`${t('auth.businessName')} *`} value={bizName} onChange={e => setBizName(e.target.value)} className="glass-input w-full !pl-11" required />
              </div>
              <div>
                <select value={bizType} onChange={e => setBizType(e.target.value)} className="glass-input w-full">
                  {BUSINESS_TYPES.map(bt => (
                    <option key={bt.value} value={bt.value} className="bg-navy-900">{bt.label}</option>
                  ))}
                </select>
              </div>
              {bizType === 'other' && (
                <input type="text" placeholder="Specify business type" value={bizOtherType} onChange={e => setBizOtherType(e.target.value)} className="glass-input w-full md:col-span-2" required />
              )}
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" placeholder={`${t('auth.contactPerson')} *`} value={contactName} onChange={e => setContactName(e.target.value)} className="glass-input w-full !pl-11" required />
              </div>
              <div className="relative">
                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="tel" placeholder={`${t('auth.phone')} *`} value={bizPhone} onChange={e => setBizPhone(e.target.value)} className="glass-input w-full !pl-11" required />
              </div>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="email" placeholder={`${t('auth.email')} *`} value={bizEmail} onChange={e => setBizEmail(e.target.value)} className="glass-input w-full !pl-11" required />
              </div>
              <div className="relative">
                <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" placeholder={t('auth.gstNumber')} value={gstNumber} onChange={e => setGstNumber(e.target.value)} className="glass-input w-full !pl-11" />
              </div>
              <div className="relative md:col-span-2">
                <MapPin size={16} className="absolute left-4 top-3 text-white/30" />
                <textarea placeholder={`${t('auth.businessAddress')} *`} value={bizAddress} onChange={e => setBizAddress(e.target.value)} className="glass-input w-full !pl-11 resize-none" rows={2} required />
              </div>
              <div className="relative">
                <Package size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="number" placeholder={`${t('auth.monthlyVolume')} *`} value={monthlyVolume} onChange={e => setMonthlyVolume(e.target.value)} className="glass-input w-full !pl-11" required />
              </div>
            </div>

            {/* Products of Interest */}
            <div>
              <p className="text-white/50 text-xs font-medium mb-2">{t('auth.productsOfInterest')}</p>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_INTERESTS.map(pi => (
                  <button
                    key={pi.id}
                    type="button"
                    onClick={() => toggleProductInterest(pi.id)}
                    className={`px-3 py-2 rounded-xl text-sm transition-all border ${
                      productsOfInterest.includes(pi.id)
                        ? 'bg-green-400/15 text-green-400 border-green-400/25'
                        : 'bg-white/5 text-white/50 border-white/10 hover:text-white'
                    }`}
                  >
                    {pi.label}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-cyan w-full !py-3">
              <Building2 size={16} /> {t('auth.submitApplication')} <ArrowRight size={16} />
            </button>
            <p className="text-white/30 text-xs text-center">{t('auth.verifiedIn24h')}</p>
          </form>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, Lock, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [mode, setMode] = useState('login'); // login | register | otp
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const { login } = useAuth();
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

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="glass-card p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            {mode === 'login' ? 'Welcome Back' : mode === 'register' ? 'Create Account' : 'Phone Login'}
          </h1>
          <p className="text-white/40 text-sm">
            {mode === 'login' ? 'Sign in to your Aquatic Premium account' : mode === 'register' ? 'Join the premium seafood experience' : 'Quick login with your phone number'}
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl mb-6">
          {[{ id: 'login', label: 'Email' }, { id: 'otp', label: 'Phone OTP' }, { id: 'register', label: 'Register' }].map(tab => (
            <button key={tab.id} onClick={() => { setMode(tab.id); setOtpSent(false); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === tab.id ? 'bg-cyan-400/15 text-cyan-400' : 'text-white/50 hover:text-white/70'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Email Login */}
        {mode === 'login' && (
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <button type="submit" className="btn-cyan w-full !py-3">Sign In <ArrowRight size={16} /></button>
          </form>
        )}

        {/* Phone OTP */}
        {mode === 'otp' && (
          <form onSubmit={otpSent ? handleVerifyOTP : handleSendOTP} className="space-y-4">
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="tel" placeholder="+91 98765 43210" value={phone} onChange={e => setPhone(e.target.value)} className="glass-input w-full !pl-11" required disabled={otpSent} />
            </div>
            {otpSent && (
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" placeholder="Enter 6-digit OTP" value={otp} onChange={e => setOtp(e.target.value)} className="glass-input w-full !pl-11" maxLength={6} required />
              </div>
            )}
            <button type="submit" className="btn-cyan w-full !py-3">
              {otpSent ? 'Verify OTP' : 'Send OTP'} <ArrowRight size={16} />
            </button>
            {otpSent && <p className="text-center text-white/40 text-xs">Demo: Enter any 6 digits</p>}
          </form>
        )}

        {/* Register */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="tel" placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="glass-input w-full !pl-11" required />
            </div>
            <button type="submit" className="btn-cyan w-full !py-3">Create Account <ArrowRight size={16} /></button>
          </form>
        )}
      </div>
    </div>
  );
}

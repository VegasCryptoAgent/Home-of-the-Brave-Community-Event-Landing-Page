import React, { useState, useEffect } from 'react';
import { X, CreditCard, Lock, ShieldCheck, Check, DollarSign, Calendar as CalendarIcon, User } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose }) => {
  const [amount, setAmount] = useState<number>(25);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [step, setStep] = useState<'amount' | 'details' | 'processing' | 'success'>('amount');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  
  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setStep('amount');
      setCardNumber('');
      setExpiry('');
      setCvc('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAmountSelect = (val: number) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(val);
    if (val) setAmount(parseInt(val));
  };

  const formatCardNumber = (val: string) => {
    const v = val.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const parts = [];
    for (let i = 0; i < v.length; i += 4) {
      parts.push(v.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return val;
    }
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/[^0-9]/g, '');
    if (val.length > 2) {
      val = val.substring(0, 2) + '/' + val.substring(2, 4);
    }
    setExpiry(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate secure processing delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 perspective-1000">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#020617]/90 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-gradient-to-b from-[#0a1529] to-[#020617] rounded-2xl shadow-[0_0_50px_rgba(251,191,36,0.1)] border border-white/10 overflow-hidden transform transition-all animate-float">
        
        {/* Decorative Top Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-patriotic-red via-white to-blue-600"></div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="p-8">
          
          {step !== 'success' && (
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-patriotic-gold/10 text-patriotic-gold mb-4 border border-patriotic-gold/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-western text-white tracking-wide">Support the Brave</h2>
              <p className="text-slate-400 text-sm mt-1">Secure Donation via Stripe</p>
            </div>
          )}

          {step === 'amount' && (
            <div className="space-y-6 animate-in slide-in-from-right duration-300">
              <div className="grid grid-cols-2 gap-4">
                {[10, 25, 50, 100].map((val) => (
                  <button
                    key={val}
                    onClick={() => handleAmountSelect(val)}
                    className={`p-4 rounded-xl border transition-all duration-200 font-bold text-lg relative overflow-hidden ${
                      amount === val && !customAmount
                        ? 'bg-patriotic-gold text-patriotic-navy border-patriotic-gold shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                        : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/30'
                    }`}
                  >
                    ${val}
                  </button>
                ))}
              </div>

              <div className="relative">
                <label className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 block ml-1">Custom Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    placeholder="Enter amount"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-patriotic-gold focus:ring-1 focus:ring-patriotic-gold transition-all"
                  />
                </div>
              </div>

              <button
                onClick={() => setStep('details')}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                Continue with ${amount}
              </button>
            </div>
          )}

          {step === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-5 animate-in slide-in-from-right duration-300">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold uppercase tracking-wider ml-1">Card Information</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="text"
                      required
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      value={cardNumber}
                      onChange={handleCardChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-patriotic-gold transition-colors font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      maxLength={5}
                      value={expiry}
                      onChange={handleExpiryChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-patriotic-gold transition-colors font-mono"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      required
                      placeholder="CVC"
                      maxLength={4}
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-patriotic-gold transition-colors font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold uppercase tracking-wider ml-1">Cardholder Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-patriotic-gold transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-patriotic-gold hover:bg-yellow-400 text-patriotic-navy font-black py-4 rounded-xl shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" /> Pay ${amount}
                </button>
                <button 
                  type="button"
                  onClick={() => setStep('amount')}
                  className="w-full text-center text-slate-500 text-sm mt-3 hover:text-white transition-colors"
                >
                  Back to Amount
                </button>
              </div>
            </form>
          )}

          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-12 animate-in fade-in duration-300">
              <div className="relative w-20 h-20 mb-6">
                 <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-patriotic-gold rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-white font-bold text-lg animate-pulse">Processing Payment...</p>
              <p className="text-slate-500 text-sm mt-2">Please do not close this window</p>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-8 animate-in zoom-in duration-500">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 text-green-500 mb-6 border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                <Check className="w-10 h-10" strokeWidth={3} />
              </div>
              <h3 className="text-3xl font-western text-white mb-2">Thank You!</h3>
              <p className="text-slate-300 text-lg mb-6">Your donation of <span className="text-patriotic-gold font-bold">${amount}</span> has been received.</p>
              <div className="bg-white/5 rounded-lg p-4 text-sm text-slate-400 mb-8 border border-white/5">
                <p>Transaction ID: <span className="font-mono text-white">TX-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span></p>
                <p className="mt-1">A receipt has been sent to your email.</p>
              </div>
              <button
                onClick={onClose}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl border border-white/10 transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Footer Trust Badges */}
        {step !== 'success' && (
          <div className="bg-[#020617] p-4 border-t border-white/5 flex justify-center items-center gap-4 grayscale opacity-50">
            <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Powered by Stripe</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
import { useState } from 'react';
import { ArrowLeft, Smartphone } from 'lucide-react';

interface PhoneNumberScreenProps {
  onSubmit: (phoneNumber: string) => void;
  onBack: () => void;
}

export function PhoneNumberScreen({ onSubmit, onBack }: PhoneNumberScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      onSubmit(countryCode + phoneNumber);
    }
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers.slice(0, 10);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition"
        >
          <ArrowLeft className="w-5 h-5 text-black" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
              <Smartphone className="w-10 h-10 text-black" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Enter Phone Number</h1>
            <p className="text-gray-400">We'll send you a verification code</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-2xl p-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Phone Number
              </label>
              <div className="flex gap-3">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                >
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                  <option value="+91">+91</option>
                  <option value="+86">+86</option>
                  <option value="+81">+81</option>
                </select>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
                  className="flex-1 px-4 py-3 text-xl border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="1234567890"
                  required
                />
              </div>
              {phoneNumber && phoneNumber.length < 10 && (
                <p className="text-sm text-red-500 mt-2">Phone number must be at least 10 digits</p>
              )}
            </div>

            <button
              type="submit"
              disabled={phoneNumber.length < 10}
              className="w-full bg-white text-black py-4 rounded-2xl font-semibold shadow-lg hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send Verification Code
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-6">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}

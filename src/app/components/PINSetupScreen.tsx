import { useState, useRef, useEffect } from 'react';
import { Lock } from 'lucide-react';

interface PINSetupScreenProps {
  onComplete: (pin: string) => void;
}

export function PINSetupScreen({ onComplete }: PINSetupScreenProps) {
  const [step, setStep] = useState<'setup' | 'confirm'>('setup');
  const [pin, setPin] = useState(['', '', '', '']);
  const [confirmPin, setConfirmPin] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const currentPin = step === 'setup' ? pin : confirmPin;
  const setCurrentPin = step === 'setup' ? setPin : setConfirmPin;

  useEffect(() => {
    // Focus first input when step changes
    inputRefs.current[0]?.focus();
  }, [step]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newPin = [...currentPin];
    newPin[index] = value.slice(-1);
    setCurrentPin(newPin);
    setError('');

    // Move to next input if value entered
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all fields filled
    if (newPin.every(digit => digit !== '') && index === 3) {
      setTimeout(() => handleSubmit(newPin), 300);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !currentPin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (pinValue: string[] = currentPin) => {
    if (!pinValue.every(digit => digit !== '')) return;

    if (step === 'setup') {
      setStep('confirm');
      setConfirmPin(['', '', '', '']);
    } else {
      // Verify PINs match
      const setupPinStr = pin.join('');
      const confirmPinStr = pinValue.join('');

      if (setupPinStr === confirmPinStr) {
        onComplete(setupPinStr);
      } else {
        setError('PINs do not match. Please try again.');
        setConfirmPin(['', '', '', '']);
        setTimeout(() => {
          inputRefs.current[0]?.focus();
        }, 100);
      }
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
            <Lock className="w-10 h-10 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {step === 'setup' ? 'Set Your PIN' : 'Confirm Your PIN'}
          </h1>
          <p className="text-gray-400">
            {step === 'setup' 
              ? 'Create a 4-digit PIN to secure your account' 
              : 'Enter your PIN again to confirm'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8">
          <div className="flex gap-4 justify-center mb-8">
            {currentPin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`w-14 h-16 text-center text-3xl font-bold border-2 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${
                  error ? 'border-red-500' : 'border-gray-300'
                }`}
              />
            ))}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          <button
            onClick={() => handleSubmit()}
            disabled={!currentPin.every(digit => digit !== '')}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 'setup' ? 'Continue' : 'Confirm PIN'}
          </button>
        </div>

        {step === 'setup' && (
          <p className="text-center text-gray-400 text-sm mt-6">
            You'll use this PIN to quickly access your account
          </p>
        )}
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from 'react';
import { Lock, Fingerprint } from 'lucide-react';

interface PINEntryScreenProps {
  onSuccess: () => void;
  storedPin: string;
  hasBiometric?: boolean;
}

export function PINEntryScreen({ onSuccess, storedPin, hasBiometric = true }: PINEntryScreenProps) {
  const [pin, setPin] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value) || isLocked) return;

    const newPin = [...pin];
    newPin[index] = value.slice(-1);
    setPin(newPin);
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
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (pinValue: string[] = pin) => {
    if (!pinValue.every(digit => digit !== '') || isLocked) return;

    const enteredPin = pinValue.join('');

    if (enteredPin === storedPin) {
      onSuccess();
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= 3) {
        setError('Too many failed attempts. Please try again later.');
        setIsLocked(true);
        setTimeout(() => {
          setIsLocked(false);
          setAttempts(0);
        }, 30000); // Lock for 30 seconds
      } else {
        setError(`Incorrect PIN. ${3 - newAttempts} attempts remaining.`);
      }

      setPin(['', '', '', '']);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  };

  const handleBiometric = () => {
    // Simulate biometric authentication
    setError('');
    const success = Math.random() > 0.2; // 80% success rate for demo

    setTimeout(() => {
      if (success) {
        onSuccess();
      } else {
        setError('Biometric authentication failed. Please try PIN.');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
            <Lock className="w-10 h-10 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-gray-400">Enter your PIN to continue</p>
        </div>

        <div className="bg-white rounded-2xl p-8 mb-6">
          <div className="flex gap-4 justify-center mb-6">
            {pin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                disabled={isLocked}
                className={`w-14 h-16 text-center text-3xl font-bold border-2 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition ${
                  error ? 'border-red-500' : 'border-gray-300'
                } ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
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
            disabled={!pin.every(digit => digit !== '') || isLocked}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLocked ? 'Locked' : 'Enter'}
          </button>
        </div>

        {hasBiometric && !isLocked && (
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-4">Or use biometric authentication</p>
            <button
              onClick={handleBiometric}
              className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto hover:bg-gray-200 transition shadow-lg"
            >
              <Fingerprint className="w-8 h-8 text-black" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

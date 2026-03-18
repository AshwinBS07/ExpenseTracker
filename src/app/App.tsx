import { useState, useEffect } from 'react';
import { LoginScreen } from '@/app/components/LoginScreen';
import { PhoneNumberScreen } from '@/app/components/PhoneNumberScreen';
import { OTPScreen } from '@/app/components/OTPScreen';
import { PINSetupScreen } from '@/app/components/PINSetupScreen';
import { PINEntryScreen } from '@/app/components/PINEntryScreen';
import { Dashboard } from '@/app/components/Dashboard';
import { AddTransaction } from '@/app/components/AddTransaction';
import { TransactionHistory } from '@/app/components/TransactionHistory';

type Screen = 'login' | 'phone' | 'otp' | 'pin-setup' | 'pin-entry' | 'dashboard' | 'add' | 'history';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface UserData {
  email: string;
  name: string;
  phoneNumber: string;
  pin: string;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [tempUserData, setTempUserData] = useState<Partial<UserData>>({});
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUserData = localStorage.getItem('userData');
    const savedTransactions = localStorage.getItem('transactions');

    if (savedUserData) {
      const user = JSON.parse(savedUserData);
      setUserData(user);
      setScreen('pin-entry');
    }

    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
  }, []);

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  const handleGoogleLogin = (email: string, name: string) => {
    setTempUserData({ email, name });
    setScreen('phone');
  };

  const handlePhoneSubmit = (phoneNumber: string) => {
    setTempUserData({ ...tempUserData, phoneNumber });
    setScreen('otp');
  };

  const handleOTPVerify = () => {
    setScreen('pin-setup');
  };

  const handlePINSetup = (pin: string) => {
    const newUserData: UserData = {
      email: tempUserData.email!,
      name: tempUserData.name!,
      phoneNumber: tempUserData.phoneNumber!,
      pin
    };
    setUserData(newUserData);
    localStorage.setItem('userData', JSON.stringify(newUserData));
    setScreen('dashboard');
  };

  const handlePINSuccess = () => {
    setScreen('dashboard');
  };

  const handleLogout = () => {
    setScreen('pin-entry');
  };

  const handleFullLogout = () => {
    setUserData(null);
    setTransactions([]);
    localStorage.removeItem('userData');
    localStorage.removeItem('transactions');
    setScreen('login');
  };

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString()
    };
    setTransactions([...transactions, newTransaction]);
    setScreen('dashboard');
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="size-full">
      {screen === 'login' && (
        <LoginScreen onGoogleLogin={handleGoogleLogin} />
      )}
      
      {screen === 'phone' && (
        <PhoneNumberScreen
          onSubmit={handlePhoneSubmit}
          onBack={handleFullLogout}
        />
      )}
      
      {screen === 'otp' && (
        <OTPScreen
          phoneNumber={tempUserData.phoneNumber!}
          onVerify={handleOTPVerify}
          onBack={() => setScreen('phone')}
        />
      )}
      
      {screen === 'pin-setup' && (
        <PINSetupScreen onComplete={handlePINSetup} />
      )}
      
      {screen === 'pin-entry' && userData && (
        <PINEntryScreen
          onSuccess={handlePINSuccess}
          storedPin={userData.pin}
          hasBiometric={true}
        />
      )}
      
      {screen === 'dashboard' && userData && (
        <Dashboard
          username={userData.name}
          transactions={transactions}
          onAddTransaction={() => setScreen('add')}
          onViewHistory={() => setScreen('history')}
          onLogout={handleLogout}
        />
      )}
      
      {screen === 'add' && (
        <AddTransaction
          onBack={() => setScreen('dashboard')}
          onAdd={handleAddTransaction}
        />
      )}
      
      {screen === 'history' && (
        <TransactionHistory
          transactions={transactions}
          onBack={() => setScreen('dashboard')}
          onDelete={handleDeleteTransaction}
        />
      )}
    </div>
  );
}
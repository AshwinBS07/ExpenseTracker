import { ArrowUpCircle, ArrowDownCircle, Wallet, Plus, History, TrendingUp } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface DashboardProps {
  username: string;
  transactions: Transaction[];
  onAddTransaction: () => void;
  onViewHistory: () => void;
  onLogout: () => void;
}

export function Dashboard({ username, transactions, onAddTransaction, onViewHistory, onLogout }: DashboardProps) {
  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = totalIncome - totalExpense;

  // Get recent transactions
  const recentTransactions = transactions.slice(-5).reverse();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white p-6 pb-32">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-gray-400 text-sm">Welcome back,</p>
            <h1 className="text-2xl font-bold">{username}</h1>
          </div>
          <button
            onClick={onLogout}
            className="text-sm bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Balance Card */}
      <div className="px-6 -mt-24 mb-6">
        <div className="bg-black text-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="w-5 h-5 text-gray-400" />
            <p className="text-gray-400 text-sm">Total Balance</p>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            ${balance.toFixed(2)}
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white text-black rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <ArrowDownCircle className="w-5 h-5 text-green-600" />
                <p className="text-green-600 text-sm">Income</p>
              </div>
              <p className="text-2xl font-bold text-green-700">${totalIncome.toFixed(2)}</p>
            </div>

            <div className="bg-white text-black rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <ArrowUpCircle className="w-5 h-5 text-red-600" />
                <p className="text-red-600 text-sm">Expenses</p>
              </div>
              <p className="text-2xl font-bold text-red-700">${totalExpense.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="px-6 mb-24">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-black">Recent Transactions</h3>
          <button
            onClick={onViewHistory}
            className="text-black text-sm font-medium flex items-center gap-1 hover:underline"
          >
            <History className="w-4 h-4" />
            View All
          </button>
        </div>

        <div className="bg-gray-50 rounded-2xl shadow-sm overflow-hidden">
          {recentTransactions.length === 0 ? (
            <div className="p-8 text-center">
              <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No transactions yet</p>
              <p className="text-gray-400 text-sm mt-1">Start tracking your finances</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {transaction.type === 'income' ? (
                        <ArrowDownCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <ArrowUpCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-black">{transaction.category}</p>
                      <p className="text-sm text-gray-500">{transaction.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-400">{transaction.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Transaction Button */}
      <div className="fixed bottom-6 left-0 right-0 px-6">
        <button
          onClick={onAddTransaction}
          className="w-full bg-black text-white py-4 rounded-2xl font-semibold shadow-lg hover:bg-gray-800 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Transaction
        </button>
      </div>
    </div>
  );
}
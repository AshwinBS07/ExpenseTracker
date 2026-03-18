import { useState } from 'react';
import { ArrowLeft, ArrowUpCircle, ArrowDownCircle, Filter, Trash2 } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
  onBack: () => void;
  onDelete: (id: string) => void;
}

export function TransactionHistory({ transactions, onBack, onDelete }: TransactionHistoryProps) {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = transactions
    .filter(t => filter === 'all' || t.type === filter)
    .reverse();

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white p-6 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold">Transaction History</h1>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-gray-400 text-xs mb-1">Total Income</p>
            <p className="text-xl font-bold">${totalIncome.toFixed(2)}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-gray-400 text-xs mb-1">Total Expense</p>
            <p className="text-xl font-bold">${totalExpense.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Filter */}
        <div className="bg-gray-100 rounded-2xl p-3 shadow-sm flex gap-2 mb-6">
          <div className="flex items-center gap-2 px-2 text-gray-400">
            <Filter className="w-4 h-4" />
          </div>
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
              filter === 'all'
                ? 'bg-black text-white'
                : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('income')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
              filter === 'income'
                ? 'bg-green-500 text-white'
                : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setFilter('expense')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
              filter === 'expense'
                ? 'bg-red-500 text-white'
                : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            Expenses
          </button>
        </div>

        {/* Transactions List */}
        {filteredTransactions.length === 0 ? (
          <div className="bg-gray-50 rounded-2xl p-12 text-center shadow-sm border border-gray-200">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">No transactions found</p>
            <p className="text-gray-400 text-sm mt-1">
              {filter !== 'all' ? `No ${filter} transactions` : 'Start adding transactions'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="bg-gray-50 rounded-2xl p-4 shadow-sm hover:shadow-md transition group border border-gray-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {transaction.type === 'income' ? (
                        <ArrowDownCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <ArrowUpCircle className="w-6 h-6 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-black">{transaction.category}</h3>
                        <p className={`font-bold text-lg whitespace-nowrap ${
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                        </p>
                      </div>
                      {transaction.description && (
                        <p className="text-sm text-gray-500 mb-2">{transaction.description}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-400">{transaction.date}</p>
                        <button
                          onClick={() => {
                            if (confirm('Delete this transaction?')) {
                              onDelete(transaction.id);
                            }
                          }}
                          className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
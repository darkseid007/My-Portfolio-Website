'use client';

import { useState } from 'react';

const TRANSACTIONS = [
  { id: '1', name: 'Stripe Payout — Freelance', category: 'Income', amount: '+$3,200.00', date: 'Dec 06', type: 'income' },
  { id: '2', name: 'AWS Cloud Infrastructure', category: 'Software', amount: '-$84.20', date: 'Dec 05', type: 'expense' },
  { id: '3', name: 'Figma Organization', category: 'Design', amount: '-$45.00', date: 'Dec 03', type: 'expense' },
  { id: '4', name: 'Consulting Retainer', category: 'Income', amount: '+$1,850.00', date: 'Dec 01', type: 'income' },
  { id: '5', name: 'Studio Workspace', category: 'Operations', amount: '-$420.00', date: 'Nov 29', type: 'expense' },
];

export function FinFlowDemo() {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const visibleTx =
    filter === 'all' ? TRANSACTIONS : TRANSACTIONS.filter((t) => t.type === filter);

  return (
    <div className="border border-[#1B2A4A]/20 bg-[#0F172A] text-[#F8FAFC] p-5 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#C66A45]">
            Interactive Preview
          </p>
          <h3 className="font-serif text-2xl text-white">FinFlow Personal Ledger</h3>
        </div>
        <div className="flex gap-2">
          {(['all', 'income', 'expense'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                filter === tab
                  ? 'bg-[#C66A45] text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <div className="border border-white/10 bg-white/[0.03] p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            Total Balance
          </p>
          <p className="mt-1 font-serif text-3xl text-white">$48,920.00</p>
        </div>
        <div className="border border-white/10 bg-white/[0.03] p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            Monthly Income
          </p>
          <p className="mt-1 font-serif text-3xl text-emerald-400">$5,050.00</p>
        </div>
        <div className="border border-white/10 bg-white/[0.03] p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            Savings Goal (Emergency)
          </p>
          <p className="mt-1 font-serif text-3xl text-[#C66A45]">78%</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="border border-white/10 bg-white/[0.02] divide-y divide-white/10">
        {visibleTx.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between px-4 py-3 text-sm"
          >
            <div>
              <p className="font-medium text-white">{tx.name}</p>
              <p className="font-mono text-[11px] text-white/50">
                {tx.category} · {tx.date}
              </p>
            </div>
            <span
              className={`font-mono text-xs ${
                tx.type === 'income' ? 'text-emerald-400' : 'text-white/85'
              }`}
            >
              {tx.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

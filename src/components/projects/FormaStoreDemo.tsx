'use client';

import { useState } from 'react';
import { ShoppingBag, Plus, Minus } from 'lucide-react';

const PRODUCTS = [
  { id: 'coat', name: 'Structured Wool Overcoat', category: 'Outerwear', price: 420 },
  { id: 'shirt', name: 'Heavyweight Poplin Shirt', category: 'Essentials', price: 165 },
  { id: 'trouser', name: 'Pleated Tailored Trouser', category: 'Tailoring', price: 240 },
];

export function FormaStoreDemo() {
  const [bag, setBag] = useState<Record<string, number>>({ coat: 1 });
  const [category, setCategory] = useState<string>('All');

  const filtered =
    category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  const totalItems = Object.values(bag).reduce((a, b) => a + b, 0);
  const totalPrice = PRODUCTS.reduce((sum, p) => sum + (bag[p.id] || 0) * p.price, 0);

  const updateQty = (id: string, delta: number) => {
    setBag((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3E0D9] pb-4">
        <div className="flex flex-wrap gap-2">
          {['All', 'Outerwear', 'Essentials', 'Tailoring'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                category === cat
                  ? 'bg-[#171717] text-[#F5F4F0]'
                  : 'bg-[#F5F4F0] text-[#77756F] hover:text-[#171717]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#171717]">
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>
            Bag ({totalItems}) — ${totalPrice}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div key={item.id} className="border border-[#E3E0D9] p-4 flex flex-col justify-between space-y-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#77756F]">
                {item.category}
              </p>
              <h4 className="mt-1 font-serif text-xl text-[#171717]">{item.name}</h4>
              <p className="mt-1 font-mono text-xs text-[#171717]">${item.price}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#E3E0D9] pt-3">
              <span className="font-mono text-[11px] text-[#77756F]">
                In Bag: {bag[item.id] || 0}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => updateQty(item.id, -1)}
                  aria-label={`Remove ${item.name}`}
                  className="p-1.5 border border-[#E3E0D9] hover:border-[#171717]"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => updateQty(item.id, 1)}
                  aria-label={`Add ${item.name}`}
                  className="p-1.5 border border-[#171717] bg-[#171717] text-white hover:bg-[#C66A45] hover:border-[#C66A45]"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

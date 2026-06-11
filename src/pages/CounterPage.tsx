import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export default function CounterPage() {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Simple Counter</h1>
        <p className="text-center text-gray-500 mb-8">Click the buttons to count up or down</p>

        <div
          className={clsx(
            'text-center text-7xl font-bold mb-8 transition-colors',
            count > 0 && 'text-indigo-600',
            count < 0 && 'text-rose-600',
            count === 0 && 'text-gray-800'
          )}
        >
          {count}
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={decrement}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-md transition-transform hover:scale-105 active:scale-95"
            aria-label="Decrement"
          >
            <Minus className="w-6 h-6" />
          </button>

          <button
            onClick={reset}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 shadow-md transition-transform hover:scale-105 active:scale-95"
            aria-label="Reset"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={increment}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white shadow-md transition-transform hover:scale-105 active:scale-95"
            aria-label="Increment"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}

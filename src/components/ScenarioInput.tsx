'use client';

import { useState } from 'react';

interface Props {
  onSubmit: (script: string) => void;
  isLoading?: boolean;
}

export default function ScenarioInput({ onSubmit, isLoading }: Props) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSubmit(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">参考シナリオ</label>
        <textarea
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="参考シナリオのスクリプトをここに貼り付けてください"
          className="w-full min-h-64 bg-gray-900 border border-gray-700 rounded-xl p-4 text-gray-200 text-sm leading-relaxed placeholder-gray-600 resize-y focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-colors"
          disabled={isLoading}
        />
        <div className="flex justify-between items-center text-xs text-gray-600">
          <span>参考シナリオを貼り付けて、構造・感情曲線を解析します</span>
          <span>{value.length.toLocaleString()} / 50,000</span>
        </div>
      </div>
      <button
        type="submit"
        disabled={!value.trim() || isLoading}
        className="self-end px-6 py-2.5 bg-amber-400 text-gray-950 font-bold rounded-lg text-sm hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? '解析中...' : '解析する →'}
      </button>
    </form>
  );
}

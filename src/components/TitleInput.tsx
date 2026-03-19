'use client';

import { useState } from 'react';

interface Props {
  onSubmit: (title: string) => void;
  isLoading?: boolean;
}

export default function TitleInput({ onSubmit, isLoading }: Props) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSubmit(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">新規シナリオタイトル</label>
        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="例：同僚に手柄を横取りされ続けた私が、社長プレゼンで逆転した話"
          className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-colors"
          disabled={isLoading}
          maxLength={200}
        />
        <div className="flex justify-between items-center text-xs text-gray-600">
          <span>解析した参考作を元に、新規シナリオを設計します</span>
          <span>{value.length} / 200</span>
        </div>
      </div>
      <button
        type="submit"
        disabled={!value.trim() || isLoading}
        className="self-end px-6 py-2.5 bg-amber-400 text-gray-950 font-bold rounded-lg text-sm hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? '生成中...' : 'シナリオを生成する →'}
      </button>
    </form>
  );
}

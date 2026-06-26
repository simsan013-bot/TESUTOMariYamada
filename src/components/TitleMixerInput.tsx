'use client';

import { useState } from 'react';

interface Props {
  onSubmit: (titles: string[]) => void;
  isLoading?: boolean;
}

export default function TitleMixerInput({ onSubmit, isLoading }: Props) {
  const [value, setValue] = useState('');

  const titles = value.split('\n').map(t => t.trim()).filter(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (titles.length >= 2) onSubmit(titles);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">タイトル一覧（1行に1本）</label>
        <textarea
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={'例：\n同僚に手柄を横取りされ続けた私が、社長プレゼンで逆転した話\n無能と罵られた新人が、たった一つの提案で部署を救った件\n陰口を叩かれていた私が、退職前に全社員の前で真実を暴露した'}
          className="w-full min-h-48 bg-gray-900 border border-gray-700 rounded-xl p-4 text-gray-200 text-sm leading-relaxed placeholder-gray-600 resize-y focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-colors"
          disabled={isLoading}
        />
        <div className="flex justify-between items-center text-xs text-gray-600">
          <span>タイトルを2本以上、1行ずつ入力してください</span>
          <span>{titles.length} 本</span>
        </div>
      </div>
      <button
        type="submit"
        disabled={titles.length < 2 || isLoading}
        className="self-end px-6 py-2.5 bg-amber-400 text-gray-950 font-bold rounded-lg text-sm hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'ミキシング中...' : 'タイトルをミックスする →'}
      </button>
    </form>
  );
}

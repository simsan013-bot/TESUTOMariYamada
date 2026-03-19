'use client';

import { AppStep } from '@/types';

interface Props {
  step: AppStep;
}

export default function StepIndicator({ step }: Props) {
  const isStep1 = step.startsWith('step1');
  const isStep2 = step.startsWith('step2');

  return (
    <div className="flex items-center gap-2 text-sm font-medium">
      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${
        isStep1
          ? 'border-amber-400 text-amber-400 bg-amber-400/10'
          : 'border-gray-600 text-gray-500'
      }`}>
        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${
          isStep1 ? 'bg-amber-400 text-gray-950' : 'bg-gray-700 text-gray-400'
        }`}>1</span>
        <span>解析</span>
      </div>
      <div className="w-8 h-px bg-gray-700" />
      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${
        isStep2
          ? 'border-amber-400 text-amber-400 bg-amber-400/10'
          : 'border-gray-600 text-gray-500'
      }`}>
        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${
          isStep2 ? 'bg-amber-400 text-gray-950' : 'bg-gray-700 text-gray-400'
        }`}>2</span>
        <span>生成</span>
      </div>
    </div>
  );
}

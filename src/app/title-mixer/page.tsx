'use client';

import { useCallback, useState } from 'react';
import { parseSections } from '@/lib/parseOutput';
import { useStream } from '@/hooks/useStream';
import TitleMixerInput from '@/components/TitleMixerInput';
import StreamingOutput from '@/components/StreamingOutput';
import SectionCard from '@/components/SectionCard';

type Step = 'input' | 'streaming' | 'done';

export default function TitleMixerPage() {
  const [step, setStep] = useState<Step>('input');
  const [sections, setSections] = useState<Record<string, string>>({});
  const { streamText, isStreaming, error, start, reset } = useStream();

  const handleMix = useCallback(async (titles: string[]) => {
    setStep('streaming');
    await start('/api/title-mixer', { titles }, (fullText) => {
      setSections(parseSections(fullText));
      setStep('done');
    });
  }, [start]);

  const handleReset = useCallback(() => {
    reset();
    setSections({});
    setStep('input');
  }, [reset]);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">
      <section className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-amber-400 text-gray-950 text-xs font-bold flex items-center justify-center">M</span>
          <h2 className="text-white font-bold text-lg">タイトルミキサー</h2>
        </div>
        <p className="text-gray-500 text-sm -mt-2">
          複数タイトルの要素を分解してシャッフルし、複数本の意味の通るタイトルに組み替えます。
        </p>

        {step === 'input' && (
          <TitleMixerInput onSubmit={handleMix} isLoading={isStreaming} />
        )}

        {step === 'streaming' && (
          <StreamingOutput text={streamText} isStreaming={isStreaming} />
        )}

        {error && step === 'streaming' && (
          <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400 text-sm">{error}</div>
        )}

        {step === 'done' && (
          <>
            <div className="grid grid-cols-1 gap-4">
              {Object.entries(sections).map(([title, body]) => (
                <SectionCard key={title} title={title} body={body} wide />
              ))}
            </div>
            <div className="flex justify-center pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 border border-gray-600 text-gray-400 rounded-lg text-sm hover:border-gray-500 hover:text-gray-300 transition-colors"
              >
                最初からやり直す
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

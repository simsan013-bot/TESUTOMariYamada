'use client';

import { useState, useCallback } from 'react';
import { AppState } from '@/types';
import { parseSections } from '@/lib/parseOutput';
import { useStream } from '@/hooks/useStream';
import ScenarioInput from '@/components/ScenarioInput';
import TitleInput from '@/components/TitleInput';
import StreamingOutput from '@/components/StreamingOutput';
import SectionCard from '@/components/SectionCard';

const INITIAL_STATE: AppState = {
  step: 'step1_input',
  referenceScript: '',
  analysis: null,
  newTitle: '',
  generation: null,
};

const STEP1_SECTIONS = ['登場人物整理', '構造分解', '感情曲線分析'];
const STEP2_WIDE_SECTIONS = ['感情カタルシス設計', '参考作との差別化ポイント'];

export default function Home() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const { streamText, isStreaming, error, start, reset } = useStream();

  const handleAnalyze = useCallback(async (script: string) => {
    setState(s => ({ ...s, step: 'step1_streaming', referenceScript: script }));
    await start('/api/analyze', { script }, (fullText) => {
      setState(s => ({
        ...s,
        step: 'step1_done',
        analysis: { rawText: fullText, sections: parseSections(fullText) },
      }));
    });
  }, [start]);

  const handleGenerate = useCallback(async (title: string) => {
    setState(s => ({ ...s, step: 'step2_streaming', newTitle: title }));
    await start('/api/generate', { title, analysisText: state.analysis?.rawText ?? '' }, (fullText) => {
      setState(s => ({
        ...s,
        step: 'step2_done',
        generation: { rawText: fullText, sections: parseSections(fullText) },
      }));
    });
  }, [start, state.analysis]);

  const handleReset = useCallback(() => {
    reset();
    setState(INITIAL_STATE);
  }, [reset]);

  const { step, analysis, generation } = state;

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">

      {/* STEP 1 */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-amber-400 text-gray-950 text-xs font-bold flex items-center justify-center">1</span>
          <h2 className="text-white font-bold text-lg">参考シナリオ解析</h2>
        </div>

        {step === 'step1_input' && (
          <ScenarioInput onSubmit={handleAnalyze} isLoading={isStreaming} />
        )}

        {(step === 'step1_streaming') && (
          <StreamingOutput text={streamText} isStreaming={isStreaming} />
        )}

        {error && step === 'step1_streaming' && (
          <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400 text-sm">{error}</div>
        )}

        {step === 'step1_done' && analysis && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {STEP1_SECTIONS.map(title => (
                <SectionCard
                  key={title}
                  title={title}
                  body={analysis.sections[title] ?? ''}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Divider between steps */}
      {(step !== 'step1_input' && step !== 'step1_streaming') && (
        <div className="border-t border-gray-800" />
      )}

      {/* STEP 2 */}
      {(step === 'step1_done' || step === 'step2_input' || step === 'step2_streaming' || step === 'step2_done') && (
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-amber-400 text-gray-950 text-xs font-bold flex items-center justify-center">2</span>
            <h2 className="text-white font-bold text-lg">新規シナリオ設計</h2>
          </div>

          {(step === 'step1_done' || step === 'step2_input') && (
            <TitleInput onSubmit={handleGenerate} isLoading={isStreaming} />
          )}

          {step === 'step2_streaming' && (
            <StreamingOutput text={streamText} isStreaming={isStreaming} />
          )}

          {error && step === 'step2_streaming' && (
            <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400 text-sm">{error}</div>
          )}

          {step === 'step2_done' && generation && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(generation.sections).map(([title, body]) => (
                  <SectionCard
                    key={title}
                    title={title}
                    body={body}
                    wide={STEP2_WIDE_SECTIONS.includes(title)}
                  />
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
      )}
    </main>
  );
}

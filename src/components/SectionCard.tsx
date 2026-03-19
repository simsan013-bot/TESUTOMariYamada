'use client';

interface Props {
  title: string;
  body: string;
  wide?: boolean;
}

export default function SectionCard({ title, body, wide }: Props) {
  return (
    <div className={`bg-gray-900 rounded-xl border border-gray-800 overflow-hidden ${wide ? 'col-span-full' : ''}`}>
      <div className="bg-amber-400/10 border-b border-amber-400/20 px-5 py-3">
        <h3 className="text-amber-400 font-bold text-sm tracking-wide">【{title}】</h3>
      </div>
      <div className="p-5">
        <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{body}</p>
      </div>
    </div>
  );
}

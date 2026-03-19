import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'シナリオ最適化AI',
  description: '感情曲線最適化と逆転劇構造再設計を専門とするシナリオ構築AI',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="bg-gray-950 text-gray-100 min-h-screen antialiased">
        <header className="sticky top-0 z-10 border-b border-gray-800 bg-gray-950/90 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-white font-bold tracking-tight">シナリオ最適化AI</h1>
              <p className="text-gray-500 text-xs mt-0.5">感情曲線最適化 / 逆転劇構造再設計</p>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}

import { anthropic } from '@/lib/anthropic';
import { TITLE_MIXER_SYSTEM_PROMPT, buildTitleMixerUserMessage } from '@/lib/prompts';

export async function POST(req: Request) {
  const { titles } = await req.json();

  if (!Array.isArray(titles) || titles.some(t => typeof t !== 'string')) {
    return new Response(JSON.stringify({ error: 'タイトル一覧が必要です' }), { status: 400 });
  }

  const cleaned = titles.map(t => t.trim()).filter(Boolean);

  if (cleaned.length < 2) {
    return new Response(JSON.stringify({ error: 'タイトルを2本以上入力してください' }), { status: 400 });
  }

  if (cleaned.length > 30) {
    return new Response(JSON.stringify({ error: 'タイトルは30本以下にしてください' }), { status: 400 });
  }

  if (cleaned.some(t => t.length > 200)) {
    return new Response(JSON.stringify({ error: '1本のタイトルが長すぎます（上限：200文字）' }), { status: 400 });
  }

  const stream = anthropic.messages.stream({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    system: TITLE_MIXER_SYSTEM_PROMPT,
    messages: [{ role: 'user', content: buildTitleMixerUserMessage(cleaned) }],
  });

  const readable = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      try {
        for await (const event of stream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            const chunk = `data: ${JSON.stringify({ text: event.delta.text })}\n\n`;
            controller.enqueue(encoder.encode(chunk));
          }
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      } catch (err) {
        const msg = err instanceof Error ? err.message : '不明なエラー';
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: msg })}\n\n`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-store',
      'X-Accel-Buffering': 'no',
    },
  });
}

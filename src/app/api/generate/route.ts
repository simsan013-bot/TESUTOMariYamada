import { anthropic } from '@/lib/anthropic';
import { SYSTEM_PROMPT, buildGenerationUserMessage } from '@/lib/prompts';

export async function POST(req: Request) {
  const { title, analysisText } = await req.json();

  if (!title || typeof title !== 'string') {
    return new Response(JSON.stringify({ error: 'タイトルが必要です' }), { status: 400 });
  }

  if (!analysisText || typeof analysisText !== 'string') {
    return new Response(JSON.stringify({ error: '解析テキストが必要です' }), { status: 400 });
  }

  if (analysisText.length > 20000) {
    return new Response(JSON.stringify({ error: '解析テキストが長すぎます' }), { status: 400 });
  }

  const stream = anthropic.messages.stream({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: buildGenerationUserMessage(title, analysisText) }],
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

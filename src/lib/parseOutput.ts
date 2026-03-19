export function parseSections(text: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const regex = /【([^】]+)】([\s\S]*?)(?=【[^】]+】|$)/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    const title = match[1].trim();
    const body = match[2].trim();
    sections[title] = body;
  }
  return sections;
}

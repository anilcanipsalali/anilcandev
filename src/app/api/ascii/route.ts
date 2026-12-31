import figlet from 'figlet';
import standard from 'figlet/importable-fonts/Standard.js';
import { NextResponse } from 'next/server';

const MAX_LENGTH = 50;

figlet.parseFont('Standard', standard);

export async function GET(request: Request) {
  const text = new URL(request.url).searchParams.get('text')?.trim();

  if (!text) {
    return new NextResponse('Usage: ascii [text]', { status: 400 });
  }

  if (text.length > MAX_LENGTH) {
    return new NextResponse(
      `Text is too long. The limit is ${MAX_LENGTH} characters.`,
      { status: 400 },
    );
  }

  const art = figlet.textSync(text, { font: 'Standard' });

  if (!art.trim()) {
    return new NextResponse('These characters cannot be drawn.', {
      status: 400,
    });
  }

  return new NextResponse(art);
}

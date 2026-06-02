import { NextResponse } from 'next/server';
import { callMcpTool } from '@/lib/mcpClient';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    const result = await callMcpTool("get_history", { limit });

    if (result.isError) {
      return NextResponse.json({ error: (result.content as any[])[0].text }, { status: 500 });
    }

    const data = JSON.parse((result.content as any[])[0].text);
    return NextResponse.json({ success: true, data });
  } catch (error: unknown) {
    console.error("History API Error:", error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

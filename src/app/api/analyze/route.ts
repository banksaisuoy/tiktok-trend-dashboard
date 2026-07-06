import { NextResponse } from 'next/server';
import FirecrawlApp from '@mendable/firecrawl-js';
import { createClient } from '@supabase/supabase-js';
// กำหนด Schema สำหรับให้ LLM Extract ข้อมูลออกมาเป็นโครงสร้าง JSON
const extractSchema = {
  type: "object",
  properties: {
    productName: { type: "string" },
    category: { type: "string" },
    views: { type: "number" },
    likes: { type: "number" },
    comments: { type: "number" },
    shares: { type: "number" },
    positiveSentimentPercentage: { type: "number" },
    keywords: {
      type: "array",
      items: { type: "string" }
    },
    trendingScore: { type: "number" }
  },
  required: ["productName", "category", "views", "likes", "comments", "positiveSentimentPercentage", "keywords", "trendingScore"]
};

export async function POST(req: Request) {
  try {
    const { url, keyword } = await req.json();
    
    if (!url && !keyword) {
      return NextResponse.json({ error: 'Please provide url or keyword' }, { status: 400 });
    }

    // Initialize Firecrawl app
    // Required: FIRECRAWL_API_KEY in .env
    const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY || 'dummy_key_for_build' });
    
    let targetUrl = url;

    // 1. Search (ถ้ามีการใส่ Keyword แต่ไม่มี URL)
    // หากเป็นการค้นหา Keyword ให้รวบรวมข้อมูลผ่าน Search Engine แทนเพื่อหลีกเลี่ยงการโดนแบนจาก TikTok
    if (!url && keyword) {
      targetUrl = `https://html.duckduckgo.com/html/?q=site:tiktok.com+${encodeURIComponent(keyword)}`;
    }

    // 2. Scrape & Agent Extract
    // ใช้ Firecrawl ดึงข้อมูลและวิเคราะห์จากหน้า Search Results (DuckDuckGo/Google)
    // Ensure accurate typing for scrape parameters, or ignore if library gets mismatched types.
    const scrapeOptions = {
      formats: ['json'],
      jsonOptions: {
        schema: extractSchema,
        prompt: `Analyze the search results for the keyword '${keyword}'. Extract product details, deduce UGC engagement metrics based on the search snippets (estimate views/likes/comments), and calculate a trending score out of 10.`
      }
    } as unknown as Parameters<typeof app.scrapeUrl>[1];
    const scrapeResult = await app.scrapeUrl(targetUrl, scrapeOptions) as { success?: boolean; json?: unknown; error?: string };

    console.log("Firecrawl ScrapeResult:", JSON.stringify(scrapeResult, null, 2));
    if (!scrapeResult || !scrapeResult.success || !scrapeResult.json) {
      return NextResponse.json({ error: `Scrape failed: ${scrapeResult.error || JSON.stringify(scrapeResult)}` }, { status: 500 });
    }

    const data = scrapeResult.json;

    // บันทึกประวัติลง Supabase โดยตรง (แก้ปัญหา Vercel Serverless ไม่สามารถรัน MCP Child Process ได้)
    try {
      const supabase = createClient(
        process.env.SUPABASE_URL || "",
        process.env.SUPABASE_ANON_KEY || ""
      );

      const { error: dbError } = await supabase
        .from('search_history')
        .insert([{
          keyword: keyword || targetUrl,
          category: (data as Record<string, unknown>).category || "Uncategorized",
          trending_score: (data as Record<string, unknown>).trendingScore || 0,
          status: "Success",
          raw_data: data || {}
        }]);

      if (dbError) {
        throw new Error(dbError.message);
      }
    } catch (dbError: unknown) {
      console.error("Database Insertion Failed:", dbError);
      return NextResponse.json({ error: `Database insertion failed: ${dbError instanceof Error ? dbError.message : 'Unknown Error'}` }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      sourceUrl: targetUrl,
      data: data
    });

  } catch (error) {
    console.error("Firecrawl Error:", error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

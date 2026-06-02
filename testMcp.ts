import { callMcpTool } from './src/lib/mcpClient.js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

async function test() {
  try {
    console.log("Calling MCP Tool...");
    const res = await callMcpTool("record_history", {
      keyword: "test",
      category: "test",
      trending_score: 5,
      status: "Success",
      data: {}
    });
    console.log("Result:", JSON.stringify(res, null, 2));
  } catch (e) {
    console.error("Caught error:", e);
  }
}
test();

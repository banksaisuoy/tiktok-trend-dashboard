import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import path from "path";

export async function callMcpTool(toolName: string, args: Record<string, unknown> | undefined) {
  // สร้าง Client Transport แบบ Stdio ไปยัง Supabase MCP Server
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [path.resolve(process.cwd(), "supabase-mcp/index.js")],
    env: {
      ...process.env,
      SUPABASE_URL: process.env.SUPABASE_URL || "",
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || ""
    }
  });

  const client = new Client({
    name: "nextjs-api-client",
    version: "1.0.0"
  }, {
    capabilities: {}
  });

  try {
    await client.connect(transport);
    
    // เรียกใช้งาน Tool ที่ต้องการ
    const result = await client.callTool({
      name: toolName,
      arguments: args
    });
    
    return result;
  } catch (error) {
    console.error(`MCP Tool ${toolName} Error:`, error);
    throw error;
  } finally {
    // ปิดการเชื่อมต่อเมื่อทำงานเสร็จ
    await transport.close();
  }
}

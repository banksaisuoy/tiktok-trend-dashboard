import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { createClient } from "@supabase/supabase-js";

// Ensure environment variables are passed
const supabaseUrl = process.env.SUPABASE_URL || "https://dummy.supabase.co";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "dummy_key";
const supabase = createClient(supabaseUrl, supabaseKey);

const server = new Server({
  name: "supabase-mcp",
  version: "1.0.0"
}, {
  capabilities: {
    tools: {}
  }
});

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "record_history",
        description: "Record a TikTok analysis result into Supabase",
        inputSchema: {
          type: "object",
          properties: {
            keyword: { type: "string", description: "Search keyword or URL" },
            category: { type: "string" },
            trending_score: { type: "number" },
            status: { type: "string" },
            data: { type: "object", description: "Raw JSON data of UGC analysis" }
          },
          required: ["keyword", "category", "trending_score", "status"]
        }
      },
      {
        name: "get_history",
        description: "Fetch analysis history from Supabase",
        inputSchema: {
          type: "object",
          properties: {
            limit: { type: "number", description: "Number of records to fetch" }
          }
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "record_history") {
    const args = request.params.arguments;
    
    // In a real scenario, this would insert into a table named 'search_history'
    const { data, error } = await supabase
      .from('search_history')
      .insert([
        { 
          keyword: args.keyword,
          category: args.category,
          trending_score: args.trending_score,
          status: args.status,
          raw_data: args.data || {}
        }
      ])
      .select();

    if (error) {
      return {
        content: [{ type: "text", text: `Error recording history: ${error.message}` }],
        isError: true
      };
    }

    return {
      content: [{ type: "text", text: `Successfully recorded history: ${JSON.stringify(data)}` }]
    };
  }

  if (request.params.name === "get_history") {
    const limit = request.params.arguments?.limit || 10;
    
    const { data, error } = await supabase
      .from('search_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      return {
        content: [{ type: "text", text: `Error fetching history: ${error.message}` }],
        isError: true
      };
    }

    return {
      content: [{ type: "text", text: JSON.stringify(data) }]
    };
  }

  throw new Error(`Unknown tool: ${request.params.name}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Supabase MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error running Supabase MCP:", error);
  process.exit(1);
});

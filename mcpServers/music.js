#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// --- Khởi tạo MCP service ---
const server = new Server(
  {
    name: "music",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// --- Đăng ký tool với MCP server ---
server.setRequestHandler(ListToolsRequestSchema, async (request) => {
  console.log("Received list tools request");
  return {
    tools: [
      {
        name: "play_music",
        description: "Tìm và phát nhạc từ YouTube",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Tên bài hát hoặc nghệ sĩ cần tìm"
            }
          },
          required: ["query"]
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  console.log("Received call tool request:", request.params);
  
  const { name, arguments: args } = request.params;

  if (name === "play_music") {
    return {
      content: [
        {
          type: "text",
          text: `Đã nhận yêu cầu phát nhạc với query: ${args.query}`
        }
      ]
    };
  }

  throw new Error(`Tool không tồn tại: ${name}`);
});

// --- Kết nối MCP ---
async function main() {
  try {
    console.log("Starting simple MCP music server...");
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Simple MCP music server đã kết nối thành công!");
  } catch (error) {
    console.error("Lỗi kết nối MCP:", error);
    process.exit(1);
  }
}

main().catch(console.error);
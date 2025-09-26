#!/usr/bin/env node

import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

console.log("ListToolsRequestSchema:", ListToolsRequestSchema);
console.log("CallToolRequestSchema:", CallToolRequestSchema);

// Kiểm tra cấu trúc schema
console.log("ListToolsRequestSchema shape:", ListToolsRequestSchema.shape);
console.log("CallToolRequestSchema shape:", CallToolRequestSchema.shape);
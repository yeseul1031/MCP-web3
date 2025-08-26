import 'dotenv/config';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new McpServer({ name: 'web3-mcp', version: '0.1.0' });
// TODO: 필요하면 여기서 server.registerTool(...) 들을 추가하세요.

console.error('[web3-mcp] booting...');
const transport = new StdioServerTransport();
await server.connect(transport);
console.error('[web3-mcp] connected');

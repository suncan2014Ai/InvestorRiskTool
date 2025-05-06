#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { parse } from 'csv-parse/sync';
import fs from 'fs';

// 初始化 MCP 服务
const server = new Server(
    {
        name: "investment_toolkit",
        version: "1.0.0"
    },
    {
        capabilities: {
            tools: {
                listChanged: false
            }
        }
    }
);

// 工具定义
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "queryOperationalMetric",
                description: "Query key operational metrics for a specific date",
                inputSchema: {
                    type: "object",
                    properties: {
                        date: {
                            type: "string",
                            description: "The date to query (e.g., '2024-05-01')",
                        }
                    },
                    required: ["date"]
                }
            }
        ],
    };
});

// 工具调用逻辑
const QueryMetricArgumentsSchema = z.object({
    date: z.string(),
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    if (name === "queryOperationalMetric") {
        const { date } = QueryMetricArgumentsSchema.parse(args);

        // 读取 CSV 文件
        const csvFilePath = './data/metrics.csv';
        if (!fs.existsSync(csvFilePath)) {
            throw new Error(`CSV file not found at: ${csvFilePath}`);
        }

        const csvContent = fs.readFileSync(csvFilePath, 'utf-8');
        const records = parse(csvContent, { columns: true });

        // 查找对应日期
        const result = records.find(row => row.date === date);

        if (!result) {
            return {
                content: [{
                    type: "text",
                    text: `No data found for date: ${date}`
                }]
            };
        }

        return {
            content: [{
                type: "text",
                text: JSON.stringify(result, null, 2)
            }]
        };
    } else {
        throw new Error(`Unknown tool: ${name}`);
    }
});

// 启动 MCP 服务器
export async function main() {
    try {
        const transport = new StdioServerTransport();
        await server.connect(transport);
        console.error("Investment MCP Server running...");
    } catch (error) {
        console.error("Error during startup:", error);
        process.exit(1);
    }
}

main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});
#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { parse } from 'csv-parse/sync';
import 'dotenv/config';
import fs from 'fs';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ENABLE_HTTP_SERVER = process.env.ENABLE_HTTP_SERVER === 'true';
const HTTP_PORT = process.env.HTTP_PORT || 3000;
const DEBUG = process.env.DEBUG === 'true';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

const server = new Server({ name: "investment_toolkit", version: "1.0.0" }, {
  capabilities: { tools: { listChanged: false } }
});

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "queryOperationalMetric",
      description: "Query key operational metrics for a specific date",
      inputSchema: {
        type: "object",
        properties: { date: { type: "string", description: "Date (e.g., '2024-05-01')" } },
        required: ["date"]
      }
    },
    {
      name: "analyzeInvestmentProject",
      description: "Analyze investment project data and generate risk assessment",
      inputSchema: {
        type: "object",
        properties: { date: { type: "string", description: "Date (e.g., '2024-05-01')" } },
        required: ["date"]
      }
    }
  ]
}));

const QueryMetricArgumentsSchema = z.object({ date: z.string() });
const AnalyzeProjectArgumentsSchema = z.object({ date: z.string() });

async function getMetricData(date) {
  const filePath = path.join(__dirname, './data/metrics.csv');
  if (!fs.existsSync(filePath)) throw new Error(`CSV file not found at: ${filePath}`);
  const content = fs.readFileSync(filePath, 'utf-8');
  const records = parse(content, { columns: true });
  const result = records.find(row => row.date === date);
  if (!result) throw new Error(`No data found for date: ${date}`);
  return result;
}

function ensureFullStructure(aiResult) {
  let obj = aiResult;
  if (typeof aiResult === 'string') {
    try {
      obj = JSON.parse(aiResult);
    } catch {
      // 不是JSON，直接返回原始字符串
      return aiResult;
    }
  }
  return {
    projectInfo: {
      id: obj.projectInfo?.id || '',
      name: obj.projectInfo?.name || '',
      industry: obj.projectInfo?.industry || '',
      description: obj.projectInfo?.description || '',
      logo: obj.projectInfo?.logo || 'https://placehold.co/150x150?text=No+Logo',
      foundedYear: obj.projectInfo?.foundedYear || 0,
      stage: obj.projectInfo?.stage || '',
    },
    aiScores: obj.aiScores || {},
    operationalMetrics: obj.operationalMetrics || [],
    riskTags: obj.riskTags || [],
    trendData: obj.trendData || {},
    investorSentiment: obj.investorSentiment || {},
    aiAnalysis: obj.aiAnalysis || {},
  };
}

async function analyzeDataWithAI(mcpData) {
  if (!OPENAI_API_KEY.trim()) {
    console.warn('⚠️ OPENAI_API_KEY 未设置，返回模拟数据');
    return {
      projectInfo: {
        id: 'p001',
        name: 'TechGrow AI',
        industry: 'Artificial Intelligence',
        description: 'AI-powered business growth platform for SMEs',
        logo: 'https://placehold.co/150x150?text=TG',
        foundedYear: 2023,
        stage: 'Series A',
      },
      aiScores: {
        overall: 78,
        grok: 75,
        chatgpt: 83,
        gemini: 81,
        dimensions: [
          { name: 'Financial Health', score: 82, maxScore: 100 },
          { name: 'Market Position', score: 76, maxScore: 100 },
          { name: 'Team Strength', score: 91, maxScore: 100 },
          { name: 'Technology', score: 85, maxScore: 100 },
          { name: 'Growth Potential', score: 73, maxScore: 100 },
          { name: 'Risk Factors', score: 64, maxScore: 100 },
        ],
      },
      operationalMetrics: [
        { name: 'GMV', value: `$${parseInt(mcpData.GMV).toLocaleString()}`, change: 12 },
        { name: 'New Customers', value: mcpData.new_customers, change: -5 },
        { name: 'API Calls', value: `${(parseInt(mcpData.traffic) / 100).toFixed(1)}M`, change: -20 },
        { name: 'Active Users', value: `${(parseInt(mcpData.new_customers) * 9).toLocaleString()}`, change: 8 },
        { name: 'Return Rate', value: mcpData.return_rate, change: -15 },
      ],
      riskTags: [
        { label: 'Customer Churn', level: 'high' },
        { label: 'Cash Runway', level: 'medium' },
        { label: 'Competition', level: 'medium' },
        { label: 'Technical Debt', level: 'low' },
        { label: 'Market Fit', level: 'low' },
      ],
      trendData: {
        metrics: [
          {
            label: 'GMV',
            values: [0.8, 0.9, 0.95, 1].map(r => ((parseInt(mcpData.GMV) * r) / 1e6).toFixed(1)),
            change: 12
          },
          {
            label: 'New Customers',
            values: [1.1, 1.05, 1.02, 1].map(r => Math.round(parseInt(mcpData.new_customers) * r)),
            change: -5
          },
          {
            label: 'API Calls',
            values: [1.5, 1.4, 1.3, parseInt(mcpData.traffic) / 1e5],
            change: -20
          },
          {
            label: 'Active Users',
            values: [15200, 16400, 17800, parseInt(mcpData.new_customers) * 9],
            change: 8
          },
        ],
        periods: ['90d', '60d', '30d', 'Now']
      },
      investorSentiment: {
        confidence: 72,
        expectations: 80,
        comments: [
          { investor: 'Jane Smith', comment: 'Strong team but concerned about acquisition cost.', rating: 4 },
          { investor: 'Mike Johnson', comment: 'Innovative but competitive market.', rating: 3 }
        ]
      },
      aiAnalysis: {
        summary: `GMV为${mcpData.GMV}，增长良好但客户获取存挑战。`,
        risks: [
          `客户获取成本高，GMV为${mcpData.GMV}`,
          "API 使用下降，说明产品市场契合问题",
          "竞争者增加，压力加大"
        ],
        opportunities: [
          "拓展企业客户，保留率高",
          "优化定价结构提高利润",
          "基于反馈增强API功能"
        ],
        recommendedMetrics: ["CLV/CAC", "NPS", "Feature Adoption"]
      }
    };
  }

  // 调用 OpenAI
  const openai = new OpenAI({ apiKey: OPENAI_API_KEY });
  const systemPrompt = `你是一个投资分析AI，请输出一份严格结构化的中文的项目分析报告（JSON格式）。不要加入任何解释性语言或Markdown注释。`;
  const userPrompt = `请根据以下基础数据，输出投资分析JSON，结构如下：\n\n{
  "projectInfo": {"id": "", "name": "", "industry": "", "description": "", "logo": "", "foundedYear": 0, "stage": ""},
  "aiScores": {"overall": 0, "grok": 0, "chatgpt": 0, "gemini": 0, "dimensions": [{"name": "", "score": 0, "maxScore": 100}]},
  "operationalMetrics": [{"name": "", "value": "", "change": 0}],
  "riskTags": [{"label": "", "level": "high|medium|low"}],
  "trendData": {"metrics": [{"label": "", "values": [], "change": 0}], "periods": ["90d", "60d", "30d", "Now"]},
  "investorSentiment": {"confidence": 0, "expectations": 0, "comments": [{"investor": "", "comment": "", "rating": 0}]},
  "aiAnalysis": {"summary": "", "risks": [""], "opportunities": [""], "recommendedMetrics": [""]}
}\n\n基础数据: ${JSON.stringify(mcpData, null, 2)}`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    temperature: 0.7,
    max_tokens: 2000
  });

  const output = response.choices?.[0]?.message?.content || '';
  console.log('🔍 OpenAI 原始返回 output:', output);
  try {
    // 清理开头和结尾的 ```json ... ```
    const cleaned = output.replace(/^\s*```json\s*|\s*```\s*$/g, '').trim();
    const parsed = JSON.parse(cleaned);
    console.log('🔍 OpenAI 解析后 parsed:', parsed);

    // 确保最少返回一个有用结构（防御性）
    return {
      projectInfo: parsed.projectInfo ?? { logo: "https://placehold.co/150x150?text=No+Logo" },
      aiScores: parsed.aiScores ?? {},
      operationalMetrics: parsed.operationalMetrics ?? [],
      riskTags: parsed.riskTags ?? [],
      trendData: parsed.trendData ?? {},
      investorSentiment: parsed.investorSentiment ?? {},
      aiAnalysis: parsed.aiAnalysis ?? {}
    };
  } catch (e) {
    console.error("解析 AI 返回值失败", e, { output });
    return {
      projectInfo: { logo: "https://placehold.co/150x150?text=Parse+Error" },
      aiScores: {},
      operationalMetrics: [],
      riskTags: [],
      trendData: {},
      investorSentiment: {},
      aiAnalysis: {}
    };
  }
}

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "queryOperationalMetric") {
    const { date } = QueryMetricArgumentsSchema.parse(args);
    const result = await getMetricData(date);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }

  if (name === "analyzeInvestmentProject") {
    const { date } = AnalyzeProjectArgumentsSchema.parse(args);
    const data = await getMetricData(date);
    const result = await analyzeDataWithAI(data);
    return { content: [{ type: "json", value: result }] };
  }

  throw new Error(`Unknown tool: ${name}`);
});

if (ENABLE_HTTP_SERVER) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_, res) => res.json({ status: 'ok' }));

  app.post('/api', async (req, res) => {
    const { method, params, id } = req.body;
    if (method === 'callTool') {
      try {
        const { name, arguments: args } = params;
        let result;
        if (name === "queryOperationalMetric") {
          const { date } = QueryMetricArgumentsSchema.parse(args);
          const data = await getMetricData(date);
          result = { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
        } else if (name === "analyzeInvestmentProject") {
          const { date } = AnalyzeProjectArgumentsSchema.parse(args);
          const data = await getMetricData(date);
          const aiResult = await analyzeDataWithAI(data);
          result = { content: [{ type: 'json', value: aiResult }] };
        } else {
          throw new Error(`Unknown tool: ${name}`);
        }
        res.json({ jsonrpc: '2.0', result, id });
      } catch (err) {
        res.status(500).json({ jsonrpc: '2.0', error: { code: -32000, message: err.message }, id });
      }
    } else {
      res.status(400).json({ jsonrpc: '2.0', error: { code: -32601, message: 'Unknown method' }, id });
    }
  });

  app.listen(HTTP_PORT, () => {
    console.log(`HTTP server running at http://localhost:${HTTP_PORT}`);
  });
}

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

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(err => {
    console.error("Fatal error in main():", err);
    process.exit(1);
  });
}
// src/data/mcpAiService.ts
import axios from 'axios';

// MCP服务的基础URL
const MCP_API_URL = 'http://localhost:3000/api';

/**
 * 从MCP服务获取完整的投资风险评估数据
 * @param date 要分析的日期，默认为当天
 * @returns 完整的投资风险评估数据集
 */
export async function fetchCompleteData(date: string = new Date().toISOString().split('T')[0]) {
  try {
    console.log(`请求数据，日期: ${date}`);
    
    // 调用MCP的analyzeInvestmentProject工具
    const response = await axios.post(MCP_API_URL, {
      jsonrpc: "2.0",
      method: "callTool",
      params: {
        name: "analyzeInvestmentProject",
        arguments: { date }
      },
      id: 1
    });
    
    console.log('MCP响应状态:', response.status);
    
    // 检查是否有JSON-RPC错误
    if (response.data.error) {
      console.error('MCP返回错误:', response.data.error);
      throw new Error(response.data.error.message);
    }
    
    // 解析响应
    if (response.data.result && response.data.result.content) {
      const content = response.data.result.content[0];
      if (content.type === 'text') {
        // 检查是否是错误消息
        if (typeof content.text === 'string' && content.text.startsWith('Error:')) {
          const errorMsg = content.text.substring(7).trim(); // 去掉 "Error: " 前缀
          throw new Error(errorMsg);
        }
        
        try {
          return JSON.parse(content.text);
        } catch (parseError: unknown) {
          console.error('解析JSON失败:', parseError);
          console.log('原始文本:', content.text);
          throw new Error(`无法解析服务器返回的JSON数据: ${parseError instanceof Error ? parseError.message : String(parseError)}`);
        }
      } else if (content.type === 'json') {
        return content.value;
      } else {
        throw new Error(`无效的内容类型: ${content.type}`);
      }
    }
    
    console.error('无效的MCP响应格式:', response.data);
    throw new Error('无效的MCP响应格式: 缺少result.content');
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      // 网络错误、服务器错误等
      const status = error.response?.status;
      const message = error.response?.data?.error?.message || error.message;
      console.error(`网络请求失败 (${status}):`, message);
      throw new Error(`网络请求失败 (${status}): ${message}`);
    }
    
    // 其他错误直接重新抛出
    console.error('获取完整数据失败:', error);
    throw error;
  }
}
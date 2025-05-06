// src/context/DataContext.tsx
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { fetchCompleteData } from '../data/mcpAiService';
import * as mockData from '../data/mockData';

// 数据上下文类型
interface DataContextType {
  loading: boolean;
  error: string | null;
  data: typeof mockData;
  refreshData: (date?: string) => Promise<void>;
}

// 创建上下文
const DataContext = createContext<DataContextType | undefined>(undefined);

// 数据提供者组件
export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // 初始化为mockData
  const [data, setData] = useState<typeof mockData>(mockData);

  // 获取数据的函数 - 实现日期回退机制
  const fetchData = async (date?: string) => {
    // 首先尝试用户指定的日期，或者当前日期
    let targetDate = date || new Date().toISOString().split('T')[0];
    let attempts = 0;
    const maxAttempts = 10; // 最多尝试往前查找10天
    
    setLoading(true);
    setError(null);
    
    while (attempts < maxAttempts) {
      try {
        console.log(`尝试获取日期 ${targetDate} 的数据...`);
        
        // 从MCP服务获取完整数据（已包含AI处理）
        const completeData = await fetchCompleteData(targetDate);
        
        // 成功获取数据，更新状态
        setData(completeData);
        console.log(`成功获取到日期 ${targetDate} 的数据`);
        
        setLoading(false);
        return; // 成功获取数据，退出函数
      } catch (err: any) {
        console.error(`获取日期 ${targetDate} 的数据失败:`, err);
        
        // 检查是否是"未找到数据"错误
        if (err.message && (
          err.message.includes('No data found for date') || 
          err.message.includes('未找到日期') ||
          err.message.includes('找不到')
        )) {
          attempts++;
          if (attempts < maxAttempts) {
            // 尝试前一天的日期
            const prevDate = new Date(targetDate);
            prevDate.setDate(prevDate.getDate() - 1);
            targetDate = prevDate.toISOString().split('T')[0];
            console.log(`日期 ${targetDate} 无数据，尝试前一天: ${targetDate}`);
            continue; // 继续下一次尝试
          }
        }
        
        // 如果不是日期问题或已达到最大尝试次数，设置错误并退出循环
        setError(`获取数据失败: ${err.message}`);
        setLoading(false);
        return;
      }
    }
    
    // 如果全部尝试都失败了
    setError(`尝试了${maxAttempts}天的数据，但都没有找到可用数据`);
    setLoading(false);
  };

  // 组件挂载时获取数据
  useEffect(() => {
    fetchData(); // 使用当前日期开始尝试
  }, []);

  return (
    <DataContext.Provider value={{ loading, error, data, refreshData: fetchData }}>
      {children}
    </DataContext.Provider>
  );
};

// 使用数据的Hook
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData必须在DataProvider内部使用');
  }
  return context;
}
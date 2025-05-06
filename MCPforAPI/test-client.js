import { parse } from 'csv-parse/sync';
import fs from 'fs';

// 模拟工具调用逻辑
async function queryOperationalMetric(date) {
  // 读取 CSV 文件
  const csvFilePath = './data/metrics.csv';
  if (!fs.existsSync(csvFilePath)) {
    throw new Error(`CSV 文件未找到: ${csvFilePath}`);
  }

  const csvContent = fs.readFileSync(csvFilePath, 'utf-8');
  const records = parse(csvContent, { columns: true });

  // 查找对应日期
  const result = records.find(row => row.date === date);

  if (!result) {
    return `未找到日期 ${date} 的数据`;
  }

  return result;
}

// 执行查询
async function main() {
  try {
    const result = await queryOperationalMetric("2024-05-01");
    console.log("查询结果:");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("查询出错:", error);
  }
}

main(); 
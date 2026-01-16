import { createClient, Client } from '@libsql/client';

let db: Client | null = null;

export function getDb(): Client {
  if (!db) {
    db = createClient({
      url: process.env.DATABASE_URL || 'file:local.db',
      authToken: process.env.DATABASE_AUTH_TOKEN,
    });
  }
  return db;
}

// 模型价格表 - 存储每个模型每百万token的费用
export interface ModelPrice {
  id?: number;
  model_name: string;
  input_price: number;  // 输入每百万token的价格
  output_price: number; // 输出每百万token的价格
  created_at?: string;
  updated_at?: string;
}

// 套餐表 - 记录套餐的支付金额
export interface Package {
  id?: number;
  provider_name: string;
  monthly_price?: number;  // 月付价格
  min_deposit?: number;    // 最低充值
  is_official?: boolean;
  is_unstable?: boolean;
  created_at?: string;
  updated_at?: string;
}

// 模型分组倍率表 - 记录不同模型分组的价格倍率
export interface ModelGroupMultiplier {
  id?: number;
  group_name: string;
  input_multiplier: number;  // 输入价格倍率
  output_multiplier: number; // 输出价格倍率
  created_at?: string;
  updated_at?: string;
}

// 初始化数据库表
export async function initDatabase() {
  const client = getDb();

  // 创建模型价格表
  await client.execute(`
    CREATE TABLE IF NOT EXISTS model_prices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      model_name TEXT NOT NULL UNIQUE,
      input_price REAL NOT NULL,
      output_price REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 创建套餐表
  await client.execute(`
    CREATE TABLE IF NOT EXISTS packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      provider_name TEXT NOT NULL UNIQUE,
      monthly_price REAL,
      min_deposit REAL,
      is_official INTEGER DEFAULT 0,
      is_unstable INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 创建模型分组倍率表
  await client.execute(`
    CREATE TABLE IF NOT EXISTS model_group_multipliers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_name TEXT NOT NULL UNIQUE,
      input_multiplier REAL NOT NULL,
      output_multiplier REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log('Database tables initialized successfully');
}

import { initDatabase } from './db';
import {
  createModelPrice,
  createPackage,
  createModelGroupMultiplier,
  getAllModelPrices,
  getAllPackages,
  getAllModelGroupMultipliers
} from './db-operations';
import { providers } from './data';

// 初始化数据库并填充初始数据
export async function seedDatabase() {
  try {
    // 初始化表结构
    await initDatabase();

    // 检查是否已有数据
    const existingPrices = await getAllModelPrices();
    const existingPackages = await getAllPackages();
    const existingMultipliers = await getAllModelGroupMultipliers();

    // 如果已有数据，跳过填充
    if (existingPrices.length > 0 || existingPackages.length > 0 || existingMultipliers.length > 0) {
      console.log('Database already contains data, skipping seed');
      return;
    }

    // 填充模型分组倍率数据
    const modelGroups = [
      { group_name: 'general', input_multiplier: 1, output_multiplier: 1 },
      { group_name: 'claude-code', input_multiplier: 2, output_multiplier: 3 },
      { group_name: 'codex', input_multiplier: 5, output_multiplier: 5 },
      { group_name: 'gemini', input_multiplier: 1.5, output_multiplier: 1.5 },
      { group_name: 'claude-sonnet-4-5', input_multiplier: 3, output_multiplier: 10 },
      { group_name: 'claude-sonnet-4-5-20250929', input_multiplier: 3, output_multiplier: 10 },
      { group_name: 'claude-sonnet-4-5-20250929-thinking', input_multiplier: 3, output_multiplier: 10 },
      { group_name: 'claude-haiku-4-5-20251001', input_multiplier: 0.5, output_multiplier: 1 },
      { group_name: 'claude-haiku-4-5-20251001-thinking', input_multiplier: 0.5, output_multiplier: 1 },
      { group_name: 'claude-opus-4-5-20251101', input_multiplier: 10, output_multiplier: 30 },
      { group_name: 'claude-opus-4-5-20251101-thinking', input_multiplier: 10, output_multiplier: 30 },
    ];

    for (const group of modelGroups) {
      await createModelGroupMultiplier(group);
    }
    console.log(`Seeded ${modelGroups.length} model group multipliers`);

    // 填充套餐数据
    for (const provider of providers) {
      await createPackage({
        provider_name: provider.name,
        monthly_price: provider.monthlyPrice,
        min_deposit: provider.minDeposit,
        is_official: provider.isOfficial || false,
        is_unstable: provider.isUnstable || false,
      });
    }
    console.log(`Seeded ${providers.length} packages`);

    // 填充基础模型价格（使用第一个provider的价格作为基准）
    const baseProvider = providers[0];
    for (const [modelName, rates] of Object.entries(baseProvider.prices)) {
      await createModelPrice({
        model_name: modelName,
        input_price: rates.input,
        output_price: rates.output,
      });
    }
    console.log(`Seeded ${Object.keys(baseProvider.prices).length} model prices`);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// 如果直接运行此文件，执行seed
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('Seed completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}

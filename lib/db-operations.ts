import { getDb, ModelPrice, Package, ModelGroupMultiplier } from './db';

// ==================== 模型价格操作 ====================

export async function createModelPrice(modelPrice: Omit<ModelPrice, 'id' | 'created_at' | 'updated_at'>) {
  const db = getDb();
  const result = await db.execute({
    sql: `INSERT INTO model_prices (model_name, input_price, output_price) 
          VALUES (?, ?, ?)`,
    args: [modelPrice.model_name, modelPrice.input_price, modelPrice.output_price]
  });
  return result;
}

export async function getModelPrice(modelName: string): Promise<ModelPrice | null> {
  const db = getDb();
  const result = await db.execute({
    sql: 'SELECT * FROM model_prices WHERE model_name = ?',
    args: [modelName]
  });
  return result.rows[0] as ModelPrice | null;
}

export async function getAllModelPrices(): Promise<ModelPrice[]> {
  const db = getDb();
  const result = await db.execute('SELECT * FROM model_prices ORDER BY model_name');
  return result.rows as ModelPrice[];
}

export async function updateModelPrice(modelName: string, updates: Partial<Omit<ModelPrice, 'id' | 'model_name' | 'created_at' | 'updated_at'>>) {
  const db = getDb();
  const setParts: string[] = [];
  const args: any[] = [];

  if (updates.input_price !== undefined) {
    setParts.push('input_price = ?');
    args.push(updates.input_price);
  }
  if (updates.output_price !== undefined) {
    setParts.push('output_price = ?');
    args.push(updates.output_price);
  }

  if (setParts.length === 0) return;

  setParts.push('updated_at = CURRENT_TIMESTAMP');
  args.push(modelName);

  const result = await db.execute({
    sql: `UPDATE model_prices SET ${setParts.join(', ')} WHERE model_name = ?`,
    args
  });
  return result;
}

export async function deleteModelPrice(modelName: string) {
  const db = getDb();
  const result = await db.execute({
    sql: 'DELETE FROM model_prices WHERE model_name = ?',
    args: [modelName]
  });
  return result;
}

// ==================== 套餐操作 ====================

export async function createPackage(pkg: Omit<Package, 'id' | 'created_at' | 'updated_at'>) {
  const db = getDb();
  const result = await db.execute({
    sql: `INSERT INTO packages (provider_name, monthly_price, min_deposit, is_official, is_unstable) 
          VALUES (?, ?, ?, ?, ?)`,
    args: [
      pkg.provider_name,
      pkg.monthly_price ?? null,
      pkg.min_deposit ?? null,
      pkg.is_official ? 1 : 0,
      pkg.is_unstable ? 1 : 0
    ]
  });
  return result;
}

export async function getPackage(providerName: string): Promise<Package | null> {
  const db = getDb();
  const result = await db.execute({
    sql: 'SELECT * FROM packages WHERE provider_name = ?',
    args: [providerName]
  });
  const row = result.rows[0];
  if (!row) return null;
  
  return {
    ...row,
    is_official: Boolean(row.is_official),
    is_unstable: Boolean(row.is_unstable)
  } as Package;
}

export async function getAllPackages(): Promise<Package[]> {
  const db = getDb();
  const result = await db.execute('SELECT * FROM packages ORDER BY provider_name');
  return result.rows.map(row => ({
    ...row,
    is_official: Boolean(row.is_official),
    is_unstable: Boolean(row.is_unstable)
  })) as Package[];
}

export async function updatePackage(providerName: string, updates: Partial<Omit<Package, 'id' | 'provider_name' | 'created_at' | 'updated_at'>>) {
  const db = getDb();
  const setParts: string[] = [];
  const args: any[] = [];

  if (updates.monthly_price !== undefined) {
    setParts.push('monthly_price = ?');
    args.push(updates.monthly_price);
  }
  if (updates.min_deposit !== undefined) {
    setParts.push('min_deposit = ?');
    args.push(updates.min_deposit);
  }
  if (updates.is_official !== undefined) {
    setParts.push('is_official = ?');
    args.push(updates.is_official ? 1 : 0);
  }
  if (updates.is_unstable !== undefined) {
    setParts.push('is_unstable = ?');
    args.push(updates.is_unstable ? 1 : 0);
  }

  if (setParts.length === 0) return;

  setParts.push('updated_at = CURRENT_TIMESTAMP');
  args.push(providerName);

  const result = await db.execute({
    sql: `UPDATE packages SET ${setParts.join(', ')} WHERE provider_name = ?`,
    args
  });
  return result;
}

export async function deletePackage(providerName: string) {
  const db = getDb();
  const result = await db.execute({
    sql: 'DELETE FROM packages WHERE provider_name = ?',
    args: [providerName]
  });
  return result;
}

// ==================== 模型分组倍率操作 ====================

export async function createModelGroupMultiplier(multiplier: Omit<ModelGroupMultiplier, 'id' | 'created_at' | 'updated_at'>) {
  const db = getDb();
  const result = await db.execute({
    sql: `INSERT INTO model_group_multipliers (group_name, input_multiplier, output_multiplier) 
          VALUES (?, ?, ?)`,
    args: [multiplier.group_name, multiplier.input_multiplier, multiplier.output_multiplier]
  });
  return result;
}

export async function getModelGroupMultiplier(groupName: string): Promise<ModelGroupMultiplier | null> {
  const db = getDb();
  const result = await db.execute({
    sql: 'SELECT * FROM model_group_multipliers WHERE group_name = ?',
    args: [groupName]
  });
  return result.rows[0] as ModelGroupMultiplier | null;
}

export async function getAllModelGroupMultipliers(): Promise<ModelGroupMultiplier[]> {
  const db = getDb();
  const result = await db.execute('SELECT * FROM model_group_multipliers ORDER BY group_name');
  return result.rows as ModelGroupMultiplier[];
}

export async function updateModelGroupMultiplier(groupName: string, updates: Partial<Omit<ModelGroupMultiplier, 'id' | 'group_name' | 'created_at' | 'updated_at'>>) {
  const db = getDb();
  const setParts: string[] = [];
  const args: any[] = [];

  if (updates.input_multiplier !== undefined) {
    setParts.push('input_multiplier = ?');
    args.push(updates.input_multiplier);
  }
  if (updates.output_multiplier !== undefined) {
    setParts.push('output_multiplier = ?');
    args.push(updates.output_multiplier);
  }

  if (setParts.length === 0) return;

  setParts.push('updated_at = CURRENT_TIMESTAMP');
  args.push(groupName);

  const result = await db.execute({
    sql: `UPDATE model_group_multipliers SET ${setParts.join(', ')} WHERE group_name = ?`,
    args
  });
  return result;
}

export async function deleteModelGroupMultiplier(groupName: string) {
  const db = getDb();
  const result = await db.execute({
    sql: 'DELETE FROM model_group_multipliers WHERE group_name = ?',
    args: [groupName]
  });
  return result;
}

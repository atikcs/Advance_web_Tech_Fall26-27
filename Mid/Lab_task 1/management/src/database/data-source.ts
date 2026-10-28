import 'reflect-metadata';
import 'dotenv/config';

import { DataSource } from 'typeorm';
import { Product } from '../products/entities/product.entity.js';
import { Employee } from '../employees/entities/employee.entity.js';
import { CreateProductAndEmployeeTables1710000000000 } from './migrations/1710000000000-CreateProductAndEmployeeTables.js';

export const AppDataSource = new DataSource({
  type: 'postgres',

  host: process.env.DB_HOST ?? 'localhost',

  port: Number(process.env.DB_PORT ?? 5432),

  username: process.env.DB_USERNAME ?? 'postgres',

  password: process.env.DB_PASSWORD ?? 'postgres',

  database: process.env.DB_DATABASE ?? 'shop_inventory_lab',

  entities: [Product, Employee],

  migrations: [CreateProductAndEmployeeTables1710000000000],

  synchronize: false,
});
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { ProductsModule } from './products/products.module.js';
import { EmployeesModule } from './employees/employees.module.js';

import { Product } from './products/entities/product.entity.js';
import { Employee } from './employees/entities/employee.entity.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],

      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,

        host: config.get<string>('DB_HOST', 'localhost'),

        port: Number(config.get<string>('DB_PORT', '5432')),

        username: config.get<string>('DB_USERNAME', 'postgres'),

        password: config.get<string>('DB_PASSWORD', 'postgres'),

        database: config.get<string>(
          'DB_DATABASE',
          'shop_inventory_lab',
        ),

        entities: [Product, Employee],

        migrations: ['dist/database/migrations/*.js'],

        synchronize: false,

        logging: config.get<string>('DB_LOGGING', 'false') === 'true',
      }),
    }),

    ProductsModule,
    EmployeesModule,
  ],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {}
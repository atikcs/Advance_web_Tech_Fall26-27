import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Injectable()
export class ProductsService {
  constructor(@InjectRepository(Product) private readonly products: Repository<Product>) {}
  create(dto: CreateProductDto) { const product = this.products.create(dto); return this.products.save(product); }
  findAll() { return this.products.find({ order: { id: 'ASC' } }); }
  async findOne(id: number) { const product = await this.products.findOneBy({ id }); if (!product) throw new NotFoundException(`Product with ID ${id} not found`); return product; }
  async update(id: number, dto: UpdateProductDto) { const product = await this.findOne(id); Object.assign(product, dto); return this.products.save(product); }
  async remove(id: number) { const product = await this.findOne(id); await this.products.remove(product); return { message: `Product with ID ${id} deleted successfully`, deletedProduct: product }; }
}

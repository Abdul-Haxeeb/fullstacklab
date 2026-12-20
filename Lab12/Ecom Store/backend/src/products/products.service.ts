import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database.module';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(private db: DatabaseService) {}

  async getAllProducts() {
    const result = await this.db.pool.query(
      `SELECT id, name, price::float, category, image, description, rating::float, reviews
       FROM products ORDER BY id`,
    );
    return result.rows;
  }

  async addProduct(product: CreateProductDto) {
    const result = await this.db.pool.query(
      `INSERT INTO products (name, price, category, image, description)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (name) DO NOTHING
       RETURNING id, name, price::float, category, image, description, rating::float, reviews`,
      [product.name.trim(), product.price, product.category, product.image || '', product.description || ''],
    );
    if (!result.rowCount) {
      throw new ConflictException('A product with that name already exists');
    }
    return { message: 'Product added successfully', product: result.rows[0] };
  }

  async deleteProduct(id: number) {
    const result = await this.db.pool.query('DELETE FROM products WHERE id = $1', [id]);
    if (!result.rowCount) {
      throw new NotFoundException('Product not found');
    }
    return { message: 'Product deleted successfully' };
  }
}

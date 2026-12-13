import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database.module';
import { AddCartItemDto } from './dto/add-cart-item.dto';

@Injectable()
export class CartService {
  constructor(private db: DatabaseService) {}

  async getCart(cartId: string) {
    const result = await this.db.pool.query(
      `SELECT c.id, p.name AS "productName", p.price::float, p.image, c.quantity
       FROM cart_items c JOIN products p ON p.id = c.product_id
       WHERE c.cart_id = $1 ORDER BY c.id`,
      [cartId],
    );
    const items = result.rows;
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { items, total: Number(total.toFixed(2)) };
  }

  async addToCart(cartId: string, item: AddCartItemDto) {
    // Look up the price in PostgreSQL instead of trusting the browser.
    const product = await this.db.pool.query(
      'SELECT id, name, price::float FROM products WHERE name = $1',
      [item.productName],
    );
    if (!product.rowCount) {
      throw new NotFoundException('Product not found');
    }

    const result = await this.db.pool.query(
      `INSERT INTO cart_items (cart_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (cart_id, product_id)
       DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity
       RETURNING id, quantity`,
      [cartId, product.rows[0].id, item.quantity],
    );
    return {
      message: 'Item added to cart',
      item: { ...result.rows[0], productName: item.productName, price: product.rows[0].price },
    };
  }

  async updateQuantity(cartId: string, id: number, quantity: number) {
    const result = await this.db.pool.query(
      'UPDATE cart_items SET quantity = $1 WHERE cart_id = $2 AND id = $3',
      [quantity, cartId, id],
    );
    if (!result.rowCount) {
      throw new NotFoundException('Cart item not found');
    }
    return { message: 'Quantity updated' };
  }

  async removeFromCart(cartId: string, id: number) {
    const result = await this.db.pool.query(
      'DELETE FROM cart_items WHERE cart_id = $1 AND id = $2',
      [cartId, id],
    );
    if (!result.rowCount) {
      throw new NotFoundException('Cart item not found');
    }
    return { message: 'Item removed from cart' };
  }
}

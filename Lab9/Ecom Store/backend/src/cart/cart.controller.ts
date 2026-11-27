import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { StoreKeyGuard } from '../common/store-key.guard';

@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  @Get()
  getCart() {
    return this.cartService.getCart();
  }

  @Post()
  @UseGuards(StoreKeyGuard)
  addToCart(@Body() item: AddCartItemDto) {
    return this.cartService.addToCart(item);
  }

  @Delete(':id')
  @UseGuards(StoreKeyGuard)
  removeFromCart(@Param('id', ParseIntPipe) id: number) {
    return this.cartService.removeFromCart(id);
  }
}

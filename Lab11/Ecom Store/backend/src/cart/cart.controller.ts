import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { randomUUID } from 'node:crypto';
import { Request } from 'express';
import { isUUID } from 'class-validator';
import { CartService } from './cart.service';
import { AddCartItemDto, QuantityDto } from './dto/add-cart-item.dto';
import { StoreKeyGuard } from '../common/store-key.guard';

@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  private getCartId(request: Request): string {
    const id = request.cookies.cartId;
    if (isUUID(id, '4')) return id;

    const newId = randomUUID();
    request.res.cookie('cartId', newId, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
    return newId;
  }

  @Get()
  getCart(@Req() request: Request) {
    return this.cartService.getCart(this.getCartId(request));
  }

  @Post()
  @UseGuards(StoreKeyGuard)
  addToCart(@Req() request: Request, @Body() item: AddCartItemDto) {
    return this.cartService.addToCart(this.getCartId(request), item);
  }

  @Patch(':id')
  @UseGuards(StoreKeyGuard)
  updateQuantity(
    @Req() request: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() item: QuantityDto,
  ) {
    return this.cartService.updateQuantity(this.getCartId(request), id, item.quantity);
  }

  @Delete(':id')
  @UseGuards(StoreKeyGuard)
  removeFromCart(@Req() request: Request, @Param('id', ParseIntPipe) id: number) {
    return this.cartService.removeFromCart(this.getCartId(request), id);
  }
}

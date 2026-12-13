import { DatabaseModule } from './database.module';
import {
  MiddlewareConsumer,
  Module,
  NestModule,
} from '@nestjs/common';

import { ProductsModule } from './products/products.module';
import { AuthModule } from './auth/auth.module';
import { CartModule } from './cart/cart.module';
import { RequestLoggerMiddleware } from './common/request-logger.middleware';

@Module({
  imports: [DatabaseModule, ProductsModule, AuthModule, CartModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes('*');
  }
}

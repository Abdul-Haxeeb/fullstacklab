import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class StoreKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const storeKey = request.headers['x-store-key'];

    if (storeKey !== 'demo-store-key') {
      throw new UnauthorizedException('A valid store key is required');
    }

    return true;
  }
}

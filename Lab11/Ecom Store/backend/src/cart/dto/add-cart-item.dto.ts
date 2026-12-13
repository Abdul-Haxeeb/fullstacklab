import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class QuantityDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(9999)
  quantity: number;
}

export class AddCartItemDto extends QuantityDto {
  @IsString()
  @IsNotEmpty()
  productName: string;
}

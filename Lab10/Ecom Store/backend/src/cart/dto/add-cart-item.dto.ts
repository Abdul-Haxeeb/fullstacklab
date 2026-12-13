import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class AddCartItemDto {
  @IsString()
  @IsNotEmpty()
  productName: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(9999)
  quantity: number;
}

import {
  IsNumber,
  Matches,
  Max,
  IsIn,
  IsString,
  IsNotEmpty,
  Min,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  name: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Max(99999999.99)
  @Min(0)
  price: number;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Chains', 'Hand Chains', 'Rings', 'Bracelets', 'Grooming'])
  category: string;

  @IsOptional()
  @IsString()
  @Matches(/^https?:\/\//i)
  image?: string;

  @IsOptional()
  @IsString()
  description?: string;
}

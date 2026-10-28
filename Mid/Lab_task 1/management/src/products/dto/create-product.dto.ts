import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsString, Min, MinLength, MaxLength } from 'class-validator';

export class CreateProductDto {
  @IsString() @MinLength(1) @MaxLength(150) name: string;
  @IsString() @MinLength(1) @MaxLength(100) category: string;
  @Type(() => Number) @IsNumber() @Min(0) price: number;
  @Type(() => Number) @IsInt() @Min(0) quantity: number;
}

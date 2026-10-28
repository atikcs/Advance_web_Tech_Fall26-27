import { Type } from 'class-transformer';
import { IsEmail, IsInt, IsOptional, IsString, MaxLength, Min, MinLength } from 'class-validator';
export class UpdateEmployeeDto {
  @IsOptional() @IsString() @MinLength(1) @MaxLength(150) name?: string;
  @IsOptional() @IsEmail() @MaxLength(200) email?: string;
  @IsOptional() @IsString() @MinLength(5) @MaxLength(30) phone?: string;
  @IsOptional() @IsString() @MinLength(1) @MaxLength(255) password?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(18) age?: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(0) yearsOfWorking?: number;
}

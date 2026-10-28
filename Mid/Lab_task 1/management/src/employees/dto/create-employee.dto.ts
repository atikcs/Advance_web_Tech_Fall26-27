import { Type } from 'class-transformer';
import { IsEmail, IsInt, IsString, MaxLength, Min, MinLength } from 'class-validator';
export class CreateEmployeeDto {
  @IsString() @MinLength(1) @MaxLength(150) name: string;
  @IsEmail() @MaxLength(200) email: string;
  @IsString() @MinLength(5) @MaxLength(30) phone: string;
  @IsString() @MinLength(1) @MaxLength(255) password: string;
  @Type(() => Number) @IsInt() @Min(18) age: number;
  @Type(() => Number) @IsInt() @Min(0) yearsOfWorking: number;
}

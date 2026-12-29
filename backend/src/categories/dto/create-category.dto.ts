import {
    IsArray,
    IsBoolean,
    IsNotEmpty,
    IsOptional,
    IsString,
    ValidateNested,
    IsEnum,
    IsInt,
    Min,
  } from "class-validator";
  
  import { Type } from "class-transformer";
  
  enum CategoryFieldType {
    TEXT = "TEXT",
    NUMBER = "NUMBER",
    CURRENCY = "CURRENCY",
    SELECT = "SELECT",
    DATE = "DATE",
    CHECKBOX = "CHECKBOX",
  }
  
  class CreateCategoryFieldOptionDto {
    @IsString()
    @IsNotEmpty()
    label: string;
  
    @IsString()
    @IsNotEmpty()
    value: string;
  
    @IsOptional()
    @IsInt()
    @Min(0)
    sortOrder?: number;
  }
  
  class CreateCategoryFieldDto {
    @IsString()
    @IsNotEmpty()
    label: string;
  
    @IsString()
    @IsNotEmpty()
    key: string;
  
    @IsEnum(CategoryFieldType)
    type: CategoryFieldType;
  
    @IsOptional()
    @IsString()
    placeholder?: string;
  
    @IsOptional()
    @IsBoolean()
    isRequired?: boolean;
  
    @IsOptional()
    @IsInt()
    @Min(0)
    sortOrder?: number;
  
    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateCategoryFieldOptionDto)
    options?: CreateCategoryFieldOptionDto[];
  }
  
  export class CreateCategoryDto {
    @IsString()
    @IsNotEmpty()
    name: string;
  
    @IsString()
    @IsNotEmpty()
    slug: string;
  
    @IsOptional()
    @IsString()
    description?: string;
  
    @IsOptional()
    @IsString()
    icon?: string;
  
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

     @IsOptional()
    @IsBoolean()
    recurring?: boolean;
  
    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateCategoryFieldDto)
    fields?: CreateCategoryFieldDto[];
  }
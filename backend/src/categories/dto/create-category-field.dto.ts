import {
    IsArray,
    IsBoolean,
    IsEnum,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Min,
  } from "class-validator";
  
  export enum CategoryFieldType {
    TEXT = "TEXT",
    NUMBER = "NUMBER",
    CURRENCY = "CURRENCY",
    SELECT = "SELECT",
    DATE = "DATE",
    CHECKBOX = "CHECKBOX",
  }
  
  export class CreateCategoryFieldDto {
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
    options?: {
      label: string;
      value: string;
      sortOrder?: number;
    }[];
  }
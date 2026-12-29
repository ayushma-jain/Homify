import {
  IsBoolean,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
  IsEnum,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

import { Type } from 'class-transformer';

enum RecurringFrequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export class CreateRecurringRuleDto {
  @IsEnum(RecurringFrequency)
  frequency: RecurringFrequency;

  @IsOptional()
  @IsInt()
  @Min(1)
  interval?: number;

  @IsDateString()
  startDate: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}

export class CreateHouseholdItemDto {
  @IsUUID()
  @IsNotEmpty()
  categoryId: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  /**
   * Dynamic category field values.
   *
   * Example:
   * {
   *   "bill_type": "electricity",
   *   "provider": "Tata Power",
   *   "bill_amount": 2500,
   *   "due_date": "2026-10-10"
   * }
   */
  @IsObject()
  values: Record<string, unknown>;

  /**
   * Whether this household item should recur.
   */
  @IsOptional()
  @IsBoolean()
  recurring?: boolean;

  /**
   * Required when recurring = true.
   */
  @IsOptional()
  @ValidateNested()
  @Type(() => CreateRecurringRuleDto)
  recurringRule?: CreateRecurringRuleDto;
}

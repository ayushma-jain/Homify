import {
  IsBoolean,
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

export class UpdateRecurringRuleDto {
  @IsOptional()
  @IsEnum(RecurringFrequency)
  frequency?: RecurringFrequency;

  @IsOptional()
  @IsInt()
  @Min(1)
  interval?: number;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}

export class UpdateHouseholdItemDto {
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  /**
   * Dynamic category field values.
   *
   * Only supplied values will be processed by the service.
   */
  @IsOptional()
  @IsObject()
  values?: Record<string, unknown>;

  /**
   * Enable / disable recurrence.
   */
  @IsOptional()
  @IsBoolean()
  recurring?: boolean;

  /**
   * Recurring rule configuration.
   */
  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateRecurringRuleDto)
  recurringRule?: UpdateRecurringRuleDto;
}

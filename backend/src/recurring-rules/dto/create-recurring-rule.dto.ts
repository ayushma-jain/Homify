import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  Min,
} from 'class-validator';

export enum RecurringFrequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export class CreateRecurringRuleDto {
  @IsEnum(RecurringFrequency)
  frequency: RecurringFrequency;

  /**
   * Repeat every N units.
   *
   * DAILY + 1    = every day
   * WEEKLY + 1   = every week
   * MONTHLY + 1  = every month
   * MONTHLY + 3  = every 3 months
   */
  @IsOptional()
  @IsInt()
  @Min(1)
  interval?: number;

  /**
   * Date from which recurrence starts.
   */
  @IsDateString()
  startDate: string;

  /**
   * Optional date after which recurrence stops.
   */
  @IsOptional()
  @IsDateString()
  endDate?: string;
}

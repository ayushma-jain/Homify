
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateRecurringRuleDto } from './dto/create-recurring-rule.dto';
import { UpdateRecurringRuleDto } from './dto/update-recurring-rule.dto';

@Injectable()
export class RecurringRulesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // GET RULE BY HOUSEHOLD ITEM
  async findByHouseholdItem(
    userId: string,
    householdItemId: string,
  ) {
    const item = await this.prisma.householdItem.findFirst({
      where: {
        id: householdItemId,
        userId,
        deletedAt: null,
      },
    });

    if (!item) {
      throw new NotFoundException('Household item not found.');
    }

    return this.prisma.recurringRule.findFirst({
      where: {
        itemId: householdItemId,
      },
    });
  }

  // GET SINGLE RULE
  async findOne(
    userId: string,
    ruleId: string,
  ) {
    const rule = await this.prisma.recurringRule.findFirst({
      where: {
        id: ruleId,
        item: {
          userId,
          deletedAt: null,
        },
      },
      include: {
        item: true,
      },
    });

    if (!rule) {
      throw new NotFoundException('Recurring rule not found.');
    }

    return rule;
  }

  // CREATE RULE
  async create(
    userId: string,
    householdItemId: string,
    dto: CreateRecurringRuleDto,
  ) {
    const item = await this.prisma.householdItem.findFirst({
      where: {
        id: householdItemId,
        userId,
        deletedAt: null,
      },
    });

    if (!item) {
      throw new NotFoundException('Household item not found.');
    }

    const existing = await this.prisma.recurringRule.findFirst({
      where: {
        itemId: householdItemId,
      },
    });

    if (existing) {
      throw new ConflictException(
        'Recurring rule already exists for this household item.',
      );
    }

    const startDate = new Date(dto.startDate);

    const endDate = dto.endDate
      ? new Date(dto.endDate)
      : null;

    if (endDate && endDate < startDate) {
      throw new BadRequestException(
        'endDate cannot be before startDate.',
      );
    }

    return this.prisma.recurringRule.create({
      data: {
        itemId: householdItemId,
        frequency: dto.frequency,
        interval: dto.interval ?? 1,
        startDate,
        endDate,
        isActive: true,
      },
      include: {
        item: true,
      },
    });
  }

  // UPDATE RULE
  async update(
    userId: string,
    ruleId: string,
    dto: UpdateRecurringRuleDto,
  ) {
    const rule = await this.findOne(userId, ruleId);

    const startDate = dto.startDate !== undefined
      ? new Date(dto.startDate)
      : rule.startDate;

    const endDate = dto.endDate !== undefined
      ? (dto.endDate ? new Date(dto.endDate) : null)
      : rule.endDate;

    if (endDate && endDate < startDate) {
      throw new BadRequestException(
        'endDate cannot be before startDate.',
      );
    }

    return this.prisma.recurringRule.update({
      where: {
        id: ruleId,
      },
      data: {
        ...(dto.frequency !== undefined && {
          frequency: dto.frequency,
        }),
        ...(dto.interval !== undefined && {
          interval: dto.interval,
        }),
        ...(dto.startDate !== undefined && {
          startDate,
        }),
        ...(dto.endDate !== undefined && {
          endDate,
        }),
      },
      include: {
        item: true,
      },
    });
  }

  // DISABLE RULE
  async disable(
    userId: string,
    householdItemId: string,
  ) {
    const item = await this.prisma.householdItem.findFirst({
      where: {
        id: householdItemId,
        userId,
        deletedAt: null,
      },
    });

    if (!item) {
      throw new NotFoundException('Household item not found.');
    }

    const rule = await this.prisma.recurringRule.findFirst({
      where: {
        itemId: householdItemId,
      },
    });

    if (!rule) {
      return null;
    }

    return this.prisma.recurringRule.update({
      where: {
        id: rule.id,
      },
      data: {
        isActive: false,
      },
    });
  }

  // ENABLE RULE
  async enable(
    userId: string,
    householdItemId: string,
  ) {
    const item = await this.prisma.householdItem.findFirst({
      where: {
        id: householdItemId,
        userId,
        deletedAt: null,
      },
    });

    if (!item) {
      throw new NotFoundException('Household item not found.');
    }

    const rule = await this.prisma.recurringRule.findFirst({
      where: {
        itemId: householdItemId,
      },
    });

    if (!rule) {
      throw new NotFoundException('Recurring rule not found.');
    }

    return this.prisma.recurringRule.update({
      where: {
        id: rule.id,
      },
      data: {
        isActive: true,
      },
    });
  }

  // DELETE RULE
  async remove(
    userId: string,
    ruleId: string,
  ) {
    await this.findOne(userId, ruleId);

    await this.prisma.recurringRule.delete({
      where: {
        id: ruleId,
      },
    });

    return {
      success: true,
      message: 'Recurring rule deleted successfully.',
    };
  }
}

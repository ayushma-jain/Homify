import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { RecurringRulesService } from '../recurring-rules/recurring-rules.service';

import { CreateHouseholdItemDto } from './dto/create-household-item.dto';
import { UpdateHouseholdItemDto } from './dto/update-household-item.dto';

@Injectable()
export class HouseholdItemsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly recurringRulesService: RecurringRulesService,
  ) {}

  /**
   * GET /api/household-items
   *
   * Optional:
   * ?categoryId=xxx
   */
  async findAll(
    userId: string,
    categoryId?: string,
  ) {
    return this.prisma.householdItem.findMany({
      where: {
        userId,
        deletedAt: null,

        ...(categoryId
          ? {
              categoryId,
            }
          : {}),
      },

      include: {
        category: true,

        values: {
          include: {
            field: true,
          },

          orderBy: {
            field: {
              sortOrder: 'asc',
            },
          },
        },

        rules: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * GET /api/household-items/:id
   */
  async findOne(
    userId: string,
    id: string,
  ) {
    const item =
      await this.prisma.householdItem.findFirst({
        where: {
          id,
          userId,
          deletedAt: null,
        },

        include: {
          category: true,

          values: {
            include: {
              field: true,
            },

            orderBy: {
              field: {
                sortOrder: 'asc',
              },
            },
          },

          rules: true,
        },
      });

    if (!item) {
      throw new NotFoundException(
        'Household item not found.',
      );
    }

    return item;
  }

  /**
   * POST /api/household-items
   */
  async create(
    userId: string,
    dto: CreateHouseholdItemDto,
  ) {
    // ------------------------------------------
    // Verify category
    // ------------------------------------------

    const category =
      await this.prisma.category.findFirst({
        where: {
          id: dto.categoryId,
          deletedAt: null,
          isActive: true,
        },

        include: {
          fields: {
            where: {
              isActive: true,
            },

            include: {
              options: true,
            },

            orderBy: {
              sortOrder: 'asc',
            },
          },
        },
      });

    if (!category) {
      throw new NotFoundException(
        'Category not found.',
      );
    }

    // ------------------------------------------
    // Validate recurring
    // ------------------------------------------

    if (
      dto.recurring === true &&
      !category.isRecurring
    ) {
      throw new BadRequestException(
        'This category does not support recurring items.',
      );
    }

    if (
      dto.recurring === true &&
      !dto.recurringRule
    ) {
      throw new BadRequestException(
        'recurringRule is required when recurring is true.',
      );
    }

    // ------------------------------------------
    // Validate dynamic fields
    // ------------------------------------------

    this.validateValues(
      category.fields,
      dto.values,
    );

    // ------------------------------------------
    // Create item + values
    // ------------------------------------------

    const item =
      await this.prisma.$transaction(
        async (tx) => {
          return tx.householdItem.create({
            data: {
              userId,
              categoryId: dto.categoryId,

              name: dto.name.trim(),

              description:
                dto.description?.trim(),

              values: {
                create: category.fields
                  .filter((field) =>
                    Object.prototype.hasOwnProperty.call(
                      dto.values,
                      field.key,
                    ),
                  )
                  .map((field) => ({
                    fieldId: field.id,

                    value: this.serializeValue(
                      dto.values[field.key],
                    ),
                  })),
              },
            },
          });
        },
      );

    // ------------------------------------------
    // Create recurring rule
    // ------------------------------------------

    if (
      dto.recurring === true &&
      dto.recurringRule
    ) {
      await this.recurringRulesService.create(
        userId,
        item.id,
        dto.recurringRule,
      );
    }

    // ------------------------------------------
    // Return complete item
    // ------------------------------------------

    return this.findOne(
      userId,
      item.id,
    );
  }

  /**
   * PUT /api/household-items/:id
   */
  async update(
    userId: string,
    id: string,
    dto: UpdateHouseholdItemDto,
  ) {
    // ------------------------------------------
    // Find existing item
    // ------------------------------------------

    const existing =
      await this.prisma.householdItem.findFirst({
        where: {
          id,
          userId,
          deletedAt: null,
        },

        include: {
          category: {
            include: {
              fields: {
                where: {
                  isActive: true,
                },

                include: {
                  options: true,
                },

                orderBy: {
                  sortOrder: 'asc',
                },
              },
            },
          },

          rules: true,
        },
      });

    if (!existing) {
      throw new NotFoundException(
        'Household item not found.',
      );
    }

    // ------------------------------------------
    // Determine category
    // ------------------------------------------

    const categoryId =
      dto.categoryId ??
      existing.categoryId;

    const category =
      categoryId === existing.categoryId
        ? existing.category
        : await this.prisma.category.findFirst({
            where: {
              id: categoryId,
              deletedAt: null,
              isActive: true,
            },

            include: {
              fields: {
                where: {
                  isActive: true,
                },

                include: {
                  options: true,
                },

                orderBy: {
                  sortOrder: 'asc',
                },
              },
            },
          });

    if (!category) {
      throw new NotFoundException(
        'Category not found.',
      );
    }

    // ------------------------------------------
    // Validate recurring
    // ------------------------------------------

    if (
      dto.recurring === true &&
      !category.isRecurring
    ) {
      throw new BadRequestException(
        'This category does not support recurring items.',
      );
    }

    if (
      dto.recurring === true &&
      !dto.recurringRule &&
      existing.rules.length === 0
    ) {
      throw new BadRequestException(
        'recurringRule is required when enabling recurring.',
      );
    }

    // ------------------------------------------
    // Validate values
    // ------------------------------------------

    if (dto.values) {
      this.validateValues(
        category.fields,
        dto.values,
      );
    }

    // ------------------------------------------
    // Update item + values
    // ------------------------------------------

    const item =
      await this.prisma.$transaction(
        async (tx) => {
          const updatedItem =
            await tx.householdItem.update({
              where: {
                id,
              },

              data: {
                ...(dto.name !== undefined
                  ? {
                      name: dto.name.trim(),
                    }
                  : {}),

                ...(dto.description !== undefined
                  ? {
                      description:
                        dto.description.trim(),
                    }
                  : {}),

                ...(dto.categoryId !== undefined
                  ? {
                      categoryId:
                        dto.categoryId,
                    }
                  : {}),
              },
            });

          // --------------------------------------
          // Update dynamic values
          // --------------------------------------

          if (dto.values) {
            await tx.householdItemValue.deleteMany({
              where: {
                itemId: id,
              },
            });

            const values =
              category.fields
                .filter((field) =>
                  Object.prototype.hasOwnProperty.call(
                    dto.values!,
                    field.key,
                  ),
                )
                .map((field) => ({
                  itemId: id,

                  fieldId: field.id,

                  value: this.serializeValue(
                    dto.values![field.key],
                  ),
                }));

            if (values.length > 0) {
              await tx.householdItemValue.createMany({
                data: values,
              });
            }
          }

          return updatedItem;
        },
      );

    // ------------------------------------------
    // Handle recurring rule
    // ------------------------------------------

    if (dto.recurring !== undefined) {
      // ----------------------------------------
      // Enable / update recurring
      // ----------------------------------------

      if (dto.recurring === true) {
        const existingRule =
          await this.recurringRulesService
            .findByHouseholdItem(
              userId,
              id,
            );

        // Existing rule → update it
        if (existingRule) {
          if (dto.recurringRule) {
            await this.recurringRulesService.update(
              userId,
              existingRule.id,
              dto.recurringRule,
            );
          } else {
            await this.recurringRulesService.enable(
              userId,
              id,
            );
          }
        }

        // No rule → create it
        else {
          const recurringRule = dto.recurringRule;

          if (
            !recurringRule ||
            !recurringRule.frequency ||
            !recurringRule.startDate
          ) {
            throw new BadRequestException(
              'frequency and startDate are required when creating a recurring rule.',
            );
          }

          await this.recurringRulesService.create(
            userId,
            id,
            {
              frequency: recurringRule.frequency,
              interval: recurringRule.interval,
              startDate: recurringRule.startDate,
              endDate: recurringRule.endDate,
            },
          );
        }
      }

      // ----------------------------------------
      // Disable recurring
      // ----------------------------------------

      if (dto.recurring === false) {
        await this.recurringRulesService.disable(
          userId,
          id,
        );
      }
    }

    // ------------------------------------------
    // Return updated item
    // ------------------------------------------

    return this.findOne(
      userId,
      item.id,
    );
  }

  /**
   * DELETE /api/household-items/:id
   *
   * Soft delete.
   */
  async remove(
    userId: string,
    id: string,
  ) {
    const existing =
      await this.prisma.householdItem.findFirst({
        where: {
          id,
          userId,
          deletedAt: null,
        },
      });

    if (!existing) {
      throw new NotFoundException(
        'Household item not found.',
      );
    }

    // ------------------------------------------
    // Disable recurring rule
    // ------------------------------------------

    await this.recurringRulesService.disable(
      userId,
      id,
    );

    // ------------------------------------------
    // Soft delete item
    // ------------------------------------------

    await this.prisma.householdItem.update({
      where: {
        id,
      },

      data: {
        deletedAt: new Date(),
        isActive: false,
      },
    });

    return {
      success: true,
      message:
        'Household item deleted successfully.',
    };
  }

  // ==================================================
  // Helpers
  // ==================================================

  private validateValues(
    fields: any[],
    values: Record<string, unknown>,
  ) {
    for (const field of fields) {
      const value =
        values[field.key];

      // ------------------------------------------
      // Required validation
      // ------------------------------------------

      if (
        field.isRequired &&
        (
          value === undefined ||
          value === null ||
          value === ''
        )
      ) {
        throw new BadRequestException(
          `${field.label} is required.`,
        );
      }

      if (
        value === undefined ||
        value === null ||
        value === ''
      ) {
        continue;
      }

      // ------------------------------------------
      // Number validation
      // ------------------------------------------

      if (
        field.type === 'NUMBER' ||
        field.type === 'CURRENCY'
      ) {
        if (
          typeof value !== 'number' ||
          Number.isNaN(value)
        ) {
          throw new BadRequestException(
            `${field.label} must be a valid number.`,
          );
        }
      }

      // ------------------------------------------
      // Select validation
      // ------------------------------------------

      if (
        field.type === 'SELECT'
      ) {
        const validOption =
          field.options.some(
            (option: any) =>
              option.value ===
              String(value),
          );

        if (!validOption) {
          throw new BadRequestException(
            `${field.label} contains an invalid option.`,
          );
        }
      }

      // ------------------------------------------
      // Checkbox validation
      // ------------------------------------------

      if (
        field.type === 'CHECKBOX' &&
        typeof value !== 'boolean'
      ) {
        throw new BadRequestException(
          `${field.label} must be true or false.`,
        );
      }
    }
  }

  private serializeValue(
    value: unknown,
  ): string | null {
    if (
      value === undefined ||
      value === null
    ) {
      return null;
    }

    if (
      typeof value === 'boolean'
    ) {
      return value
        ? 'true'
        : 'false';
    }

    return String(value);
  }
}

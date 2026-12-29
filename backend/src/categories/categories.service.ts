import {
  BadRequestException,
    ConflictException,
    Injectable,
    Logger,
    NotFoundException,
  } from "@nestjs/common";
  
  import { PrismaService } from "../prisma/prisma.service";
  
  import { CreateCategoryDto } from "./dto/create-category.dto";
  import { UpdateCategoryDto } from "./dto/update-category.dto";
  import { CreateCategoryFieldDto } from "./dto/create-category-field.dto";
import { UpdateCategoryFieldDto } from "./dto/update-category-field.dto";
  
  
  @Injectable()
  export class CategoriesService {
    constructor(private readonly prisma: PrismaService) {}
  
    // -----------------------------------------
    // GET ALL CATEGORIES
    // -----------------------------------------
  
    async findAll(includeInactive = false) {
      return this.prisma.category.findMany({
        where: {
          deletedAt: null,
          ...(includeInactive
            ? {}
            : {
                isActive: true,
              }),
        },
  
        include: {
          fields: {
            where: {
              isActive: true,
            },
  
            orderBy: {
              sortOrder: "asc",
            },
  
            include: {
              options: {
                orderBy: {
                  sortOrder: "asc",
                },
              },
            },
          },
        },
  
        orderBy: {
          name: "asc",
        },
      });
    }
  
    // -----------------------------------------
    // GET SINGLE CATEGORY
    // -----------------------------------------
  
    async findOne(id: string) {
      const category = await this.prisma.category.findFirst({
        where: {
          id,
          deletedAt: null,
        },
  
        include: {
          fields: {
            where: {
              isActive: true,
            },
  
            orderBy: {
              sortOrder: "asc",
            },
  
            include: {
              options: {
                orderBy: {
                  sortOrder: "asc",
                },
              },
            },
          },
        },
      });
  
      if (!category) {
        throw new NotFoundException(
          "Category not found",
        );
      }
  
      return category;
    }
  
    // -----------------------------------------
    // CREATE CATEGORY
    // -----------------------------------------
  
    async create(dto: CreateCategoryDto) {
      const existing = await this.prisma.category.findUnique({
        where: {
          slug: dto.slug,
        },
      });
  
      if (existing) {
        throw new ConflictException(
          "Category slug already exists",
        );
      }
  
      return this.prisma.category.create({
        data: {
          name: dto.name,
          slug: dto.slug,
          description: dto.description,
          icon: dto.icon,
          isActive: dto.isActive ?? true,
          isRecurring: dto.recurring ?? false,
  
          fields: dto.fields
            ? {
                create: dto.fields.map((field, index) => ({
                  label: field.label,
                  key: field.key,
                  type: field.type,
                  placeholder: field.placeholder,
                  isRequired:
                    field.isRequired ?? false,
                  sortOrder:
                    field.sortOrder ?? index,
  
                  options: field.options
                    ? {
                        create: field.options.map(
                          (option, optionIndex) => ({
                            label: option.label,
                            value: option.value,
                            sortOrder:
                              option.sortOrder ??
                              optionIndex,
                          }),
                        ),
                      }
                    : undefined,
                })),
              }
            : undefined,
        },
  
        include: {
          fields: {
            include: {
              options: true,
            },
          },
        },
      });
    }
  
    // -----------------------------------------
    // UPDATE CATEGORY
    // -----------------------------------------
  
    async update(id: string, dto: UpdateCategoryDto) {
      await this.findOne(id);

      if (dto.slug !== undefined) {
        const existing = await this.prisma.category.findFirst({
          where: {
            slug: dto.slug,
            NOT: {
              id,
            },
          },
        });

        if (existing) {
          throw new ConflictException("Category slug already exists");
        }
      }
      // Logger.log('Catergory already exist!!');
      await this.prisma.$transaction(async (tx) => {
        // -----------------------------------------
        // UPDATE CATEGORY
        // -----------------------------------------

        await tx.category.update({
          where: {
            id,
          },
          data: {
            ...(dto.name !== undefined && {
              name: dto.name,
            }),

            ...(dto.slug !== undefined && {
              slug: dto.slug,
            }),

            ...(dto.description !== undefined && {
              description: dto.description,
            }),

            ...(dto.icon !== undefined && {
              icon: dto.icon,
            }),

            ...(dto.isActive !== undefined && {
              isActive: dto.isActive,
            }),


            ...(dto.recurring !== undefined && {
              isRecurring: dto.recurring,
            }),

          },
        });

        // -----------------------------------------
        // UPDATE / CREATE FIELDS
        // -----------------------------------------

        if (dto.fields !== undefined) {
          for (const field of dto.fields) {
            let fieldId: string;

            // -----------------------------------------
            // EXISTING FIELD
            // -----------------------------------------

            if (field.id) {
              const existingField =
                await tx.categoryField.findFirst({
                  where: {
                    id: field.id,
                    categoryId: id,
                  },
                });

              if (!existingField) {
                throw new NotFoundException(
                  `Category field ${field.id} not found`,
                );
              }

              const updatedField =
                await tx.categoryField.update({
                  where: {
                    id: field.id,
                  },
                  data: {
                    ...(field.label !== undefined && {
                      label: field.label,
                    }),

                    ...(field.key !== undefined && {
                      key: field.key,
                    }),

                    ...(field.type !== undefined && {
                      type: field.type,
                    }),

                    ...(field.placeholder !== undefined && {
                      placeholder: field.placeholder,
                    }),

                    ...(field.isRequired !== undefined && {
                      isRequired: field.isRequired,
                    }),

                    ...(field.sortOrder !== undefined && {
                      sortOrder: field.sortOrder,
                    }),
                  },
                });

              fieldId = updatedField.id;
            }

            // -----------------------------------------
            // NEW FIELD
            // -----------------------------------------

            else {
              if (!field.label || !field.key || !field.type) {
                throw new BadRequestException(
                  "label, key and type are required when creating a new field",
                );
              }

              const existingField =
                await tx.categoryField.findFirst({
                  where: {
                    categoryId: id,
                    key: field.key,
                  },
                });

              if (existingField) {
                throw new ConflictException(
                  `Field key "${field.key}" already exists in this category`,
                );
              }

              const newField =
                await tx.categoryField.create({
                  data: {
                    categoryId: id,

                    label: field.label,
                    key: field.key,
                    type: field.type,
                    placeholder: field.placeholder,
                    isRequired:
                      field.isRequired ?? false,
                    sortOrder:
                      field.sortOrder ?? 0,
                  },
                });

              fieldId = newField.id;
            }

            // -----------------------------------------
            // UPDATE / CREATE OPTIONS
            // -----------------------------------------

            if (field.options !== undefined) {
              for (const option of field.options) {
                // -----------------------------------------
                // EXISTING OPTION
                // -----------------------------------------

                if (option.id) {
                  const existingOption =
                    await tx.categoryFieldOption.findFirst({
                      where: {
                        id: option.id,
                        fieldId,
                      },
                    });

                  if (!existingOption) {
                    throw new NotFoundException(
                      `Category field option ${option.id} not found`,
                    );
                  }

                  await tx.categoryFieldOption.update({
                    where: {
                      id: option.id,
                    },
                    data: {
                      ...(option.label !== undefined && {
                        label: option.label,
                      }),

                      ...(option.value !== undefined && {
                        value: option.value,
                      }),

                      ...(option.sortOrder !== undefined && {
                        sortOrder: option.sortOrder,
                      }),
                    },
                  });
                }

                // -----------------------------------------
                // NEW OPTION
                // -----------------------------------------

                else {
                  if (!option.label || !option.value) {
                    throw new BadRequestException(
                      "label and value are required when creating a new option",
                    );
                  }

                  await tx.categoryFieldOption.create({
                    data: {
                      fieldId,
                      label: option.label,
                      value: option.value,
                      sortOrder:
                        option.sortOrder ?? 0,
                    },
                  });
                }
              }
            }
          }
        }
      });

      // -----------------------------------------
      // RETURN UPDATED CATEGORY
      // -----------------------------------------

      return this.prisma.category.findUnique({
        where: {
          id,
        },
        include: {
          fields: {
            orderBy: {
              sortOrder: "asc",
            },
            include: {
              options: {
                orderBy: {
                  sortOrder: "asc",
                },
              },
            },
          },
        },
      });
    }
    // -----------------------------------------
    // DELETE CATEGORY
    // -----------------------------------------
  
    async remove(id: string) {
      await this.findOne(id);
  
      return this.prisma.category.update({
        where: {
          id,
        },
  
        data: {
          deletedAt: new Date(),
          isActive: false,
        },
      });
    }
  
    // -----------------------------------------
    // CREATE FIELD
    // -----------------------------------------
  
    async createField(
      categoryId: string,
      dto: CreateCategoryFieldDto,
    ) {
      await this.findOne(categoryId);
  
      const existing =
        await this.prisma.categoryField.findFirst({
          where: {
            categoryId,
            key: dto.key,
          },
        });
  
      if (existing) {
        throw new ConflictException(
          "Field key already exists in this category",
        );
      }
  
      return this.prisma.categoryField.create({
        data: {
          categoryId,
  
          label: dto.label,
          key: dto.key,
          type: dto.type,
          placeholder: dto.placeholder,
          isRequired:
            dto.isRequired ?? false,
          sortOrder:
            dto.sortOrder ?? 0,
  
          options: dto.options
            ? {
                create: dto.options.map(
                  (option, index) => ({
                    label: option.label,
                    value: option.value,
                    sortOrder:
                      option.sortOrder ??
                      index,
                  }),
                ),
              }
            : undefined,
        },
  
        include: {
          options: {
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
      });
    }
  
    // -----------------------------------------
    // UPDATE FIELD
    // -----------------------------------------
  
    async updateField(
      fieldId: string,
      dto: UpdateCategoryFieldDto,
    ) {
      const field =
        await this.prisma.categoryField.findUnique({
          where: {
            id: fieldId,
          },
        });
  
      if (!field) {
        throw new NotFoundException(
          "Category field not found",
        );
      }
  
      return this.prisma.categoryField.update({
        where: {
          id: fieldId,
        },
  
        data: {
          ...(dto.label !== undefined && {
            label: dto.label,
          }),
  
          ...(dto.key !== undefined && {
            key: dto.key,
          }),
  
          ...(dto.type !== undefined && {
            type: dto.type,
          }),
  
          ...(dto.placeholder !== undefined && {
            placeholder: dto.placeholder,
          }),
  
          ...(dto.isRequired !== undefined && {
            isRequired: dto.isRequired,
          }),
  
          ...(dto.sortOrder !== undefined && {
            sortOrder: dto.sortOrder,
          }),
        },
  
        include: {
          options: {
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
      });
    }
  
    // -----------------------------------------
    // DELETE FIELD
    // -----------------------------------------
  
    async removeField(fieldId: string) {
      const field =
        await this.prisma.categoryField.findUnique({
          where: {
            id: fieldId,
          },
        });
  
      if (!field) {
        throw new NotFoundException(
          "Category field not found",
        );
      }
  
      return this.prisma.categoryField.delete({
        where: {
          id: fieldId,
        },
      });
    }
  }
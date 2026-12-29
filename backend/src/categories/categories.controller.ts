import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
  } from "@nestjs/common";
  
  import { CategoriesService } from "./categories.service";
  
  import { CreateCategoryDto } from "./dto/create-category.dto";
  import { UpdateCategoryDto } from "./dto/update-category.dto";
  import { CreateCategoryFieldDto } from "./dto/create-category-field.dto";
  import { UpdateCategoryFieldDto } from "./dto/update-category-field.dto";
  
  @Controller("categories")
  export class CategoriesController {
    constructor(
      private readonly categoriesService: CategoriesService,
    ) {}
  
    // -----------------------------------------
    // GET /api/categories
    // -----------------------------------------
  
    @Get()
    async findAll(
      @Query("includeInactive")
      includeInactive?: string,
    ) {
      const categories =
        await this.categoriesService.findAll(
          includeInactive === "false",
        );
  
      return {
        success: true,
        data: categories,
      };
    }
  
    // -----------------------------------------
    // GET /api/categories/:id
    // -----------------------------------------
  
    @Get(":id")
    async findOne(
      @Param("id") id: string,
    ) {
      const category =
        await this.categoriesService.findOne(id);
  
      return {
        success: true,
        data: category,
      };
    }
  
    // -----------------------------------------
    // POST /api/categories
    // -----------------------------------------
  
    @Post()
    async create(
      @Body() dto: CreateCategoryDto,
    ) {
      const category =
        await this.categoriesService.create(dto);
  
      return {
        success: true,
        message: "Category created successfully",
        data: category,
      };
    }
  
    // -----------------------------------------
    // PATCH /api/categories/:id
    // -----------------------------------------
  
    @Patch(":id")
    async update(
      @Param("id") id: string,
      @Body() dto: UpdateCategoryDto,
    ) {
      const category =
        await this.categoriesService.update(
          id,
          dto,
        );
  
      return {
        success: true,
        message: "Category updated successfully",
        data: category,
      };
    }
  
    // -----------------------------------------
    // DELETE /api/categories/:id
    // -----------------------------------------
  
    @Delete(":id")
    async remove(
      @Param("id") id: string,
    ) {
      await this.categoriesService.remove(id);
  
      return {
        success: true,
        message: "Category deleted successfully",
      };
    }
  
    // -----------------------------------------
    // POST /api/categories/:categoryId/fields
    // -----------------------------------------
  
    @Post(":categoryId/fields")
    async createField(
      @Param("categoryId")
      categoryId: string,
  
      @Body()
      dto: CreateCategoryFieldDto,
    ) {
      const field =
        await this.categoriesService.createField(
          categoryId,
          dto,
        );
  
      return {
        success: true,
        message: "Field created successfully",
        data: field,
      };
    }
  
    // -----------------------------------------
    // PATCH /api/categories/fields/:fieldId
    // -----------------------------------------
  
    @Patch("fields/:fieldId")
    async updateField(
      @Param("fieldId") fieldId: string,
      @Body() dto: UpdateCategoryFieldDto,
    ) {
      const field =
        await this.categoriesService.updateField(
          fieldId,
          dto,
        );
  
      return {
        success: true,
        message: "Field updated successfully",
        data: field,
      };
    }
  
    // -----------------------------------------
    // DELETE /api/categories/fields/:fieldId
    // -----------------------------------------
  
    @Delete("fields/:fieldId")
    async removeField(
      @Param("fieldId") fieldId: string,
    ) {
      await this.categoriesService.removeField(
        fieldId,
      );
  
      return {
        success: true,
        message: "Field deleted successfully",
      };
    }
  }
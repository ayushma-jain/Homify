import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';

import { HouseholdItemsService } from './household-items.service';

import { CreateHouseholdItemDto } from './dto/create-household-item.dto';
import { UpdateHouseholdItemDto } from './dto/update-household-item.dto';

import { SessionAuthGuard } from '../auth/guards/session-auth.guard';
import type { AuthenticatedRequest } from '../auth/types/authenticated-request';

@Controller('household-items')
@UseGuards(SessionAuthGuard)
export class HouseholdItemsController {
  constructor(
    private readonly householdItemsService: HouseholdItemsService,
  ) {}

  // ============================
  // GET ALL
  // ============================

  @Get()
  async findAll(
    @Req() req: AuthenticatedRequest,
    @Query('categoryId') categoryId?: string,
  ) {
    const userId = req.user.id;

    return this.householdItemsService.findAll(
      userId,
      categoryId,
    );
  }

  // ============================
  // GET ONE
  // ============================

  @Get(':id')
  async findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
  ) {
    const userId = req.user.id;

    return this.householdItemsService.findOne(
      userId,
      id,
    );
  }

  // ============================
  // CREATE
  // ============================

  @Post()
  async create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateHouseholdItemDto,
  ) {
    const userId = req.user.id;

    return this.householdItemsService.create(
      userId,
      dto,
    );
  }

  // ============================
  // UPDATE
  // ============================

  @Put(':id')
  async update(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() dto: UpdateHouseholdItemDto,
  ) {
    const userId = req.user.id;

    return this.householdItemsService.update(
      userId,
      id,
      dto,
    );
  }

  // ============================
  // DELETE
  // ============================

  @Delete(':id')
  async remove(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
  ) {
    const userId = req.user.id;

    return this.householdItemsService.remove(
      userId,
      id,
    );
  }
}


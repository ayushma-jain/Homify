
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Req,
  ParseUUIDPipe,
} from '@nestjs/common';
import type { Request } from 'express';



import { RecurringRulesService } from './recurring-rules.service';

import { CreateRecurringRuleDto } from './dto/create-recurring-rule.dto';
import { UpdateRecurringRuleDto } from './dto/update-recurring-rule.dto';

@Controller('api/recurring-rules')
export class RecurringRulesController {
  constructor(
    private readonly recurringRulesService: RecurringRulesService,
  ) {}

  /**
   * GET /api/recurring-rules/household-item/:itemId
   */
  @Get('household-item/:itemId')
  async findByHouseholdItem(
    @Req() req: Request,
    @Param('itemId', ParseUUIDPipe) itemId: string,
  ) {
    const userId = (req as any).user?.id;

    return this.recurringRulesService.findByHouseholdItem(
      userId,
      itemId,
    );
  }

  /**
   * POST /api/recurring-rules/household-item/:itemId
   */
  @Post('household-item/:itemId')
  async create(
    @Req() req: Request,
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: CreateRecurringRuleDto,
  ) {
    const userId = (req as any).user?.id;

    return this.recurringRulesService.create(
      userId,
      itemId,
      dto,
    );
  }

  /**
   * GET /api/recurring-rules/:id
   */
  @Get(':id')
  async findOne(
    @Req() req: Request,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    const userId = (req as any).user?.id;

    return this.recurringRulesService.findOne(
      userId,
      id,
    );
  }

  /**
   * PUT /api/recurring-rules/:id
   */
  @Put(':id')
  async update(
    @Req() req: Request,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRecurringRuleDto,
  ) {
    const userId = (req as any).user?.id;

    return this.recurringRulesService.update(
      userId,
      id,
      dto,
    );
  }

  /**
   * PUT /api/recurring-rules/household-item/:itemId/enable
   */
  @Put('household-item/:itemId/enable')
  async enable(
    @Req() req: Request,
    @Param('itemId', ParseUUIDPipe) itemId: string,
  ) {
    const userId = (req as any).user?.id;

    return this.recurringRulesService.enable(
      userId,
      itemId,
    );
  }

  /**
   * PUT /api/recurring-rules/household-item/:itemId/disable
   */
  @Put('household-item/:itemId/disable')
  async disable(
    @Req() req: Request,
    @Param('itemId', ParseUUIDPipe) itemId: string,
  ) {
    const userId = (req as any).user?.id;

    return this.recurringRulesService.disable(
      userId,
      itemId,
    );
  }

  /**
   * DELETE /api/recurring-rules/:id
   */
  @Delete(':id')
  async remove(
    @Req() req: Request,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    const userId = (req as any).user?.id;

    return this.recurringRulesService.remove(
      userId,
      id,
    );
  }
}

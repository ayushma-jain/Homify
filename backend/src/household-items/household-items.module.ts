
import { Module } from '@nestjs/common';

import { HouseholdItemsController } from './household-items.controller';
import { HouseholdItemsService } from './household-items.service';

import { PrismaModule } from '../prisma/prisma.module';
import { RecurringRulesModule } from '../recurring-rules/recurring-rules.module';

@Module({
  imports: [
    PrismaModule,
    RecurringRulesModule,
  ],
  controllers: [
    HouseholdItemsController,
  ],
  providers: [
    HouseholdItemsService,
  ],
  exports: [
    HouseholdItemsService,
  ],
})
export class HouseholdItemsModule {}

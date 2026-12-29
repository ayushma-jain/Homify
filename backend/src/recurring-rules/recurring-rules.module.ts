
import { Module } from '@nestjs/common';

import { RecurringRulesController } from './recurring-rules.controller';
import { RecurringRulesService } from './recurring-rules.service';

import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
  ],
  controllers: [
    RecurringRulesController,
  ],
  providers: [
    RecurringRulesService,
  ],
  exports: [
    RecurringRulesService,
  ],
})
export class RecurringRulesModule {}

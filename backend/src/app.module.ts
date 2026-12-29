import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { CategoriesModule } from './categories/categories.module';
import { HouseholdItemsModule } from './household-items/household-items.module';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }),UserModule, AuthModule,PrismaModule,CategoriesModule,HouseholdItemsModule]
})
export class AppModule {}



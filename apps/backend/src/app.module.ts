import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SupabaseModule } from './modules/supabase/supabase.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { PaymentsModule } from './modules/payments/payments.module.js';
import { HabitsModule } from './modules/habits/habits.module.js';

@Module({
  imports: [SupabaseModule, AuthModule, PaymentsModule, HabitsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


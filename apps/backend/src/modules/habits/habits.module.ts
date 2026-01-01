import { Module } from '@nestjs/common';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { HabitsService } from './habits.service.js';
import { HabitsController } from './habits.controller.js';
import { HabitRepository } from '../../repositories/implementations/habit.repository.js';
import { IHabitRepository } from '../../repositories/interfaces/habit.repository.interface.js';

@Module({
  imports: [SupabaseModule],
  controllers: [HabitsController],
  providers: [
    HabitsService,
    {
      provide: 'IHabitRepository',
      useFactory: (supabaseClient) => {
        return new HabitRepository(supabaseClient);
      },
      inject: ['SUPABASE_CLIENT'],
    },
  ],
  exports: [HabitsService],
})
export class HabitsModule {}


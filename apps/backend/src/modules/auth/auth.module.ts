import { Module } from '@nestjs/common';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UserRepository } from '../../repositories/implementations/user.repository.js';
import { IUserRepository } from '../../repositories/interfaces/user.repository.interface.js';

@Module({
  imports: [SupabaseModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    {
      provide: 'IUserRepository',
      useFactory: (supabaseClient) => {
        return new UserRepository(supabaseClient);
      },
      inject: ['SUPABASE_CLIENT'],
    },
  ],
  exports: [AuthService],
})
export class AuthModule {}


import { Injectable, Inject } from '@nestjs/common';
import type { IUserRepository } from '../../repositories/interfaces/user.repository.interface.js';

@Injectable()
export class AuthService {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository
  ) {}

  async login(email: string, password: string) {
    // TODO: Implement authentication logic
    return { token: 'placeholder' };
  }

  async register(email: string, password: string, name?: string) {
    // TODO: Implement registration logic
    return { user: { email, name } };
  }
}


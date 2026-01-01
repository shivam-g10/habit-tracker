import { Injectable, Inject } from '@nestjs/common';
import type { IHabitRepository } from '../../repositories/interfaces/habit.repository.interface.js';

@Injectable()
export class HabitsService {
  constructor(
    @Inject('IHabitRepository')
    private readonly habitRepository: IHabitRepository
  ) {}

  async create(data: any) {
    return this.habitRepository.create(data);
  }

  async findAll(userId: string | number) {
    return this.habitRepository.findByUserId(userId);
  }

  async findOne(id: string | number) {
    return this.habitRepository.findById(id);
  }

  async update(id: string | number, data: any) {
    return this.habitRepository.update(id, data);
  }

  async remove(id: string | number) {
    return this.habitRepository.delete(id);
  }
}


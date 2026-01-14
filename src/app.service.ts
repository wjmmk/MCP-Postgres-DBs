import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './Core/Infrastructure/entities';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}
  getHello(): string {
    return 'Hello World!';
  }

  async getCategories(): Promise<Category[]> {
    return this.categoryRepository.find();
  }
}

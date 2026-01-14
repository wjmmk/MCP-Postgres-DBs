import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Category } from './Core/Infrastructure/entities';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('categories')
	getCategories(): Promise<Category[]> {
		return this.appService.getCategories();
	}
}

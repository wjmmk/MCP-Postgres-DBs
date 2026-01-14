import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { CONFIG_DATABASE } from './Core/Infrastructure/data/config-database';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './Core/Infrastructure/entities';

@Module({
  imports: [
    ConfigModule.forRoot({
			isGlobal: true,
		}),
		CONFIG_DATABASE,
		TypeOrmModule.forFeature([Category]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

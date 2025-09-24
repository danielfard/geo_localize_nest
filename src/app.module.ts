import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GeoController } from './geo.controller';
import { GeoService } from './geo.service';

@Module({
  imports: [],
  controllers: [AppController, GeoController],
  providers: [AppService, GeoService],
})
export class AppModule {}

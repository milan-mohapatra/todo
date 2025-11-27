import { Module } from '@nestjs/common';
import { MongoService } from './mongo.service';

@Module({
  exports: [MongoService],
  providers: [MongoService],
})
export class DatabaseModule {}

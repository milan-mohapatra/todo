import {
  Inject,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { Db, MongoClient } from 'mongodb';
import mongodbConfig from 'src/config/mongodb.config';

@Injectable()
export class MongoService implements OnModuleInit, OnModuleDestroy {
  private client: MongoClient;
  private db: Db;

  constructor(
    @Inject(mongodbConfig.KEY)
    private config: ConfigType<typeof mongodbConfig>,
  ) {}

  async onModuleInit() {
    try {
      if (!this.client) {
        this.client = new MongoClient(this.config.uri as string, {
          maxPoolSize: 10,
          minPoolSize: 1,
        });
      }

      // Safe, idempotent in v5+
      await this.client.connect();

      this.db = this.client.db(this.config.db);

      console.log(`MongoDB connected | DB: ${this.db.databaseName}`);
    } catch (err) {
      console.error('MongoDB Connection Error:', err);
      throw new Error('Failed to connect to MongoDB');
    }
  }

  getDb(): Db {
    return this.db;
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.close();
      console.log('MongoDB connection closed');
    }
  }
}

import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';

export const mongodbValidationSchema = {
  MONGODB_URI: Joi.string().required(),
  DATABASE_NAME: Joi.string().required(),
};

export default registerAs('mongodb', () => ({
  uri: process.env.MONGODB_URI?.trim(),
  db: process.env.DATABASE_NAME?.trim(),
}));

import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';
import {
  DEVELOPMENT,
  PRODUCTION,
  TEST,
} from 'src/common/constants/app.constants';

export const appValidationSchema = {
  APP_PORT: Joi.number().required(),
  APP_ENV: Joi.string().valid(DEVELOPMENT, TEST, PRODUCTION).required(),
};

export default registerAs('app', () => ({
  port: Number(process.env.APP_PORT),
  env: process.env.APP_ENV?.trim(),
}));

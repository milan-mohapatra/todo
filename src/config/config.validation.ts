import Joi from 'joi';
import { appValidationSchema } from './app.config';
import { mongodbValidationSchema } from './mongodb.config';

export const envValidationSchema = Joi.object({
  ...appValidationSchema,
  ...mongodbValidationSchema,
});

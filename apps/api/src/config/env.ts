import { config } from 'dotenv';
import { z } from 'zod';

config();

const envSchema = z.object({
  PORT: z.string().default('3001').transform(Number),
  MONGODB_URI: z.string().default('mongodb://localhost:27017/start33'),
  JWT_SECRET: z.string().default('default-secret-change-in-production'),
});

export const env = envSchema.parse(process.env);

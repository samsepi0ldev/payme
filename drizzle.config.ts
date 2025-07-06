import type { Config } from 'drizzle-kit';

export default {
	schema: './src/infra/database/schemas/*',
	out: './drizzle',
  dialect: 'sqlite',
	driver: 'expo',
} satisfies Config;